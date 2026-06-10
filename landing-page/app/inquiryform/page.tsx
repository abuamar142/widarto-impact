import InquiryChat from "@/components/inquiry-chat";

export default function InquiryFormPage() {
  return (
    <div className="flex flex-col h-dvh bg-[#101010]">
      {/* Chat Section — fills viewport */}
      <div className="flex items-center justify-center px-4 sm:px-6 py-4 sm:py-5 flex-1 min-h-0">
        <div className="w-full max-w-2xl lg:max-w-3xl h-full rounded-2xl sm:rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col" style={{ background: "rgba(255, 255, 255, 0.96)" }}>
          <InquiryChat mode="inline" />
        </div>
      </div>
    </div>
  );
}
