"use client";

import { memo } from "react";
import Image from "next/image";

interface WIMessageProps {
  text: string;
  emoji?: boolean;
  animate?: boolean;
  showHeader?: boolean;
}

export const WIMessage = memo(function WIMessage({ text, emoji, animate = true, showHeader = true }: WIMessageProps) {
  return (
    <div className={`flex justify-start gap-3 ${animate ? "animate-fade-in-up" : ""}`}>
      {/* Avatar — only on first message in a group */}
      {showHeader ? (
        <div className="shrink-0 pt-5">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-[rgba(17,17,17,0.08)]">
            <Image
              src="/images/eko-widarto.jpg"
              alt="Eko"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      ) : (
        <div className="shrink-0 w-9" />
      )}

      <div className="flex flex-col items-start max-w-[85%] sm:max-w-[75%] lg:max-w-[65%]">
        {showHeader && (
          <div className="text-[13px] text-[rgba(17,17,17,0.55)] mb-1">
            <strong className="text-[#111] font-semibold">Widarto Impact</strong>
          </div>
        )}
        <div
          className={`
            px-[18px] rounded-2xl leading-relaxed
            text-[#111]
            ${emoji ? "text-[28px] py-4" : "text-base py-3"}
          `}
          style={{
            background: "rgba(226, 220, 214, 0.72)",
            backdropFilter: "blur(10px)",
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
});
