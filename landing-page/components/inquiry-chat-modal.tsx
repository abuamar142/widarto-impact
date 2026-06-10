"use client";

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
        overlayClassName="bg-[rgba(17,17,17,0.15)] backdrop-blur-sm"
        className="w-full sm:max-w-[560px] lg:min-w-[520px] p-0 overflow-hidden !bg-[rgba(255,255,255,0.96)] !shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
      >
        <GlassSheetHeader className="px-6 pt-6 pb-2 flex flex-row justify-between items-center border-b border-[rgba(17,17,17,0.06)]">
          <GlassSheetTitle className="text-base font-normal text-[rgba(17,17,17,0.7)]">
            Start a Project
          </GlassSheetTitle>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[rgba(17,17,17,0.5)] hover:text-[#111] hover:bg-[rgba(17,17,17,0.06)] transition-all cursor-pointer"
            aria-label="Close"
          >
            <XIcon />
          </button>
        </GlassSheetHeader>
        <div className="flex-1 min-h-0 overflow-hidden">
          <InquiryChat mode="modal" onClose={onClose} />
        </div>
      </GlassSheetContent>
    </GlassSheet>
  );
}
