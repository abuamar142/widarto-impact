import InquiryChat from "@/components/inquiry-chat";

export default function InquiryFormPage() {
  return (
    <div className="flex flex-col -mx-4.5 -mt-5.25 h-[calc(100dvh-60px)]">
      {/* Chat Section — fills viewport minus navbar */}
      <div className="flex items-center justify-center px-6 py-5 h-full">
        <div className="w-full max-w-170 h-full bg-linear-to-br from-neutral-900 to-neutral-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl flex flex-col">
          <InquiryChat mode="inline" />
        </div>
      </div>
    </div>
  );
}
