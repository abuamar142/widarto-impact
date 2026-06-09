"use client";

import { useState, useEffect, useRef, useCallback, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassButton } from "@/components/ui/glass-button";
import { Check } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Mode = "modal" | "inline";

type BubbleSide = "wi" | "client";

interface TextField {
  key: string;
  label: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}

interface Option {
  title: string;
  desc?: string;
}

interface StepConfig {
  prompts: { side: BubbleSide; html: string; emoji?: boolean }[];
  card:
    | { type: "text"; fields: TextField[]; showBack: boolean }
    | { type: "option"; label: string; dataKey: string; options: Option[]; multi: boolean; showBack: boolean }
    | { type: "summary"; showBack: boolean }
    | null;
}

interface InquiryChatProps {
  mode?: Mode;
  onClose?: () => void;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SERVICE_OPTIONS: Option[] = [
  { title: "Brand Strategy", desc: "Positioning, architecture, naming" },
  { title: "Brand Identity", desc: "Visual system, guidelines, assets" },
  { title: "Packaging Design", desc: "Structural & graphic design" },
  { title: "Launch Assets", desc: "Go-to-market creative materials" },
  { title: "Web & eCommerce", desc: "Website design & development" },
  { title: "Content Production", desc: "Photography, video, copywriting" },
  { title: "Ongoing Support", desc: "Retainer-based creative partnership" },
  { title: "Need something else? Tell us more.", desc: "Custom requirements" },
];

const BRAND_STAGE_OPTIONS: Option[] = [
  { title: "A new brand" },
  { title: "An existing brand preparing for launch" },
  { title: "A brand refresh" },
  { title: "A product line extension" },
  { title: "A repositioning project" },
];

const START_DATE_OPTIONS: Option[] = [
  { title: "Immediately" },
  { title: "In a month" },
  { title: "In 2-3 months" },
  { title: "In 3-6 months" },
  { title: "6 months or later" },
];

const INVESTMENT_OPTIONS: Option[] = [
  { title: "From USD 10,000 — Focused scope" },
  { title: "USD 15,000 — USD 25,000" },
  { title: "USD 25,000 — USD 50,000" },
  { title: "USD 50,000 — USD 75,000" },
  { title: "USD 75,000 — USD 100,000" },
  { title: "USD 100,000+" },
];

const REVENUE_OPTIONS: Option[] = [
  { title: "Pre-revenue" },
  { title: "Under USD 500K" },
  { title: "USD 500K to 2M" },
  { title: "USD 2M to 10M" },
  { title: "USD 10M+" },
  { title: "Prefer not to disclose" },
];

function getGreeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

// ─── Step Config ──────────────────────────────────────────────────────────────

function getStepConfig(): StepConfig[] {
  const greeting = getGreeting();
  return [
    // Step 0: Intro
    {
      prompts: [
        { side: "wi", html: `${greeting}.` },
        { side: "wi", html: "I'm Eko, Founder and Creative Director of Widarto Impact." },
        { side: "client", html: "👋", emoji: true },
        { side: "client", html: "Nice to meet you, Eko." },
      ],
      card: null,
    },
    // Step 1: Name & Role
    {
      prompts: [{ side: "wi", html: "<strong>Let's start with your name and role.</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "name", label: "My name is", placeholder: "John Doe" },
          { key: "role", label: "I'm a", placeholder: "Marketing Director" },
        ],
        showBack: false,
      },
    },
    // Step 2: Company & Website
    {
      prompts: [{ side: "wi", html: "<strong>What company are you with?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "company", label: "at", placeholder: "ACME Corp" },
          { key: "website", label: "Our website", placeholder: "https://..." },
        ],
        showBack: true,
      },
    },
    // Step 3: Location & Market
    {
      prompts: [{ side: "wi", html: "<strong>Where is your business based?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "businessLocation", label: "City / Country", placeholder: "Jakarta, Indonesia" },
          { key: "primaryMarket", label: "Primary Market", placeholder: "United States, GCC, Southeast Asia..." },
        ],
        showBack: true,
      },
    },
    // Step 4: Services
    {
      prompts: [{ side: "wi", html: "<strong>Which services are you interested in?</strong>" }],
      card: {
        type: "option",
        label: "I need help with:",
        dataKey: "services",
        options: SERVICE_OPTIONS,
        multi: true,
        showBack: true,
      },
    },
    // Step 5: Brand Stage
    {
      prompts: [{ side: "wi", html: "<strong>What stage is your brand at?</strong>" }],
      card: {
        type: "option",
        label: "My project is:",
        dataKey: "brandStage",
        options: BRAND_STAGE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    // Step 6: Project Details
    {
      prompts: [{ side: "wi", html: "<strong>Tell us about your project.</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "category", label: "Category / Industry", placeholder: "Beverage, skincare, snacks..." },
          { key: "projectDescription", label: "I wish to", placeholder: "What do you want to build or improve?", textarea: true },
          { key: "mainChallenge", label: "Our main challenge", placeholder: "What's unclear or underperforming?", textarea: true },
        ],
        showBack: true,
      },
    },
    // Step 7: Start Date
    {
      prompts: [{ side: "wi", html: "<strong>When would you like to start?</strong>" }],
      card: {
        type: "option",
        label: "We can start:",
        dataKey: "startDate",
        options: START_DATE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    // Step 8: Target Launch
    {
      prompts: [{ side: "wi", html: "<strong>Do you have a target launch date?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "targetLaunchDate", label: "Target launch date", placeholder: "YYYY-MM-DD", type: "date" },
        ],
        showBack: true,
      },
    },
    // Step 9: Investment Range
    {
      prompts: [{ side: "wi", html: "<strong>What budget range do you have in mind?</strong>" }],
      card: {
        type: "option",
        label: "Investment range:",
        dataKey: "investmentRange",
        options: INVESTMENT_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    // Step 10: Revenue Range
    {
      prompts: [{ side: "wi", html: "<strong>What's your current annual revenue range?</strong>" }],
      card: {
        type: "option",
        label: "Revenue range:",
        dataKey: "revenueRange",
        options: REVENUE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    // Step 11: Email
    {
      prompts: [{ side: "wi", html: "<strong>What's your email?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "email", label: "You can reach me at", placeholder: "you@email.com", type: "email" },
        ],
        showBack: true,
      },
    },
    // Step 12: How did you hear
    {
      prompts: [{ side: "wi", html: "<strong>How did you hear about us?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "howDidYouHear", label: "I found you through", placeholder: "Google, Instagram, referral..." },
        ],
        showBack: true,
      },
    },
    // Step 13: Summary & Submit
    {
      prompts: [{ side: "wi", html: "<strong>Please review your answers and submit.</strong>" }],
      card: { type: "summary", showBack: true },
    },
  ];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cx(...args: (string | boolean | undefined)[]) {
  return args.filter(Boolean).join(" ");
}

// ─── Bubble Component ─────────────────────────────────────────────────────────

const Bubble = memo(function Bubble({
  side,
  html,
  emoji,
  animate,
  delay,
  hideMeta,
}: {
  side: BubbleSide;
  html: string;
  emoji?: boolean;
  animate?: boolean;
  delay?: number;
  hideMeta?: boolean;
}) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (delay || 0) / 1000, ease: "easeOut" }}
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
    </motion.div>
  );
}

// ─── TextCard Component ───────────────────────────────────────────────────────

const TextCard = memo(function TextCard({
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

  // Scroll field baru ke view saat visibleCount bertambah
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
    // Kalau masih ada field yang belum tampil, tampilkan field berikutnya
    if (visibleCount < fields.length) {
      setVisibleCount(visibleCount + 1);
      setTimeout(() => refs.current[fields[visibleCount]?.key]?.focus(), 30);
      return;
    }

    // Semua field sudah tampil — validasi semua
    const newErrors: Record<string, boolean> = {};
    let valid = true;
    fields.forEach((f) => {
      if (!(formData[f.key] as string)?.trim()) {
        newErrors[f.key] = true;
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

    // Textarea: Ctrl+Enter atau Cmd+Enter untuk lanjut
    if (field.textarea) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        handleContinue();
      }
      return;
    }

    // Input: Enter untuk lanjut
    e.preventDefault();
    if (idx < fields.length - 1) {
      setVisibleCount(idx + 2);
      setTimeout(() => refs.current[fields[idx + 1].key]?.focus(), 30);
    } else {
      handleContinue();
    }
  };

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (delay || 0) / 1000, ease: "easeOut" }}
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
                <div className="mt-2 text-[13px] text-red-400">This field is required.</div>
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
    </motion.div>
  );
}

// ─── OptionCard Component ─────────────────────────────────────────────────────

const OptionCard = memo(function OptionCard({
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
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (delay || 0) / 1000, ease: "easeOut" }}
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
    </motion.div>
  );
}

// ─── SummaryCard Component ────────────────────────────────────────────────────

const SummaryCard = memo(function SummaryCard({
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
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: (delay || 0) / 1000, ease: "easeOut" }}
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
    </motion.div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────

export default function InquiryChat({ mode = "inline", onClose }: InquiryChatProps) {
  const STEP_CONFIG = useRef(getStepConfig()).current;
  const [currentStep, setCurrentStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [animStep, setAnimStep] = useState(-1);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const formDataRef = useRef(formData);
  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  const update = useCallback((key: string, val: unknown) => {
    setFormData((p) => ({ ...p, [key]: val }));
    setErrors((p) => ({ ...p, [key]: false }));
  }, []);

  const validateStep = useCallback(
    (stepIndex: number): boolean => {
      const step = STEP_CONFIG[stepIndex];
      if (!step.card || step.card.type === "summary") return true;
      if (step.card.type === "text") {
        return step.card.fields.every((f) => {
          const val = formDataRef.current[f.key];
          return val && String(val).trim().length > 0;
        });
      }
      if (step.card.type === "option") {
        const val = formDataRef.current[step.card.dataKey];
        return step.card.multi
          ? Array.isArray(val) && val.length > 0
          : !!val;
      }
      return true;
    },
    [STEP_CONFIG]
  );

  const goNext = useCallback(() => {
    if (!validateStep(currentStep)) {
      const step = STEP_CONFIG[currentStep];
      if (step.card?.type === "text") {
        const newErrors: Record<string, boolean> = {};
        step.card.fields.forEach((f) => {
          const val = formDataRef.current[f.key];
          if (!val || !String(val).trim()) newErrors[f.key] = true;
        });
        setErrors((p) => ({ ...p, ...newErrors }));
      }
      if (step.card?.type === "option") {
        const dataKey = step.card.dataKey;
        setErrors((p) => ({ ...p, [dataKey]: true }));
      }
      return;
    }
    if (currentStep < STEP_CONFIG.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setAnimStep(next);
    } else {
      setFinished(true);
      setAnimStep(99);
    }
  }, [currentStep, STEP_CONFIG, validateStep]);

  const goBack = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((p) => p - 1);
      setFinished(false);
      setAnimStep(-1);
    }
  }, [currentStep]);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        // Ensure arrays are sent properly
        services: Array.isArray(formData.services) ? formData.services : [],
        // Send empty strings for optional fields not collected
        otherServiceDetails: "",
        specificInvestmentDetails: "",
        additionalNotes: "",
      };

      const response = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("Failed to submit. Please try again.");
      }
    } catch {
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  // Clear animStep after animations finish
  useEffect(() => {
    if (animStep < 0) return;
    const t = setTimeout(() => setAnimStep(-1), 3000);
    return () => clearTimeout(t);
  }, [animStep]);

  // Scroll to bottom on step change
  useEffect(() => {
    const t = setTimeout(() => {
      if (chatRef.current) {
        chatRef.current.scrollTo({
          top: chatRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }, 600);
    return () => clearTimeout(t);
  }, [currentStep, finished, isSubmitted]);

  // ── Build render list ────────────────────────────────────────────────────────

  const items = useMemo(() => {
    const items: {
      type: string;
      key: string;
      side?: BubbleSide;
      html?: string;
      emoji?: boolean;
      animate?: boolean;
      delay?: number;
      hideMeta?: boolean;
      fields?: TextField[];
      mode?: string;
      showBack?: boolean;
      label?: string;
      dataKey?: string;
      options?: Option[];
      multi?: boolean;
    }[] = [];

    let prevSide: BubbleSide | null = null;
    let delayMs = 0;
    const B_DELAY = 140;
    const C_DELAY = 200;

    const push = (item: typeof items[0]) => {
      if (item.side) {
        item.hideMeta = item.side === prevSide;
        prevSide = item.side;
      }
      items.push(item);
    };

    // Intro bubbles
    STEP_CONFIG[0].prompts.forEach((b, i) =>
      push({
        type: "bubble",
        key: `intro-${i}`,
        side: b.side,
        html: b.html,
        emoji: b.emoji,
        animate: false,
        delay: 0,
      })
    );

    // Steps
    for (let i = 1; i <= currentStep; i++) {
      const step = STEP_CONFIG[i];
      const isCompleted = i < currentStep || finished;
      const cardMode = isCompleted ? "completed" : "active";
      const shouldAnim = animStep === i;

      step.prompts.forEach((p, pi) => {
        delayMs += B_DELAY;
        push({
          type: "bubble",
          key: `prompt-${i}-${pi}`,
          side: "wi",
          html: p.html,
          animate: shouldAnim,
          delay: shouldAnim ? delayMs : 0,
        });
      });

      if (step.card) {
        delayMs += C_DELAY;
        const card = step.card;
        if (card.type === "text") {
          push({
            type: "text",
            key: `card-${i}`,
            side: "client",
            fields: card.fields,
            mode: cardMode,
            animate: shouldAnim,
            delay: shouldAnim ? delayMs : 0,
            showBack: card.showBack,
          });
        } else if (card.type === "option") {
          push({
            type: "option",
            key: `card-${i}`,
            side: "client",
            label: card.label,
            dataKey: card.dataKey,
            options: card.options,
            multi: card.multi,
            mode: cardMode,
            animate: shouldAnim,
            delay: shouldAnim ? delayMs : 0,
            showBack: card.showBack,
          });
        } else if (card.type === "summary") {
          push({
            type: "summary",
            key: `card-${i}`,
            side: "client",
            mode: cardMode,
            animate: shouldAnim,
            delay: shouldAnim ? delayMs : 0,
            showBack: card.showBack,
          });
        }
      }
    }

    // Closing bubbles after submission
    if (finished && !isSubmitted) {
      const shouldAnim = animStep === 99;
      [
        { side: "wi" as const, html: "Perfect. Thank you for sharing." },
        {
          side: "wi" as const,
          html: "We'll review your inquiry carefully and get back to you with the best next step if the project aligns.",
        },
        { side: "client" as const, html: "Sounds good." },
        { side: "wi" as const, html: "Speak soon." },
      ].forEach((b, i) => {
        delayMs += B_DELAY;
        push({
          type: "bubble",
          key: `close-${i}`,
          side: b.side,
          html: b.html,
          animate: shouldAnim,
          delay: shouldAnim ? delayMs : 0,
        });
      });
    }

    return items;
  }, [currentStep, finished, animStep, isSubmitted, STEP_CONFIG]);

  // ── Success State ─────────────────────────────────────────────────────────────

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 min-h-[400px]">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-20 h-20 rounded-full bg-[#ECFD01]/20 flex items-center justify-center mb-8"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ECFD01" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-semibold mb-4 text-white"
        >
          Thank you.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-white/70 leading-relaxed max-w-md"
        >
          Your inquiry has been received. We&apos;ll review it carefully and get back to you if it feels like a strong fit.
        </motion.p>
        {mode === "modal" && onClose && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassButton onClick={onClose} className="mt-10" variant="primary">
              Close
            </GlassButton>
          </motion.div>
        )}
      </div>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div
      ref={chatRef}
      className={cn(
        "overflow-y-auto chat-scroll flex-1",
        mode === "modal" ? "h-full" : "h-full"
      )}
    >
      <div className="flex flex-col gap-4 p-4 min-h-full">
        <AnimatePresence mode="popLayout">
          {items.map((item) => {
            if (item.type === "bubble") {
              return (
                <Bubble
                  key={item.key}
                  side={item.side!}
                  html={item.html!}
                  emoji={item.emoji}
                  animate={item.animate}
                  delay={item.delay}
                  hideMeta={item.hideMeta}
                />
              );
            }
            if (item.type === "text") {
              return (
                <TextCard
                  key={item.key}
                  fields={item.fields!}
                  mode={item.mode}
                  formData={formData}
                  onUpdate={update}
                  onContinue={goNext}
                  onBack={goBack}
                  showBack={item.showBack!}
                  animate={item.animate}
                  delay={item.delay}
                  hideMeta={item.hideMeta}
                  errors={errors}
                  setErrors={setErrors}
                />
              );
            }
            if (item.type === "option") {
              return (
                <OptionCard
                  key={item.key}
                  label={item.label!}
                  dataKey={item.dataKey!}
                  options={item.options!}
                  multi={item.multi!}
                  formData={formData}
                  onUpdate={update}
                  onContinue={goNext}
                  onBack={goBack}
                  showBack={item.showBack!}
                  animate={item.animate}
                  delay={item.delay}
                  hideMeta={item.hideMeta}
                  errors={errors}
                  setErrors={setErrors}
                />
              );
            }
            if (item.type === "summary") {
              return (
                <SummaryCard
                  key={item.key}
                  formData={formData}
                  onSubmit={handleSubmit}
                  onBack={goBack}
                  isSubmitting={isSubmitting}
                  animate={item.animate}
                  delay={item.delay}
                  hideMeta={item.hideMeta}
                />
              );
            }
            return null;
          })}
        </AnimatePresence>

        {/* Start button for step 0 */}
        {currentStep === 0 && !finished && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex justify-end"
          >
            <GlassButton variant="primary" size="sm" onClick={goNext}>
              Start ↳
            </GlassButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
