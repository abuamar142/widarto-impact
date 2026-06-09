import InquiryChat from "@/components/inquiry-chat";

export default function InquiryFormPage() {
  return (
    <div className="flex flex-col -mx-4.5 -my-5.25">
      {/* Chat Section — centered vertically & horizontally */}
      <div className="flex items-center justify-center px-6 py-4 h-[calc(100dvh-60px)]">
        <div className="w-full max-w-170 h-[calc(100dvh-180px)] bg-linear-to-br from-neutral-900 to-neutral-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <InquiryChat mode="inline" />
        </div>
      </div>
    </div>
  );
}
