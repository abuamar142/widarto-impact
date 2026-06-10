"use client";

import { memo, useMemo } from "react";
import { WIMessage } from "./wi-message";
import { UserAnswer } from "./user-answer";
import { TypingIndicator } from "./typing-indicator";
import { CompletedTextCard } from "./completed-text-card";
import { CompletedOptionCard } from "./completed-option-card";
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

  // Detect first user/completed-form message in each consecutive group
  const userFirstInGroup = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i];
      if (msg.role === "user" || msg.role === "completed-text" || msg.role === "completed-option") {
        const prev = messages[i - 1];
        if (!prev || (prev.role !== "user" && prev.role !== "completed-text" && prev.role !== "completed-option")) {
          set.add(msg.id);
        }
      }
    }
    return set;
  }, [messages]);

  return (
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

        if (msg.role === "user") {
          const showAvatar = userFirstInGroup.has(msg.id);
          return <UserAnswer key={msg.id} text={msg.text} name={userName} showAvatar={showAvatar} />;
        }

        if (msg.role === "completed-text") {
          const showAvatar = userFirstInGroup.has(msg.id);
          return (
            <CompletedTextCard
              key={msg.id}
              fields={msg.fields}
              userName={userName}
              showAvatar={showAvatar}
            />
          );
        }

        if (msg.role === "completed-option") {
          const showAvatar = userFirstInGroup.has(msg.id);
          return (
            <CompletedOptionCard
              key={msg.id}
              label={msg.label}
              options={msg.options}
              selected={msg.selected}
              multi={msg.multi}
              userName={userName}
              showAvatar={showAvatar}
            />
          );
        }

        return null;
      })}

      {isTyping && <TypingIndicator />}
    </div>
  );
});
