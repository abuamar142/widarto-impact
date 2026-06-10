"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import type { Option } from "../types";

interface CompletedOptionCardProps {
  label: string;
  options: Option[];
  selected: string[];
  multi: boolean;
  userName?: string;
  showAvatar?: boolean;
}

export const CompletedOptionCard = memo(function CompletedOptionCard({
  label,
  options,
  selected,
  multi,
  userName,
  showAvatar,
}: CompletedOptionCardProps) {
  const initial = userName?.trim()?.charAt(0)?.toUpperCase();
  const selectedSet = new Set(selected);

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
          <div className="px-5 sm:px-7 py-5 text-[17px] leading-snug font-medium text-[#111]">
            {label}
          </div>

          <div className="flex flex-col">
            {options.map((opt) => {
              const isSelected = selectedSet.has(opt.title);
              return (
                <div
                  key={opt.title}
                  className={cn(
                    "w-full text-left px-5 sm:px-7 py-4 border-t transition-all relative",
                    "text-base leading-snug",
                    isSelected
                      ? "text-[#111] font-semibold bg-[rgba(255,255,255,0.28)]"
                      : "text-[rgba(17,17,17,0.62)] bg-[rgba(255,255,255,0.16)]"
                  )}
                  style={{ borderColor: "rgba(17, 17, 17, 0.08)" }}
                >
                  <span className="block pr-12">{opt.title}</span>
                  {opt.desc && (
                    <span className="block text-[13px] text-[rgba(17,17,17,0.55)] mt-1 leading-snug font-normal">
                      {opt.desc}
                    </span>
                  )}
                  {/* Checkmark box */}
                  <div
                    className={cn(
                      "absolute right-5 sm:right-7 top-1/2 -translate-y-1/2 w-[18px] h-[18px] rounded border flex items-center justify-center text-[13px] font-bold transition-all",
                      isSelected
                        ? "border-[#111] text-[#111]"
                        : "border-[rgba(17,17,17,0.25)]"
                    )}
                  >
                    {isSelected && "✓"}
                  </div>
                </div>
              );
            })}
          </div>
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
