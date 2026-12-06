"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near bokeh
}

interface Sparkle {
  x: number;
  alpha: number;
  speed: number;
  phase: number;
}

const SNOW_STEP = 4; // px per heightmap sample
const MAX_DRIFT_HEIGHT = 44;

export default function ChristmasSnowfall() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const bankCanvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const bankCanvas = bankCanvasRef.current;
    if (!bgCanvas || !bankCanvas) return;

    const bgCtx = bgCanvas.getContext("2d");
    const bankCtx = bankCanvas.getContext("2d");
    if (!bgCtx || !bankCtx) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const bankHeight = 96;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cols = Math.ceil(width / SNOW_STEP) + 2;
    let snowMap = new Float32Array(cols);
    let snowflakes: Snowflake[] = [];
    let sparkles: Sparkle[] = [];
    let mouseWind = 0;
    let targetMouseWind = 0;
    let rafId = 0;
    let isHidden = document.hidden;

    const initSnowMap = (preserveExisting: boolean) => {
      const nextCols = Math.ceil(width / SNOW_STEP) + 2;
      const nextMap = new Float32Array(nextCols);

      for (let i = 0; i < nextCols; i++) {
        const x = i * SNOW_STEP;
        // Organic initial winter drift + slightly deeper mound in bottom-left for the snowman
        const wave =
          Math.sin(x * 0.008) * 4 +
          Math.cos(x * 0.021) * 2.2 +
          Math.sin(x * 0.045) * 1.1;
        const cornerMound = Math.exp(-Math.pow((x - 75) / 85, 2)) * 16;
        const base = 7 + wave + cornerMound;

        if (preserveExisting && i < snowMap.length) {
          nextMap[i] = Math.max(base, snowMap[i]);
        } else {
          nextMap[i] = base;
        }
      }

      cols = nextCols;
      snowMap = nextMap;
    };

    const createFlake = (randomY: boolean): Snowflake => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 = roll < 0.5 ? 0 : roll < 0.86 ? 1 : 2;

      const radius =
        layer === 0
          ? Math.random() * 1.1 + 0.7
          : layer === 1
            ? Math.random() * 1.6 + 1.6
            : Math.random() * 2.2 + 2.8;

      const speedY =
        layer === 0
          ? Math.random() * 0.45 + 0.35
          : layer === 1
            ? Math.random() * 0.8 + 0.75
            : Math.random() * 1.1 + 1.25;

      const opacity =
        layer === 0
          ? Math.random() * 0.35 + 0.25
          : layer === 1
            ? Math.random() * 0.4 + 0.45
            : Math.random() * 0.3 + 0.35;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 30,
        radius,
        speedY,
        speedX: (Math.random() - 0.5) * 0.25,
        swayAmp: layer === 0 ? 0.25 : layer === 1 ? 0.55 : 0.85,
        swayFreq: Math.random() * 0.015 + 0.008,
        phase: Math.random() * Math.PI * 2,
        opacity,
        layer,
      };
    };

    const initFlakes = () => {
      const isMobile = width < 768;
      const count = reducedMotion ? 35 : isMobile ? 75 : 150;
      snowflakes = Array.from({ length: count }, () => createFlake(true));

      const sparkleCount = isMobile ? 14 : 28;
      sparkles = Array.from({ length: sparkleCount }, () => ({
        x: Math.random() * width,
        alpha: Math.random(),
        speed: Math.random() * 0.04 + 0.02,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = (preserveMap = true) => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      bgCanvas.style.width = `${width}px`;
      bgCanvas.style.height = `${height}px`;
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bankCanvas.width = Math.floor(width * dpr);
      bankCanvas.height = Math.floor(bankHeight * dpr);
      bankCanvas.style.width = `${width}px`;
      bankCanvas.style.height = `${bankHeight}px`;
      bankCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initSnowMap(preserveMap);
      initFlakes();
    };

    const depositSnow = (x: number, amount: number) => {
      const idx = Math.max(1, Math.min(cols - 2, Math.round(x / SNOW_STEP)));
      // Smoothly distribute deposited snow across neighbors for natural drifts
      const weights = [0.15, 0.22, 0.26, 0.22, 0.15];
      for (let offset = -2; offset <= 2; offset++) {
        const target = idx + offset;
        if (target >= 0 && target < cols) {
          const cap =
            MAX_DRIFT_HEIGHT +
            Math.exp(-Math.pow((target * SNOW_STEP - 75) / 90, 2)) * 12;
          if (snowMap[target] < cap) {
            snowMap[target] = Math.min(cap, snowMap[target] + amount * weights[offset + 2]);
          }
        }
      }
    };

    const smoothSnowMap = () => {
      // Gentle diffusion pass so drifts stay silky and realistic
      for (let i = 1; i < cols - 1; i++) {
        const avg = (snowMap[i - 1] + snowMap[i] * 2 + snowMap[i + 1]) * 0.25;
        snowMap[i] += (avg - snowMap[i]) * 0.08;
      }
    };

    const drawSnowbank = (isDark: boolean, time: number) => {
      bankCtx.clearRect(0, 0, width, bankHeight);

      const getY = (i: number) => bankHeight - snowMap[i];

      // Back secondary ridge for 3D depth
      bankCtx.beginPath();
      bankCtx.moveTo(0, bankHeight);
      for (let i = 0; i < cols; i++) {
        const x = i * SNOW_STEP;
        const ridgeOffset = 4 + Math.sin(x * 0.015 + 1.2) * 3;
        const y = getY(i) - ridgeOffset;
        if (i === 0) {
          bankCtx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * SNOW_STEP;
          const prevY = getY(i - 1) - (4 + Math.sin(prevX * 0.015 + 1.2) * 3);
          const midX = (prevX + x) * 0.5;
          const midY = (prevY + y) * 0.5;
          bankCtx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
      }
      bankCtx.lineTo(width, bankHeight);
      bankCtx.closePath();
      bankCtx.fillStyle = isDark
        ? "rgba(203, 213, 225, 0.28)"
        : "rgba(203, 213, 225, 0.55)";
      bankCtx.fill();

      // Main foreground accumulated snowbank
      bankCtx.beginPath();
      bankCtx.moveTo(0, bankHeight);
      for (let i = 0; i < cols; i++) {
        const x = i * SNOW_STEP;
        const y = getY(i);
        if (i === 0) {
          bankCtx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * SNOW_STEP;
          const prevY = getY(i - 1);
          const midX = (prevX + x) * 0.5;
          const midY = (prevY + y) * 0.5;
          bankCtx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
      }
      bankCtx.lineTo(width, bankHeight);
      bankCtx.closePath();

      const grad = bankCtx.createLinearGradient(0, bankHeight - MAX_DRIFT_HEIGHT - 12, 0, bankHeight);
      if (isDark) {
        grad.addColorStop(0, "rgba(248, 250, 252, 0.94)");
        grad.addColorStop(0.45, "rgba(226, 232, 240, 0.90)");
        grad.addColorStop(1, "rgba(148, 163, 184, 0.85)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        grad.addColorStop(0.5, "rgba(241, 245, 249, 0.96)");
        grad.addColorStop(1, "rgba(203, 213, 225, 0.94)");
      }
      bankCtx.fillStyle = grad;
      bankCtx.fill();

      // Subtle rim highlight along top crest
      bankCtx.beginPath();
      for (let i = 0; i < cols; i++) {
        const x = i * SNOW_STEP;
        const y = getY(i);
        if (i === 0) {
          bankCtx.moveTo(x, y);
        } else {
          const prevX = (i - 1) * SNOW_STEP;
          const prevY = getY(i - 1);
          bankCtx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
        }
      }
      bankCtx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.7)"
        : "rgba(148, 163, 184, 0.45)";
      bankCtx.lineWidth = 1.25;
      bankCtx.stroke();

      // Ice crystal glints on the snow surface
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        const idx = Math.max(0, Math.min(cols - 1, Math.round(sp.x / SNOW_STEP)));
        const surfaceY = getY(idx) + 3;
        const glint = Math.max(0, Math.sin(time * sp.speed + sp.phase));
        if (glint > 0.72) {
          const a = ((glint - 0.72) / 0.28) * 0.85;
          bankCtx.fillStyle = isDark
            ? `rgba(255, 255, 255, ${a})`
            : `rgba(186, 230, 253, ${a})`;
          bankCtx.beginPath();
          bankCtx.arc(sp.x, surfaceY, 1.3, 0, Math.PI * 2);
          bankCtx.fill();
        }
      }
    };

    let frameCount = 0;

    const render = (now: number) => {
      if (isHidden) return;

      const time = now * 0.016;
      const isDark = document.documentElement.classList.contains("dark");

      bgCtx.clearRect(0, 0, width, height);

      // Smooth wind gust + subtle mouse breeze
      mouseWind += (targetMouseWind - mouseWind) * 0.04;
      const globalWind = Math.sin(time * 0.004) * 0.35 + mouseWind;

      for (let i = 0; i < snowflakes.length; i++) {
        const f = snowflakes[i];

        if (!reducedMotion) {
          f.y += f.speedY;
          f.x +=
            f.speedX +
            globalWind * (0.4 + f.layer * 0.35) +
            Math.sin(time * f.swayFreq + f.phase) * f.swayAmp;

          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;

          const colIdx = Math.max(0, Math.min(cols - 1, Math.round(f.x / SNOW_STEP)));
          const groundY = height - snowMap[colIdx];

          if (f.y >= groundY) {
            depositSnow(f.x, f.radius * 0.28);
            const reset = createFlake(false);
            snowflakes[i] = reset;
            continue;
          }
        }

        // Draw realistic soft radial snowflake
        const grad = bgCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.6);
        if (isDark) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          grad.addColorStop(0.5, `rgba(224, 242, 254, ${f.opacity * 0.65})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        } else {
          // Light mode: crisp white core with cool ice-slate halo so flakes read against light backgrounds
          grad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, f.opacity + 0.25)})`);
          grad.addColorStop(0.55, `rgba(148, 163, 184, ${f.opacity * 0.42})`);
          grad.addColorStop(1, "rgba(148, 163, 184, 0)");
        }

        bgCtx.fillStyle = grad;
        bgCtx.beginPath();
        bgCtx.arc(f.x, f.y, f.radius * 1.6, 0, Math.PI * 2);
        bgCtx.fill();
      }

      frameCount++;
      if (frameCount % 6 === 0 && !reducedMotion) {
        smoothSnowMap();
      }

      drawSnowbank(isDark, time);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const normalized = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseWind = normalized * 0.55;
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    };

    const handleResize = () => resize(true);

    resize(false);
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <>
      {/* Background falling snow canvas */}
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Bottom accumulated snowbank canvas */}
      <canvas
        ref={bankCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-30"
      />

      {/* Realistic corner Snowman nestled in the bottom-left snowbank (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-1.5 left-6 z-30 hidden select-none lg:block"
      >
        <svg
          viewBox="0 0 180 210"
          className="h-28 w-24 drop-shadow-[0_8px_16px_rgba(15,23,42,0.22)] sm:h-36 sm:w-32 md:h-40 md:w-36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* 3D Snowball spherical shading */}
            <radialGradient id="snowSphere" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f1f5f9" />
              <stop offset="85%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>

            {/* Ambient occlusion shadow between snowballs */}
            <radialGradient id="snowAO" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(51,65,85,0.28)" />
              <stop offset="100%" stopColor="rgba(51,65,85,0)" />
            </radialGradient>

            {/* Top hat felt gradient */}
            <linearGradient id="hatBody" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="35%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Scarf crimson knit gradient */}
            <linearGradient id="scarfRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="55%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>

            {/* Carrot nose 3D gradient */}
            <linearGradient id="carrotGrad" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="55%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#9a3412" />
            </linearGradient>

            {/* Twig branch gradient */}
            <linearGradient id="twigGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
          </defs>

          {/* Ground contact shadow */}
          <ellipse cx="90" cy="196" rx="58" ry="10" fill="rgba(15, 23, 42, 0.22)" />

          {/* Bottom snowball (anchored in snow) */}
          <circle cx="90" cy="158" r="40" fill="url(#snowSphere)" />
          {/* Subtle snow mound around base */}
          <path
            d="M42 186 Q66 176 90 183 Q114 176 138 186 Q146 196 135 200 L45 200 Q34 196 42 186 Z"
            fill="#f8fafc"
          />

          {/* Upper body + head + arms with gentle breathing sway */}
          <motion.g
            style={{ transformOrigin: "90px 158px" }}
            animate={
              reduceMotion
                ? undefined
                : {
                    rotate: [-1.4, 1.4, -1.4],
                    y: [0, -1.6, 0],
                  }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Left twig arm - gentle breeze sway */}
            <motion.g
              style={{ transformOrigin: "62px 124px" }}
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: [-4, 6, -4] }
              }
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M62 124 L26 106 M38 112 L30 98 M34 110 L20 112"
                stroke="url(#twigGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Right twig arm - friendly wave */}
            <motion.g
              style={{ transformOrigin: "118px 124px" }}
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: [0, -14, 4, -12, 0] }
              }
              transition={{
                duration: 3.8,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: "easeInOut",
              }}
            >
              <path
                d="M118 124 L154 103 M142 110 L149 95 M146 108 L160 110"
                stroke="url(#twigGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Contact shadow under middle ball */}
            <ellipse cx="90" cy="128" rx="28" ry="8" fill="url(#snowAO)" />

            {/* Middle snowball */}
            <circle cx="90" cy="116" r="30" fill="url(#snowSphere)" />

            {/* Coal buttons */}
            <circle cx="90" cy="108" r="3.4" fill="#1e293b" />
            <circle cx="89" cy="107" r="1" fill="#64748b" />
            <circle cx="90" cy="121" r="3.6" fill="#1e293b" />
            <circle cx="89" cy="120" r="1" fill="#64748b" />
            <circle cx="90" cy="134" r="3.6" fill="#1e293b" />
            <circle cx="89" cy="133" r="1" fill="#64748b" />

            {/* Contact shadow under head */}
            <ellipse cx="90" cy="91" rx="21" ry="6" fill="url(#snowAO)" />

            {/* Scarf trailing tail (smooth wind flutter) */}
            <motion.g
              style={{ transformOrigin: "100px 92px" }}
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: [-3, 9, -1, 7, -3] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path
                d="M101 90 Q114 106 116 124 L104 127 Q101 110 93 93 Z"
                fill="url(#scarfRed)"
              />
              <path
                d="M105 123 L105 129 M109 122 L109 128 M113 121 L113 127"
                stroke="#fca5a5"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Head group with subtle tilt */}
            <motion.g
              style={{ transformOrigin: "90px 85px" }}
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: [-1.8, 2.2, -1.8] }
              }
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Head snowball */}
              <circle cx="90" cy="68" r="23" fill="url(#snowSphere)" />

              {/* Scarf neck wrap */}
              <rect x="67" y="83" width="46" height="11" rx="5.5" fill="url(#scarfRed)" />
              <path
                d="M72 88.5 H108"
                stroke="#fecaca"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Rosy winter cheeks */}
              <ellipse cx="77" cy="72" rx="4" ry="2.4" fill="rgba(244, 63, 94, 0.22)" />
              <ellipse cx="103" cy="72" rx="4" ry="2.4" fill="rgba(244, 63, 94, 0.22)" />

              {/* Coal eyes with natural periodic blink */}
              <motion.g
                style={{ transformOrigin: "90px 63px" }}
                animate={
                  reduceMotion
                    ? undefined
                    : { scaleY: [1, 1, 0.12, 1, 1] }
                }
                transition={{
                  duration: 4.6,
                  times: [0, 0.92, 0.95, 0.98, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <circle cx="82" cy="63" r="2.6" fill="#0f172a" />
                <circle cx="81.2" cy="62.2" r="0.8" fill="#ffffff" />
                <circle cx="98" cy="63" r="2.6" fill="#0f172a" />
                <circle cx="97.2" cy="62.2" r="0.8" fill="#ffffff" />
              </motion.g>

              {/* 3D Carrot nose */}
              <path d="M89 67 L112 71 L89 74 Q86 70.5 89 67 Z" fill="url(#carrotGrad)" />

              {/* Coal pebble smile */}
              <circle cx="81" cy="77" r="1.4" fill="#1e293b" />
              <circle cx="85" cy="79" r="1.4" fill="#1e293b" />
              <circle cx="90" cy="79.5" r="1.4" fill="#1e293b" />
              <circle cx="95" cy="79" r="1.4" fill="#1e293b" />
              <circle cx="99" cy="77" r="1.4" fill="#1e293b" />

              {/* Top Hat with subtle tip-of-the-hat bounce */}
              <motion.g
                style={{ transformOrigin: "90px 48px" }}
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: [-6, -3.5, -6], y: [0, -1, 0] }
                }
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Hat brim */}
                <ellipse cx="90" cy="48" rx="28" ry="5.5" fill="#0f172a" />
                {/* Hat crown */}
                <path d="M72 47 L75 18 Q90 15 105 18 L108 47 Z" fill="url(#hatBody)" />
                {/* Red Christmas ribbon */}
                <path d="M72.6 41 Q90 43.5 107.4 41 L107.8 46.5 Q90 49 72.2 46.5 Z" fill="#dc2626" />
                {/* Holly leaves & berries on hat */}
                <path d="M98 42 Q104 35 110 39 Q104 44 98 42 Z" fill="#15803d" />
                <path d="M100 43 Q107 42 110 47 Q103 48 100 43 Z" fill="#166534" />
                <circle cx="99" cy="42.5" r="2" fill="#ef4444" />
                <circle cx="102.5" cy="44" r="1.8" fill="#dc2626" />
                {/* Fresh snow dusting on hat */}
                <path
                  d="M75 18 Q90 15 105 18 Q98 21 89 19.5 Q80 21 75 18 Z"
                  fill="#f8fafc"
                  opacity="0.9"
                />
              </motion.g>
            </motion.g>
          </motion.g>
        </svg>
      </div>
    </>
  );
}
