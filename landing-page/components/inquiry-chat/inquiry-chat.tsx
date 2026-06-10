"use client";

import { useEffect, useCallback } from "react";
import { useChatEngine } from "./hooks/use-chat-engine";
import { ChatContainer } from "./components/chat-container";
import { MessageList } from "./components/message-list";
import { TextStepCard } from "./components/text-step-card";
import { OptionStepCard } from "./components/option-step-card";
import { SuccessScreen } from "./components/success-screen";
import { ChatButton } from "./components/chat-button";
import { summaryLabels } from "./schema";
import type { InquiryChatProps } from "./types";

export default function InquiryChat({ mode = "inline", onClose }: InquiryChatProps) {
  const engine = useChatEngine(mode, onClose);
  const {
    state,
    currentStep,
    currentStepConfig,
    chatContainerRef,
    start,
    send,
    miniOk,
    continueStep,
    goBack,
    submit,
    retry,
  } = engine;

  const { messages, phase, formData, errors, isSubmitting } = state;
  const isSuccess = phase.type === "success";

  // Auto-start chat on mount
  useEffect(() => {
    const timer = setTimeout(() => start(), 200);
    return () => clearTimeout(timer);
  }, [start]);

  const handleUpdate = useCallback(
    (key: string, value: string | string[]) => {
      send(value, key);
    },
    [send]
  );

  if (isSuccess) {
    return (
      <ChatContainer>
        <MessageList messages={messages} phase={phase} />
        <SuccessScreen mode={mode} onClose={onClose} />
      </ChatContainer>
    );
  }

  const isWaiting = phase.type === "waiting";
  const card = currentStepConfig?.card;
  const isReview = card?.type === "review";

  return (
    <ChatContainer ref={chatContainerRef}>
      <MessageList messages={messages} phase={phase} />

      {/* Active step card */}
      {isWaiting && card && !isReview && (
        <div className="px-4 sm:px-6 pb-4">
          {card.type === "text" && (
            <TextStepCard
              fields={card.fields}
              formData={formData}
              errors={errors}
              currentFieldIndex={state.currentFieldIndex}
              showBack={card.showBack}
              onUpdate={handleUpdate}
              onMiniOk={miniOk}
              onContinue={continueStep}
              onBack={goBack}
            />
          )}
          {card.type === "option" && (
            <OptionStepCard
              label={card.label}
              dataKey={card.dataKey}
              options={card.options}
              multi={card.multi}
              formData={formData}
              errors={errors}
              showBack={card.showBack}
              onUpdate={handleUpdate}
              onContinue={continueStep}
              onBack={goBack}
            />
          )}
        </div>
      )}

      {/* Review step */}
      {isWaiting && isReview && (
        <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4">
          <div className="text-sm font-medium text-[#111] mb-3">Review your inquiry</div>
          <div className="max-h-40 overflow-y-auto chat-scroll space-y-2 mb-4 pr-1">
            {Object.entries(summaryLabels).map(([key, label]) => {
              const val = formData[key];
              if (!val || (Array.isArray(val) && val.length === 0)) return null;
              const display = Array.isArray(val) ? val.join(", ") : String(val);
              return (
                <div key={key} className="flex justify-between gap-4 text-sm">
                  <span className="text-[rgba(17,17,17,0.5)] shrink-0">{label}</span>
                  <span className="text-[#111] text-right truncate">{display}</span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between items-center gap-3">
            <ChatButton type="button" variant="ghost" size="sm" onClick={goBack}>
              ← Back
            </ChatButton>
            <ChatButton
              type="button"
              variant="primary"
              size="sm"
              onClick={submit}
              disabled={isSubmitting}
              className="min-w-[100px]"
            >
              {isSubmitting ? "Sending..." : "Submit ↳"}
            </ChatButton>
          </div>
        </div>
      )}

      {/* Error state */}
      {phase.type === "error" && (
        <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4">
          <div className="text-sm text-red-600 mb-3">{phase.message}</div>
          <div className="flex gap-3">
            <ChatButton type="button" variant="ghost" size="sm" onClick={goBack}>
              ← Back
            </ChatButton>
            <ChatButton type="button" variant="primary" size="sm" onClick={retry}>
              Try Again
            </ChatButton>
          </div>
        </div>
      )}

      {/* Submitting state */}
      {phase.type === "submitting" && (
        <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4">
          <div className="text-sm text-[rgba(17,17,17,0.4)] italic">Sending your inquiry...</div>
        </div>
      )}
    </ChatContainer>
  );
}
