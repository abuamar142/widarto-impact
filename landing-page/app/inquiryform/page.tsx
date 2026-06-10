import InquiryChat from "@/components/inquiry-chat";

export default function InquiryFormPage() {
  return (
    <div
      className="flex flex-col min-h-dvh"
      style={{
        background: "linear-gradient(135deg, #eef2df 0%, #f3ded7 55%, #e6efe2 100%)",
      }}
    >
      {/* Chat Section — fills viewport */}
      <div className="flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 flex-1 min-h-0">
        <div
          className="w-full max-w-4xl h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl flex flex-col"
          style={{
            background: "rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(17, 17, 17, 0.06)",
          }}
        >
          <InquiryChat mode="inline" />
        </div>
      </div>
    </div>
  );
}
