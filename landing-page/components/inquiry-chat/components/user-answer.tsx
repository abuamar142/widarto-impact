"use client";

import { memo } from "react";

interface UserAnswerProps {
  text: string;
  name?: string;
}

export const UserAnswer = memo(function UserAnswer({ text, name }: UserAnswerProps) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase();
  const showAvatar = Boolean(initial);

  return (
    <div className="flex justify-end animate-fade-in-up">
      <div className="flex flex-col items-end max-w-[85%] sm:max-w-[75%] lg:max-w-[65%]">
        <div className="text-[13px] text-[rgba(17,17,17,0.55)] mb-1">
          <strong className="text-[#111] font-semibold">You</strong>
        </div>
        <div className="flex items-end gap-3">
          <div
            className="px-[18px] py-3 rounded-2xl text-base leading-relaxed text-[#111]"
            style={{ background: "rgba(226, 220, 214, 0.82)" }}
          >
            {text}
          </div>
          {showAvatar && (
            <div className="shrink-0 pb-1">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                style={{ background: "rgba(17, 17, 17, 0.75)" }}
              >
                {initial}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
