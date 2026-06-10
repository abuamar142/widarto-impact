"use client";

import { useEffect, useCallback } from "react";
import { useChatEngine } from "./hooks/use-chat-engine";
import { ChatContainer } from "./components/chat-container";
import { MessageList } from "./components/message-list";
import { TextStepCard } from "./components/text-step-card";
import { OptionStepCard } from "./components/option-step-card";
import { SuccessScreen } from "./components/success-screen";
import { ChatButton } from "./components/chat-button";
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
  const userName = String(formData.fullName || "").trim() || undefined;

  // Auto-start chat on mount
  useEffect(() => {
    const timer = setTimeout(() => start(), 200);
    return () => clearTimeout(timer);
  }, [start]);

  // Auto-submit when entering submitting phase (after last step)
  useEffect(() => {
    if (phase.type === "submitting") {
      submit();
    }
  }, [phase.type, submit]);

  const handleUpdate = useCallback(
    (key: string, value: string | string[]) => {
      send(value, key);
    },
    [send]
  );

  if (isSuccess) {
    return (
      <ChatContainer>
        <SuccessScreen mode={mode} onClose={onClose} />
      </ChatContainer>
    );
  }

  const isWaiting = phase.type === "waiting";
  const card = currentStepConfig?.card;

  return (
    <ChatContainer ref={chatContainerRef}>
      <div className="flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 py-4">
        <div className="flex flex-col gap-3">
          <MessageList
            messages={messages}
            phase={phase}
            userName={userName}
            formData={formData}
            onUpdate={handleUpdate}
          />

          {/* Active step card */}
          {isWaiting && card && (
            <>
              {card.type === "text" && (
                <TextStepCard
                  fields={card.fields}
                  formData={formData}
                  errors={errors}
                  currentFieldIndex={state.currentFieldIndex}
                  showBack={card.showBack}
                  userName={userName}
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
                  userName={userName}
                  onUpdate={handleUpdate}
                  onContinue={continueStep}
                  onBack={goBack}
                />
              )}
            </>
          )}

          {/* Error state */}
          {phase.type === "error" && (
            <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4 rounded-2xl">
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
            <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4 rounded-2xl">
              <div className="text-sm text-[rgba(17,17,17,0.4)] italic">Sending your inquiry...</div>
            </div>
          )}
        </div>
      </div>
    </ChatContainer>
  );
}
