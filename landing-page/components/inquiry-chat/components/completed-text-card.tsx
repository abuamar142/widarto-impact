"use client";

import { memo } from "react";

interface CompletedTextCardProps {
  fields: { key: string; label: string; value: string }[];
  userName?: string;
  showAvatar?: boolean;
}

export const CompletedTextCard = memo(function CompletedTextCard({
  fields,
  userName,
  showAvatar,
}: CompletedTextCardProps) {
  const initial = userName?.trim()?.charAt(0)?.toUpperCase();

  return (
    <div className="flex justify-end animate-fade-in-up">
      <div className="flex flex-col items-end w-full">
        <div className="text-[13px] text-[rgba(17,17,17,0.55)] mb-1">
          <strong className="text-[#111] font-semibold">You</strong>
        </div>
        <div
          className="w-full rounded-2xl overflow-hidden"
          style={{ background: "rgba(226, 220, 214, 0.82)" }}
        >
          {fields.map((field, idx) => (
            <div
              key={field.key}
              className={`px-5 sm:px-7 py-4 sm:py-5 ${
                idx > 0 ? "border-t border-[rgba(17,17,17,0.08)]" : ""
              }`}
            >
              <div className="text-[13px] text-[rgba(17,17,17,0.55)] mb-1">
                {field.label}
              </div>
              <div className="text-base text-[#111] leading-relaxed">
                {field.value}
              </div>
            </div>
          ))}
        </div>
        {showAvatar && initial && (
          <div className="mt-1.5">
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
  );
});
