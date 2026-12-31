"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  highlight?: boolean;
}

interface CustomSelectProps {
  id?: string;
  name: string;
  value: string;
  options: SelectOption[];
  placeholder?: string;
  onChange: (value: string) => void;
  variant?: "default" | "floating";
  floatingLabel?: string;
  onFocusChange?: (focused: boolean) => void;
}

export default function CustomSelect({
  id,
  name,
  value,
  options,
  placeholder = "Select an option",
  onChange,
  variant = "default",
  floatingLabel,
  onFocusChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        onFocusChange?.(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open, onFocusChange]);

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    onFocusChange?.(next);
    if (next) {
      const idx = options.findIndex((opt) => opt.value === value);
      setHighlightedIndex(idx >= 0 ? idx : 0);
    }
  };

  const handleSelect = (optValue: string) => {
    onChange(optValue);
    setOpen(false);
    onFocusChange?.(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      onFocusChange?.(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        onFocusChange?.(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        onFocusChange?.(true);
        setHighlightedIndex(options.length - 1);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && open && highlightedIndex >= 0) {
      e.preventDefault();
      const chosen = options[highlightedIndex];
      if (chosen) handleSelect(chosen.value);
    }
  };

  const isFloating = variant === "floating";
  const isLabelRaised = open || Boolean(value);

  return (
    <div ref={containerRef} className="relative w-full">
      {isFloating && floatingLabel && (
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-3.5 z-10 max-w-[calc(100%-3rem)] truncate transition-all duration-200 ${
            isLabelRaised
              ? "top-1.5 text-[9.5px] font-bold uppercase tracking-widest text-accent-current"
              : "top-1/2 -translate-y-1/2 text-[13px] text-muted-foreground"
          }`}
        >
          {floatingLabel}
        </label>
      )}

      <input type="hidden" name={name} value={value} />

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={`${id || name}-listbox`}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={
          isFloating
            ? `flex h-[48px] w-full items-center justify-between rounded-xl border bg-background/80 pl-3.5 pr-3 pb-1.5 pt-5 text-left text-sm text-foreground outline-none transition-all duration-200 cursor-pointer ${
                open
                  ? "border-accent-current ring-1 ring-accent-current bg-background"
                  : "border-border/80 hover:border-accent-current/35"
              }`
            : `flex w-full items-center justify-between gap-2 rounded-xl border bg-background px-3.5 py-2.5 text-left text-sm outline-none transition-all duration-150 cursor-pointer ${
                open
                  ? "border-accent-current ring-1 ring-accent-current"
                  : "border-border hover:border-accent-current/40"
              }`
        }
      >
        <span
          className={`truncate ${
            selectedOption ? "text-foreground" : "text-muted-foreground/70"
          }`}
        >
          {selectedOption ? selectedOption.label : isFloating ? "" : placeholder}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
            open ? "rotate-180 text-accent-current" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id || name}-listbox`}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 z-50 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-border bg-card p-1 shadow-xl shadow-black/20 backdrop-blur-xl"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => handleSelect(opt.value)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-accent-current text-accent-current-foreground font-semibold"
                        : isHighlighted
                          ? "bg-secondary text-foreground"
                          : opt.highlight
                            ? "text-foreground font-semibold hover:bg-secondary"
                            : "text-foreground/90 hover:bg-secondary"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && <Check className="size-3.5 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
