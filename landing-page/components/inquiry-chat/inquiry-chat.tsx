"use client";

import { useEffect } from "react";
import { useChatEngine } from "./hooks/use-chat-engine";
import { ChatContainer } from "./components/chat-container";
import { MessageList } from "./components/message-list";
import { ChatInputBar } from "./components/chat-input-bar";
import { ProgressBar } from "./components/progress-bar";
import { SuccessScreen } from "./components/success-screen";
import { GlassButton } from "@/components/ui/glass-button";
import type { InquiryChatProps } from "./types";

export default function InquiryChat({ mode = "inline", onClose }: InquiryChatProps) {
  const engine = useChatEngine(mode, onClose);
  const {
    state,
    currentQuestionIndex,
    totalQuestions,
    chatContainerRef,
    start,
    send,
    goBack,
    submit,
    retry,
  } = engine;

  const { messages, phase, formData, errors, isSubmitting } = state;
  const isSuccess = phase.type === "success";

  // Auto-start chat on mount — no "Start" button needed
  useEffect(() => {
    const timer = setTimeout(() => {
      start();
    }, 200);
    return () => clearTimeout(timer);
  }, [start]);

  // Determine if input bar should show
  const showInputBar = phase.type === "waiting";
  const currentQuestion =
    phase.type === "waiting" || phase.type === "typing"
      ? engine.currentQuestion
      : null;

  if (isSuccess) {
    return (
      <ChatContainer>
        <MessageList messages={messages} phase={phase} />
        <SuccessScreen mode={mode} onClose={onClose} />
      </ChatContainer>
    );
  }

  return (
    <ChatContainer ref={chatContainerRef}>
      {/* Progress bar */}
      <ProgressBar current={currentQuestionIndex + 1} total={totalQuestions} />

      {/* Message list */}
      <MessageList messages={messages} phase={phase} />

      {/* Typing indicator placeholder when WI is typing */}
      {phase.type === "typing" && (
        <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4">
          <div className="text-sm text-[rgba(17,17,17,0.4)] italic">Widarto Impact is typing...</div>
        </div>
      )}

      {/* Input bar */}
      {showInputBar && (
        <ChatInputBar
          question={currentQuestion}
          formData={formData}
          errors={errors}
          isSubmitting={isSubmitting}
          onSend={send}
          onSubmit={submit}
          onBack={goBack}
        />
      )}

      {/* Error state */}
      {phase.type === "error" && (
        <div className="shrink-0 border-t border-[rgba(17,17,17,0.08)] bg-white/80 backdrop-blur-xl px-4 sm:px-6 py-4">
          <div className="text-sm text-red-600 mb-3">{phase.message}</div>
          <div className="flex gap-3">
            <GlassButton type="button" variant="ghost" size="sm" onClick={goBack}>
              ← Back
            </GlassButton>
            <GlassButton type="button" variant="primary" size="sm" onClick={retry}>
              Try Again
            </GlassButton>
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
