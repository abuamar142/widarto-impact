"use client";

import { memo, useMemo } from "react";
import { WIMessage } from "./wi-message";
import { UserAnswer } from "./user-answer";
import { TypingIndicator } from "./typing-indicator";
import type { ChatMessage, ChatPhase } from "../types";

interface MessageListProps {
  messages: ChatMessage[];
  phase: ChatPhase;
  userName?: string;
}

export const MessageList = memo(function MessageList({ messages, phase, userName }: MessageListProps) {
  const isTyping = phase.type === "typing-prompts";

  // Detect first WI message in each consecutive group
  const wiFirstInGroup = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i];
      if (msg.role === "wi") {
        const prev = messages[i - 1];
        if (!prev || prev.role !== "wi") {
          set.add(msg.id);
        }
      }
    }
    return set;
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 py-4">
      <div className="flex flex-col gap-3">
        {messages.map((msg) => {
          if (msg.role === "wi") {
            const showHeader = wiFirstInGroup.has(msg.id);
            return (
              <WIMessage
                key={msg.id}
                text={msg.text}
                emoji={msg.emoji}
                animate={false}
                showHeader={showHeader}
              />
            );
          }
          return <UserAnswer key={msg.id} text={msg.text} name={userName} />;
        })}

        {isTyping && <TypingIndicator />}
      </div>
    </div>
  );
});
