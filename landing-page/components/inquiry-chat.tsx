"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassButton } from "@/components/ui/glass-button";
import { useInquiryChat } from "./inquiry-chat/use-inquiry-chat";
import { Bubble, TextCard, OptionCard, SummaryCard, AnswerBubble } from "./inquiry-chat/chat-components";
import type { InquiryChatProps } from "./inquiry-chat/types";

export default function InquiryChat({ mode = "inline", onClose }: InquiryChatProps) {
  const {
    currentStep,
    finished,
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
  } = useInquiryChat(mode, onClose);

  // ── Success State ────────────────────────────────────────────────────────────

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

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div
      ref={chatRef}
      className={cn(
        "overflow-y-auto chat-scroll flex-1",
        mode === "modal" ? "h-full" : "h-full"
      )}
    >
      <div className="flex flex-col gap-4 p-4 min-h-full">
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
          if (item.type === "answer") {
            return (
              <AnswerBubble
                key={item.key}
                html={item.html!}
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
