"use client";

import { GlassSheet, GlassSheetContent } from "@/components/glass-sheet";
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
        className="w-full sm:max-w-[560px] lg:min-w-[520px] p-0 overflow-hidden !shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
        style={{
          background: "linear-gradient(135deg, #eef2df 0%, #f3ded7 55%, #e6efe2 100%)",
        }}
      >
        {/* Floating close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full text-[rgba(17,17,17,0.5)] hover:text-[#111] hover:bg-[rgba(17,17,17,0.08)] transition-all cursor-pointer"
          aria-label="Close"
        >
          <XIcon />
        </button>
        <div className="flex-1 min-h-0 overflow-hidden pt-12">
          <InquiryChat mode="modal" onClose={onClose} />
        </div>
      </GlassSheetContent>
    </GlassSheet>
  );
}
