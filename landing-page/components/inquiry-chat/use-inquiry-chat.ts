"use client";

import { useState, useRef, useCallback, useMemo, useEffect } from "react";
import { getStepConfig } from "./constants";
import type { ChatItem, Mode, StepConfig } from "./types";

function getAnswerText(
  card: NonNullable<StepConfig["card"]>,
  data: Record<string, unknown>
): string | null {
  if (card.type === "text") {
    const parts = card.fields
      .map((f) => {
        const v = String(data[f.key] || "").trim();
        return v ? v : null;
      })
      .filter(Boolean) as string[];
    return parts.length ? parts.join(" — ") : null;
  }
  if (card.type === "option") {
    const val = data[card.dataKey];
    if (card.multi) {
      const arr = Array.isArray(val) ? val : [];
      return arr.length ? arr.join(", ") : null;
    }
    return val ? String(val) : null;
  }
  return null;
}

export function useInquiryChat(mode: Mode, onClose?: () => void) {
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
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return step.card.fields.every((f) => {
          const val = String(formDataRef.current[f.key] || "").trim();
          if (!val) return false;
          if (f.type === "email" && !EMAIL_RE.test(val)) return false;
          return true;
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
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const newErrors: Record<string, boolean> = {};
        step.card.fields.forEach((f) => {
          const val = String(formDataRef.current[f.key] || "").trim();
          if (!val) {
            newErrors[f.key] = true;
            return;
          }
          if (f.type === "email" && !EMAIL_RE.test(val)) {
            newErrors[f.key] = true;
          }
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
        services: Array.isArray(formData.services) ? formData.services : [],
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
    let raf: number;
    const t = setTimeout(() => {
      raf = requestAnimationFrame(() => {
        if (chatRef.current) {
          const el = chatRef.current;
          const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
          if (nearBottom) {
            el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
          }
        }
      });
    }, 400);
    return () => {
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [currentStep, finished, isSubmitted]);

  const items = useMemo(() => {
    const items: ChatItem[] = [];
    let prevSide: "wi" | "client" | null = null;
    let delayMs = 0;
    const B_DELAY = 140;
    const C_DELAY = 200;

    const push = (item: ChatItem) => {
      if (item.side) {
        item.hideMeta = item.side === prevSide;
        prevSide = item.side;
      }
      items.push(item);
    };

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

    for (let i = 1; i <= currentStep; i++) {
      const step = STEP_CONFIG[i];
      const isCompleted = i < currentStep || finished;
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
        if (isCompleted) {
          const answerHtml = getAnswerText(step.card, formDataRef.current);
          if (answerHtml) {
            delayMs += C_DELAY;
            push({
              type: "answer",
              key: `answer-${i}`,
              side: "client",
              html: answerHtml,
              animate: shouldAnim,
              delay: shouldAnim ? delayMs : 0,
            });
          }
        } else {
          delayMs += C_DELAY;
          const card = step.card;
          if (card.type === "text") {
            push({
              type: "text",
              key: `card-${i}`,
              side: "client",
              fields: card.fields,
              mode: "active",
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
              mode: "active",
              animate: shouldAnim,
              delay: shouldAnim ? delayMs : 0,
              showBack: card.showBack,
            });
          } else if (card.type === "summary") {
            push({
              type: "summary",
              key: `card-${i}`,
              side: "client",
              mode: "active",
              animate: shouldAnim,
              delay: shouldAnim ? delayMs : 0,
              showBack: card.showBack,
            });
          }
        }
      }
    }

    if (finished && !isSubmitted) {
      const shouldAnim = animStep === 99;
      [
        { side: "wi" as const, html: "Perfect. Thank you for sharing." },
        { side: "wi" as const, html: "We'll review your inquiry carefully and get back to you with the best next step if the project aligns." },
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

  return {
    mode,
    onClose,
    currentStep,
    finished,
    animStep,
    formData,
    errors,
    isSubmitting,
    isSubmitted,
    chatRef,
    update,
    goNext,
    goBack,
    handleSubmit,
    setErrors,
    items,
  };
}
