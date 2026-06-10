"use client";

import { memo } from "react";

interface UserAnswerProps {
  text: string;
}

export const UserAnswer = memo(function UserAnswer({ text }: UserAnswerProps) {
  return (
    <div className="flex justify-end animate-fade-in-up">
      <div className="flex flex-col items-end max-w-[85%] sm:max-w-[75%] lg:max-w-[65%]">
        <div className="text-[13px] text-[rgba(17,17,17,0.55)] mb-1">
          <strong className="text-[#111] font-semibold">You</strong>
        </div>
        <div
          className="px-[18px] py-3 rounded-2xl text-base leading-relaxed text-[#111]"
          style={{ background: "rgba(226, 220, 214, 0.82)" }}
        >
          {text}
        </div>
      </div>
    </div>
  );
});
