import InquiryChat from "@/components/inquiry-chat";

export default function InquiryFormPage() {
  return (
    <div className="flex flex-col -mx-4.5 -my-5.25">
      {/* Chat Section — centered, single column */}
      <div className="flex-1 flex items-center justify-center px-6 py-6 lg:py-8 min-h-[calc(100dvh-80px)]">
        <div className="w-full max-w-[680px] h-[calc(100dvh-120px)] bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <InquiryChat mode="inline" />
        </div>
      </div>
    </div>
  );
}
