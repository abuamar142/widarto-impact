"use client";

import { memo, useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { GlassButton } from "@/components/ui/glass-button";
import { Check } from "lucide-react";
import type { ChatQuestion } from "../types";
import { summaryLabels } from "../schema";

interface ChatInputBarProps {
  question: ChatQuestion | null;
  formData: Record<string, unknown>;
  errors: Record<string, string | undefined>;
  isSubmitting: boolean;
  onSend: (value: string | string[], fieldKey?: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export const ChatInputBar = memo(function ChatInputBar({
  question,
  formData,
  errors,
  isSubmitting,
  onSend,
  onSubmit,
  onBack,
}: ChatInputBarProps) {
  if (!question) return null;

  if (question.inputType === "review") {
    return (
      <ReviewInputBar
        formData={formData}
        isSubmitting={isSubmitting}
        onSubmit={onSubmit}
        onBack={onBack}
      />
    );
  }

  if (question.inputType === "options") {
    return (
      <OptionInputBar
        key={question.id}
        question={question}
        formData={formData}
        errors={errors}
        onSend={onSend}
        onBack={onBack}
      />
    );
  }

  return (
    <TextInputBar
      key={question.id}
      question={question}
      formData={formData}
      errors={errors}
      onSend={onSend}
    />
  );
});

/* ─── Text Input Bar ────────────────────────────────────────────────────────── */

function TextInputBar({
  question,
  formData,
  errors,
  onSend,
}: {
  question: ChatQuestion;
  formData: Record<string, unknown>;
  errors: Record<string, string | undefined>;
  onSend: (value: string, fieldKey?: string) => void;
}) {
  const existingValue = question.fieldKey ? String(formData[question.fieldKey] || "") : "";
  const [value, setValue] = useState(existingValue);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const error = question.fieldKey ? errors[question.fieldKey] : undefined;

  useEffect(() => {
    const el = inputRef.current;
    if (el) {
      const t = setTimeout(() => el.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [question.id]);

  const handleSend = useCallback(() => {
    if (!value.trim()) return;
    onSend(value.trim(), question.fieldKey);
    setValue("");
  }, [value, onSend, question.fieldKey]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isTextarea = question.inputType === "textarea";

  return (
    <div
      className="shrink-0 border-t px-4 sm:px-6 py-3 sm:py-4"
      style={{
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(16px)",
        borderColor: "rgba(17, 17, 17, 0.08)",
      }}
    >
      {question.label && (
        <div className="text-sm text-[rgba(17,17,17,0.55)] mb-2">{question.label}</div>
      )}
      <div className="flex items-end gap-3">
        {isTextarea ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            placeholder={question.placeholder || "Type a message..."}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            className={cn(
              "flex-1 min-w-0 rounded-xl px-4 py-3 text-base border outline-none transition-all resize-none",
              "text-[#111] placeholder:text-[rgba(17,17,17,0.28)]",
              "focus:border-[rgba(17,17,17,0.5)] focus:bg-white",
              error && "border-red-400/60 bg-red-50"
            )}
            style={{
              background: "rgba(255, 255, 255, 0.92)",
              borderColor: error ? undefined : "rgba(17, 17, 17, 0.22)",
            }}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type={question.inputType || "text"}
            placeholder={question.placeholder || "Type a message..."}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={cn(
              "flex-1 min-w-0 rounded-xl px-4 py-3 text-base border outline-none transition-all",
              "text-[#111] placeholder:text-[rgba(17,17,17,0.28)]",
              "focus:border-[rgba(17,17,17,0.5)] focus:bg-white",
              error && "border-red-400/60 bg-red-50"
            )}
            style={{
              background: "rgba(255, 255, 255, 0.92)",
              borderColor: error ? undefined : "rgba(17, 17, 17, 0.22)",
            }}
          />
        )}
        <GlassButton
          type="button"
          variant="primary"
          size="sm"
          onClick={handleSend}
          disabled={!value.trim()}
          className="shrink-0"
        >
          Send
        </GlassButton>
      </div>
      {error && (
        <div className="mt-2 text-[13px] text-red-600 animate-shake">{error}</div>
      )}
    </div>
  );
}

/* ─── Option Input Bar ──────────────────────────────────────────────────────── */

function OptionInputBar({
  question,
  formData,
  errors,
  onSend,
  onBack,
}: {
  question: ChatQuestion;
  formData: Record<string, unknown>;
  errors: Record<string, string | undefined>;
  onSend: (value: string[], fieldKey?: string) => void;
  onBack: () => void;
}) {
  const dataKey = question.fieldKey!;
  const existingValue = (formData[dataKey] as string[]) || [];
  const [selected, setSelected] = useState<string[]>(existingValue);
  const error = errors[dataKey];

  const toggle = useCallback(
    (title: string) => {
      if (question.multi) {
        setSelected((prev) =>
          prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
        );
      } else {
        // Single select — send immediately
        onSend([title], dataKey);
      }
    },
    [question.multi, onSend, dataKey]
  );

  const handleSend = useCallback(() => {
    if (selected.length === 0) return;
    onSend(selected, dataKey);
    setSelected([]);
  }, [selected, onSend, dataKey]);

  return (
    <div
      className="shrink-0 border-t px-4 sm:px-6 py-3 sm:py-4"
      style={{
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(16px)",
        borderColor: "rgba(17, 17, 17, 0.08)",
      }}
    >
      {question.label && (
        <div className="text-sm text-[rgba(17,17,17,0.55)] mb-2">{question.label}</div>
      )}
      <div className="flex flex-wrap gap-2 mb-3">
        {question.options?.map((opt) => {
          const isSelected = selected.includes(opt.title);
          return (
            <button
              key={opt.title}
              type="button"
              onClick={() => toggle(opt.title)}
              className={cn(
                "px-3 py-2 rounded-xl text-sm border transition-all duration-150",
                isSelected
                  ? "text-[#111] font-semibold"
                  : "text-[rgba(17,17,17,0.62)] hover:text-[#111]"
              )}
              style={
                isSelected
                  ? { background: "rgba(255, 255, 255, 0.28)", borderColor: "rgba(17, 17, 17, 0.12)" }
                  : { background: "rgba(255, 255, 255, 0.16)", borderColor: "rgba(17, 17, 17, 0.08)" }
              }
            >
              <div className="flex items-center gap-2">
                {question.multi && (
                  <div
                    className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all",
                      isSelected
                        ? "border-[#111] bg-[#111] text-white"
                        : "border-[rgba(17,17,17,0.25)]"
                    )}
                  >
                    {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                  </div>
                )}
                <span>{opt.title}</span>
              </div>
            </button>
          );
        })}
      </div>
      {question.multi && (
        <div className="flex justify-between items-center">
          <GlassButton type="button" variant="ghost" size="sm" onClick={onBack}>
            ← Back
          </GlassButton>
          <GlassButton
            type="button"
            variant="primary"
            size="sm"
            onClick={handleSend}
            disabled={selected.length === 0}
          >
            Send
          </GlassButton>
        </div>
      )}
      {!question.multi && (
        <div className="flex justify-start">
          <GlassButton type="button" variant="ghost" size="sm" onClick={onBack}>
            ← Back
          </GlassButton>
        </div>
      )}
      {error && (
        <div className="mt-2 text-[13px] text-red-600 animate-shake">{error}</div>
      )}
    </div>
  );
}

/* ─── Review Input Bar ──────────────────────────────────────────────────────── */

function ReviewInputBar({
  formData,
  isSubmitting,
  onSubmit,
  onBack,
}: {
  formData: Record<string, unknown>;
  isSubmitting: boolean;
  onSubmit: () => void;
  onBack: () => void;
}) {
  const items = Object.entries(summaryLabels)
    .map(([key, label]) => {
      const val = formData[key];
      if (!val || (Array.isArray(val) && val.length === 0)) return null;
      const display = Array.isArray(val) ? val.join(", ") : String(val);
      return { key, label, display };
    })
    .filter(Boolean) as { key: string; label: string; display: string }[];

  return (
    <div
      className="shrink-0 border-t px-4 sm:px-6 py-3 sm:py-4"
      style={{
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(16px)",
        borderColor: "rgba(17, 17, 17, 0.08)",
      }}
    >
      <div className="text-sm font-medium text-[#111] mb-3">Review your inquiry</div>
      <div className="max-h-40 overflow-y-auto chat-scroll space-y-2 mb-4 pr-1">
        {items.map((item) => (
          <div key={item.key} className="flex justify-between gap-4 text-sm">
            <span className="text-[rgba(17,17,17,0.5)] shrink-0">{item.label}</span>
            <span className="text-[#111] text-right truncate">{item.display}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center gap-3">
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
  );
}
