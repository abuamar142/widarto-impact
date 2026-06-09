"use client";

import { memo, useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassButton } from "@/components/ui/glass-button";
import { Check } from "lucide-react";
import type { TextField, Option } from "./types";

// ─── Animated wrapper: motion.div only when animating ────────────────────────

function AnimatedDiv({
  animate,
  delay,
  className,
  children,
}: {
  animate?: boolean;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  if (!animate) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (delay || 0) / 1000, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Bubble ──────────────────────────────────────────────────────────────────

export const Bubble = memo(function Bubble({
  side,
  html,
  emoji,
  animate,
  delay,
  hideMeta,
}: {
  side: "wi" | "client";
  html: string;
  emoji?: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
}) {
  return (
    <AnimatedDiv
      animate={animate}
      delay={delay}
      className={cn("flex flex-col", side === "wi" ? "items-start" : "items-end")}
    >
      {!hideMeta && (
        <div className="text-[13px] text-white/50 mb-1.5">
          <strong className="text-white/70 font-semibold">
            {side === "wi" ? "Widarto Impact" : "You"}
          </strong>
        </div>
      )}
      <div
        className={cn(
          "max-w-[720px] px-[18px] rounded-2xl text-base leading-relaxed",
          emoji ? "text-[28px] py-4" : "py-3.5",
          side === "wi"
            ? "bg-white/10 backdrop-blur-md text-white"
            : "bg-[#ECFD01]/15 text-white border border-[#ECFD01]/20"
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </AnimatedDiv>
  );
});

// ─── TextCard ────────────────────────────────────────────────────────────────

export const TextCard = memo(function TextCard({
  fields,
  mode,
  formData,
  onUpdate,
  onContinue,
  onBack,
  showBack,
  animate,
  delay,
  hideMeta,
  errors,
  setErrors,
}: {
  fields: TextField[];
  mode?: string;
  formData: Record<string, unknown>;
  onUpdate: (key: string, val: string) => void;
  onContinue: () => void;
  onBack: () => void;
  showBack: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
  errors: Record<string, boolean>;
  setErrors: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}) {
  const isCompleted = mode === "completed";
  const allFilled = fields.every((f) => (formData[f.key] as string)?.trim());
  const [visibleCount, setVisibleCount] = useState(
    isCompleted || allFilled ? fields.length : 1
  );
  const refs = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});

  useEffect(() => {
    for (const f of fields) {
      const el = refs.current[f.key];
      if (el && !(formData[f.key] as string)?.trim()) {
        setTimeout(() => el?.focus(), animate ? (delay || 0) + 350 : 50);
        break;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (visibleCount <= 1) return;
    const lastField = fields[visibleCount - 1];
    if (!lastField) return;
    const el = refs.current[lastField.key];
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [visibleCount, fields]);

  const handleContinue = () => {
    if (visibleCount < fields.length) {
      setVisibleCount(visibleCount + 1);
      setTimeout(() => refs.current[fields[visibleCount]?.key]?.focus(), 30);
      return;
    }
    const newErrors: Record<string, boolean> = {};
    const errorMsgs: Record<string, string> = {};
    let valid = true;
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    fields.forEach((f) => {
      const val = (formData[f.key] as string)?.trim();
      if (!val) {
        newErrors[f.key] = true;
        errorMsgs[f.key] = "This field is required.";
        valid = false;
        return;
      }
      if (f.type === "email" && !EMAIL_RE.test(val)) {
        newErrors[f.key] = true;
        errorMsgs[f.key] = "Please enter a valid email address.";
        valid = false;
      }
    });
    setErrors((prev) => ({ ...prev, ...newErrors }));
    if (!valid) {
      for (const f of fields) {
        if (newErrors[f.key]) {
          refs.current[f.key]?.focus();
          break;
        }
      }
      return;
    }
    onContinue();
  };

  const handleKeyDown = (e: React.KeyboardEvent, field: TextField, idx: number) => {
    if (e.key !== "Enter") return;
    if (field.textarea) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        handleContinue();
      }
      return;
    }
    e.preventDefault();
    if (idx < fields.length - 1) {
      setVisibleCount(idx + 2);
      setTimeout(() => refs.current[fields[idx + 1].key]?.focus(), 30);
    } else {
      handleContinue();
    }
  };

  return (
    <AnimatedDiv
      animate={animate}
      delay={delay}
      className={cn("flex flex-col items-end")}
    >
      {!hideMeta && (
        <div className="text-[13px] text-white/50 mb-1.5">
          <strong className="text-white/70 font-semibold">You</strong>
        </div>
      )}
      <div className="w-full max-w-[720px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        {fields.map((field, idx) => {
          if (idx >= visibleCount) return null;
          const val = (formData[field.key] as string) || "";
          const hasError = errors[field.key];
          const Tag = field.textarea ? "textarea" : "input";

          return (
            <div key={field.key} className="px-6 py-5 border-b border-white/5 last:border-b-0">
              {!isCompleted && (
                <label className="block mb-2.5 text-base font-medium text-white/90">{field.label}</label>
              )}
              <Tag
                ref={(el: HTMLInputElement | HTMLTextAreaElement | null) => {
                  refs.current[field.key] = el;
                }}
                {...(!field.textarea ? { type: field.type || "text" } : {})}
                placeholder={isCompleted ? "" : field.placeholder || ""}
                value={val}
                disabled={isCompleted}
                readOnly={isCompleted}
                className={cn(
                  "w-full rounded-xl px-4 py-3 text-base border outline-none transition-all",
                  isCompleted
                    ? "bg-transparent border-transparent text-white/80 cursor-default"
                    : "bg-white/10 border-white/15 text-white placeholder:text-white/30 focus:border-white/40 focus:bg-white/15",
                  hasError && !isCompleted
                    ? "border-red-400/50 bg-red-400/5"
                    : ""
                )}
                onChange={(e) => {
                  if (isCompleted) return;
                  onUpdate(field.key, e.target.value);
                  if (hasError && e.target.value.trim()) {
                    setErrors((prev) => ({ ...prev, [field.key]: false }));
                  }
                }}
                onKeyDown={(e) => handleKeyDown(e, field, idx)}
              />
              {hasError && !isCompleted && (
                <div className="mt-2 text-[13px] text-red-400">
                  {!(formData[field.key] as string)?.trim()
                    ? "This field is required."
                    : field.type === "email"
                    ? "Please enter a valid email address."
                    : "This field is required."}
                </div>
              )}
            </div>
          );
        })}

        {!isCompleted && (
          <div className="flex justify-between items-center gap-3 px-6 py-4 border-t border-white/5">
            <GlassButton
              type="button"
              variant="ghost"
              size="sm"
              onClick={onBack}
              className={cn(!showBack && "invisible")}
            >
              ← Back
            </GlassButton>
            <GlassButton type="button" variant="default" size="sm" onClick={handleContinue}>
              OK ↳
            </GlassButton>
          </div>
        )}
      </div>
    </AnimatedDiv>
  );
}, (prev, next) => {
  if (prev.mode !== next.mode) return false;
  if (prev.animate !== next.animate) return false;
  if (prev.delay !== next.delay) return false;
  if (prev.showBack !== next.showBack) return false;
  if (prev.hideMeta !== next.hideMeta) return false;
  for (const f of prev.fields) {
    if (String(prev.formData[f.key]) !== String(next.formData[f.key])) return false;
    if (prev.errors[f.key] !== next.errors[f.key]) return false;
  }
  return true;
});

// ─── OptionCard ───────────────────────────────────────────────────────────────

export const OptionCard = memo(function OptionCard({
  label,
  dataKey,
  options,
  multi,
  formData,
  onUpdate,
  onContinue,
  onBack,
  showBack,
  animate,
  delay,
  hideMeta,
  errors,
  setErrors,
}: {
  label: string;
  dataKey: string;
  options: Option[];
  multi: boolean;
  formData: Record<string, unknown>;
  onUpdate: (key: string, val: string | string[]) => void;
  onContinue: () => void;
  onBack: () => void;
  showBack: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
  errors: Record<string, boolean>;
  setErrors: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}) {
  const isSelected = (title: string) => {
    const val = formData[dataKey];
    if (multi) return Array.isArray(val) && val.includes(title);
    return val === title;
  };

  const toggle = (title: string) => {
    if (multi) {
      const cur = (formData[dataKey] as string[]) || [];
      onUpdate(dataKey, cur.includes(title) ? cur.filter((t) => t !== title) : [...cur, title]);
    } else {
      onUpdate(dataKey, title);
    }
    setErrors((prev) => ({ ...prev, [dataKey]: false }));
  };

  const handleContinue = () => {
    const val = formData[dataKey];
    const hasValue = multi ? Array.isArray(val) && val.length > 0 : !!val;
    if (!hasValue) {
      setErrors((prev) => ({ ...prev, [dataKey]: true }));
      return;
    }
    onContinue();
  };

  return (
    <AnimatedDiv
      animate={animate}
      delay={delay}
      className={cn("flex flex-col items-end")}
    >
      {!hideMeta && (
        <div className="text-[13px] text-white/50 mb-1.5">
          <strong className="text-white/70 font-semibold">You</strong>
        </div>
      )}
      <div className="w-full max-w-[720px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 text-base font-medium text-white/90">{label}</div>
        <div className="flex flex-col">
          {options.map((opt) => {
            const selected = isSelected(opt.title);
            return (
              <button
                key={opt.title}
                type="button"
                onClick={() => toggle(opt.title)}
                className={cn(
                  "w-full text-left px-6 py-4 border-t border-white/5 transition-all duration-150 flex items-center gap-3 group",
                  selected
                    ? "bg-[#ECFD01]/10 text-white"
                    : "bg-transparent text-white/60 hover:bg-white/5 hover:text-white"
                )}
              >
                <div
                  className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-all",
                    selected
                      ? "border-[#ECFD01] bg-[#ECFD01] text-[#121212]"
                      : "border-white/25"
                  )}
                >
                  {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={cn("block text-base", selected && "font-semibold")}>{opt.title}</span>
                  {opt.desc && (
                    <span className="block text-[13px] text-white/40 mt-0.5">{opt.desc}</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        {errors[dataKey] && (
          <div className="px-6 pb-2 text-[13px] text-red-400">Please select at least one option.</div>
        )}
        <div className="flex justify-between items-center gap-3 px-6 py-4 border-t border-white/5">
          <GlassButton
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBack}
            className={cn(!showBack && "invisible")}
          >
            ← Back
          </GlassButton>
          <GlassButton type="button" variant="default" size="sm" onClick={handleContinue}>
            OK ↳
          </GlassButton>
        </div>
      </div>
    </AnimatedDiv>
  );
}, (prev, next) => {
  if (prev.animate !== next.animate) return false;
  if (prev.delay !== next.delay) return false;
  if (prev.showBack !== next.showBack) return false;
  if (prev.hideMeta !== next.hideMeta) return false;
  if (prev.label !== next.label) return false;
  if (prev.dataKey !== next.dataKey) return false;
  if (prev.multi !== next.multi) return false;
  const prevVal = prev.formData[prev.dataKey];
  const nextVal = next.formData[next.dataKey];
  if (Array.isArray(prevVal) && Array.isArray(nextVal)) {
    if (prevVal.length !== nextVal.length) return false;
    if (prevVal.some((v, i) => v !== nextVal[i])) return false;
  } else if (String(prevVal) !== String(nextVal)) {
    return false;
  }
  if (prev.errors[prev.dataKey] !== next.errors[next.dataKey]) return false;
  return true;
});

// ─── AnswerBubble ─────────────────────────────────────────────────────────────

export const AnswerBubble = memo(function AnswerBubble({
  html,
  hideMeta,
}: {
  html: string;
  hideMeta?: boolean;
}) {
  return (
    <div className="flex flex-col items-end">
      {!hideMeta && (
        <div className="text-[13px] text-white/50 mb-1.5">
          <strong className="text-white/70 font-semibold">You</strong>
        </div>
      )}
      <div
        className="max-w-[720px] px-[18px] py-3.5 rounded-2xl text-base leading-relaxed bg-[#ECFD01]/15 text-white border border-[#ECFD01]/20"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
});

// ─── SummaryCard ──────────────────────────────────────────────────────────────

export const SummaryCard = memo(function SummaryCard({
  formData,
  onSubmit,
  onBack,
  isSubmitting,
  animate,
  delay,
  hideMeta,
}: {
  formData: Record<string, unknown>;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
}) {
  const summaryItems = [
    { label: "Name", key: "name" },
    { label: "Role", key: "role" },
    { label: "Company", key: "company" },
    { label: "Website", key: "website" },
    { label: "Location", key: "businessLocation" },
    { label: "Primary Market", key: "primaryMarket" },
    { label: "Services", key: "services", array: true },
    { label: "Brand Stage", key: "brandStage" },
    { label: "Category", key: "category" },
    { label: "Project", key: "projectDescription" },
    { label: "Challenge", key: "mainChallenge" },
    { label: "Start Date", key: "startDate" },
    { label: "Target Launch", key: "targetLaunchDate" },
    { label: "Investment", key: "investmentRange" },
    { label: "Revenue", key: "revenueRange" },
    { label: "Email", key: "email" },
    { label: "Source", key: "howDidYouHear" },
  ];

  return (
    <AnimatedDiv
      animate={animate}
      delay={delay}
      className={cn("flex flex-col items-end")}
    >
      {!hideMeta && (
        <div className="text-[13px] text-white/50 mb-1.5">
          <strong className="text-white/70 font-semibold">You</strong>
        </div>
      )}
      <div className="w-full max-w-[720px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 text-base font-medium text-white/90">Review your inquiry</div>
        <div className="px-6 pb-4 space-y-3">
          {summaryItems.map((item) => {
            const val = formData[item.key];
            if (!val || (Array.isArray(val) && val.length === 0)) return null;
            const display = item.array ? (val as string[]).join(", ") : String(val);
            return (
              <div key={item.key} className="flex justify-between gap-4 text-sm">
                <span className="text-white/50 shrink-0">{item.label}</span>
                <span className="text-white text-right truncate">{display}</span>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between items-center gap-3 px-6 py-4 border-t border-white/5">
          <GlassButton type="button" variant="ghost" size="sm" onClick={onBack}>
            ← Back
          </GlassButton>
          <GlassButton
            type="button"
            variant="primary"
            size="sm"
            onClick={onSubmit}
            disabled={isSubmitting}
            className="min-w-[100px]"
          >
            {isSubmitting ? "Sending..." : "Submit ↳"}
          </GlassButton>
        </div>
      </div>
    </AnimatedDiv>
  );
}, (prev, next) => {
  if (prev.animate !== next.animate) return false;
  if (prev.delay !== next.delay) return false;
  if (prev.hideMeta !== next.hideMeta) return false;
  if (prev.isSubmitting !== next.isSubmitting) return false;
  const keys = ["name","role","company","website","businessLocation","primaryMarket","services","brandStage","category","projectDescription","mainChallenge","startDate","targetLaunchDate","investmentRange","revenueRange","email","howDidYouHear"];
  for (const key of keys) {
    const p = prev.formData[key];
    const n = next.formData[key];
    if (Array.isArray(p) && Array.isArray(n)) {
      if (p.length !== n.length) return false;
      if (p.some((v, i) => v !== n[i])) return false;
    } else if (String(p) !== String(n)) {
      return false;
    }
  }
  return true;
});
