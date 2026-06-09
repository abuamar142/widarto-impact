"use client";

import { useState } from "react";
import {
  GlassSheet,
  GlassSheetContent,
  GlassSheetHeader,
  GlassSheetTitle,
} from "@/components/glass-sheet";
import { XIcon } from "@/config/icons";
import InquiryChat from "./inquiry-chat";

interface InquiryChatModalProps {
  open: boolean;
  onClose: () => void;
}

export default function InquiryChatModal({ open, onClose }: InquiryChatModalProps) {
  return (
    <GlassSheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <GlassSheetContent
        side="right"
        className="w-full sm:max-w-[560px] lg:min-w-[520px] p-0 overflow-hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <GlassSheetHeader className="px-6 pt-6 pb-2 flex flex-row justify-between items-center"
        >
          <GlassSheetTitle className="text-base font-normal text-white/70"
          >
            Start a Project
          </GlassSheetTitle>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            aria-label="Close"
          >
            <XIcon />
          </button>
        </GlassSheetHeader>
        <div className="flex-1 min-h-0 overflow-hidden"
        >
          <InquiryChat mode="modal" onClose={onClose} />
        </div>
      </GlassSheetContent>
    </GlassSheet>
  );
}
