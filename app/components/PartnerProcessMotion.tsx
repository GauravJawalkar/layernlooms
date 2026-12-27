"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Send,
  ShieldCheck,
  Cpu,
  Wallet,
  CheckCircle2,
  Clock,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

interface ProcessStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  badge: string;
  summary: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

const STAGES: ProcessStage[] = [
  {
    id: "submit",
    step: "01",
    title: "Introduce Your Lead",
    shortLabel: "Submit Lead",
    badge: "Free • Individual or Company",
    summary:
      "Share your prospect's contact details and expected software/AI scope via the Partner Portal or contact@layernlooms.com. No company registration or minimum quota required.",
    highlights: [
      "Open to individuals, freelancers, advisors & agencies",
      "Zero joining fee & zero monthly quotas",
    ],
    metricLabel: "Onboarding Fee",
    metricValue: "₹0",
  },
  {
    id: "verify",
    step: "02",
    title: "Conflict Check & Lead Lock",
    shortLabel: "24–48h Lock",
    badge: "Written Lead Acceptance Notice",
    summary:
      "Within 24–48 business hours, our team verifies there is no active client conflict (90-day lookback) and issues a formal timestamped Lead Acceptance Notice.",
    highlights: [
      "24–48 business hour conflict verification",
      "Exclusive attribution locked to your name",
    ],
    metricLabel: "Verification SLA",
    metricValue: "24–48h",
  },
  {
    id: "deliver",
    step: "03",
    title: "We Scope, Build & Deliver",
    shortLabel: "We Deliver",
    badge: "Zero Delivery Obligation",
    summary:
      "LayerNLooms leadership and engineering architects handle all discovery calls, technical scoping, proposals, contracts, development, QA, and support.",
    highlights: [
      "Full-stack Web, Mobile, AI/LLM, SaaS & Cloud",
      "Zero technical or sales-closing burden on you",
    ],
    metricLabel: "Your Effort",
    metricValue: "Intro Only",
  },
  {
    id: "payout",
    step: "04",
    title: "Earn Min. 10%+ & 90d Protection",
    shortLabel: "Get Paid",
    badge: "7d Milestone • 14d Turnkey",
    summary:
      "Receive a guaranteed minimum 10% commission (scaling higher for enterprise scope) via NEFT/RTGS/IMPS, plus 90-day follow-on protection after completion.",
    highlights: [
      "7 business days (Milestone) or 14 business days (Turnkey)",
      "90-day follow-on protection on phase-2 & renewals",
    ],
    metricLabel: "Baseline Reward",
    metricValue: "Min. 10%",
  },
];

const STAGE_ICONS = [Send, ShieldCheck, Cpu, Wallet];

export default function PartnerProcessMotion() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduceMotion, isPaused]);

  const activeStage = STAGES[activeIndex];
  const ActiveIcon = STAGE_ICONS[activeIndex];

  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 border-b border-border/70"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Section Header */}
      <div className="mb-8 sm:mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-accent-current mb-2">
            <Sparkles className="size-3.5" />
            MOTION PROCESS EXPLAINER
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            How the Partner Process Works
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground max-w-2xl">
            From introducing a client to receiving your payout — tap any step to inspect the flow.
          </p>
        </div>

        {/* Live Auto-Play Indicator */}
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              isPaused || reduceMotion
                ? "bg-muted-foreground/50"
                : "animate-pulse bg-emerald-500"
            }`}
          />
          <span>
            Step {activeStage.step} of 04 • {isPaused ? "Paused" : "Interactive Flow"}
          </span>
        </div>
      </div>

      {/* Main Responsive Motion Graphics Container */}
      <div className="rounded-3xl border border-white/90 ring-1 ring-neutral-200/70 dark:ring-0 dark:border-border/80 bg-white/85 dark:bg-neutral-950/75 backdrop-blur-xl p-4 sm:p-6 lg:p-8 shadow-xl shadow-neutral-900/5 dark:shadow-black/40">
        {/* Step Selector Pills (Mobile-first scrollable / 4-col grid on sm+) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
          {STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex items-center gap-2.5 rounded-2xl border p-3 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-accent-current bg-accent-current/10 text-foreground shadow-sm"
                    : "border-border/70 bg-background/50 text-muted-foreground hover:border-accent-current/40 hover:text-foreground"
                }`}
              >
                <div
                  className={`grid size-8 shrink-0 place-items-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-accent-current text-accent-current-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-current">
                    Step {stage.step}
                  </div>
                  <div className="truncate text-xs sm:text-sm font-semibold">
                    {stage.shortLabel}
                  </div>
                </div>

                {/* Progress bar along bottom of active step */}
                {isActive && !reduceMotion && !isPaused && (
                  <motion.div
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.2, ease: "linear" }}
                    className="absolute bottom-0 left-3 right-3 h-0.5 origin-left rounded-full bg-accent-current"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 2-Column Interactive Stage: Animated Visual + Clear Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 lg:gap-8 items-center">
          {/* Left: Live Animated Motion Graphic Canvas */}
          <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-background/70 dark:bg-neutral-900/60 p-5 sm:p-7 min-h-[250px] sm:min-h-[290px] flex flex-col justify-between">
            {/* Subtle animated grid backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]"
            />

            {/* Top Pipeline Nodes Bar */}
            <div className="relative z-10 flex items-center justify-between gap-1 sm:gap-2">
              {STAGES.map((st, idx) => {
                const Icon = STAGE_ICONS[idx];
                const isDoneOrCurrent = idx <= activeIndex;
                const isCurrent = idx === activeIndex;
                return (
                  <div key={st.id} className="flex items-center flex-1 last:flex-none">
                    <motion.div
                      animate={
                        isCurrent && !reduceMotion
                          ? { scale: [1, 1.08, 1] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                      className={`relative grid size-9 sm:size-11 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                        isCurrent
                          ? "border-accent-current bg-accent-current text-accent-current-foreground shadow-md shadow-accent-current/25"
                          : isDoneOrCurrent
                            ? "border-accent-current/50 bg-accent-current/15 text-accent-current"
                            : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-4 sm:size-5" />
                    </motion.div>

                    {idx < STAGES.length - 1 && (
                      <div className="relative mx-1.5 sm:mx-2 h-1 flex-1 overflow-hidden rounded-full bg-border/80">
                        <motion.div
                          initial={false}
                          animate={{ width: idx < activeIndex ? "100%" : "0%" }}
                          transition={{ duration: 0.45, ease: "easeOut" }}
                          className="h-full rounded-full bg-accent-current"
                        />
                        {idx === activeIndex && !reduceMotion && (
                          <motion.div
                            animate={{ x: ["-30%", "130%"] }}
                            transition={{
                              duration: 1.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-accent-current to-transparent"
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Center Animated Stage Card */}
            <div className="relative z-10 my-5 sm:my-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-accent-current/30 bg-card/90 p-4 sm:p-5 shadow-lg"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 sm:size-11 shrink-0 place-items-center rounded-xl bg-accent-current/15 text-accent-current">
                        <ActiveIcon className="size-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent-current">
                          Stage {activeStage.step}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-foreground">
                          {activeStage.title}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {activeStage.metricLabel}
                      </div>
                      <div className="font-mono text-base sm:text-lg font-extrabold text-accent-current">
                        {activeStage.metricValue}
                      </div>
                    </div>
                  </div>

                  {/* Stage-specific live visual indicator */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3 text-[11px] font-medium text-muted-foreground">
                    {activeIndex === 0 && (
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="size-3.5" />
                        Portal / Email Submission Ready
                      </span>
                    )}
                    {activeIndex === 1 && (
                      <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                        <Lock className="size-3.5" />
                        Timestamped Attribution Locked
                      </span>
                    )}
                    {activeIndex === 2 && (
                      <span className="inline-flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
                        <Cpu className="size-3.5" />
                        Architects &amp; Engineering Active
                      </span>
                    )}
                    {activeIndex === 3 && (
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <Clock className="size-3.5" />
                        7d Milestone / 14d Turnkey + 90d Shield
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Step Navigation Dots */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Tap any step above to explore</span>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % STAGES.length)}
                className="inline-flex items-center gap-1 font-semibold text-accent-current hover:underline cursor-pointer"
              >
                Next Step
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Right: Scannable Explanation Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`desc-${activeStage.id}`}
              initial={reduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-center"
            >
              <span className="inline-flex w-fit items-center rounded-full border border-accent-current/30 bg-accent-current/10 px-3 py-1 text-[11px] font-semibold text-accent-current mb-3">
                {activeStage.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                {activeStage.step}. {activeStage.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {activeStage.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeStage.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
