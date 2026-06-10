"use client";

import { memo } from "react";
import { WIMessage } from "./wi-message";
import { UserAnswer } from "./user-answer";
import { TypingIndicator } from "./typing-indicator";
import type { ChatMessage, ChatPhase } from "../types";

interface MessageListProps {
  messages: ChatMessage[];
  phase: ChatPhase;
}

export const MessageList = memo(function MessageList({ messages, phase }: MessageListProps) {
  const isTyping = phase.type === "typing-prompts";

  return (
    <div className="flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 py-4">
      <div className="flex flex-col gap-3">
        {messages.map((msg) => {
          if (msg.role === "wi") {
            return <WIMessage key={msg.id} text={msg.text} emoji={msg.emoji} animate={false} />;
          }
          return <UserAnswer key={msg.id} text={msg.text} />;
        })}

        {isTyping && <TypingIndicator />}
      </div>
    </div>
  );
});
