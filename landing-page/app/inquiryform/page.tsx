import InquiryChat from "@/components/inquiry-chat";
import Image from "next/image";

export default function InquiryFormPage() {
  return (
    <div className="flex flex-col -mx-4.5 -my-5.25">
      {/* Chat Section — mengisi hampir seluruh viewport */}
      <div className="flex items-start lg:items-center justify-center px-6 py-4 lg:py-6 min-h-[calc(100dvh-60px)]">
        <div className="w-full max-w-6xl flex flex-col lg:flex-row items-start gap-8 lg:gap-12 h-full">
          {/* Kolom Kiri: Foto User */}
          <div className="w-full lg:w-[36%] flex-shrink-0">
            <div className="relative w-full max-w-xs mx-auto lg:mx-0 aspect-[3/4] lg:aspect-auto lg:h-[calc(100dvh-100px)] rounded-2xl overflow-hidden bg-neutral-800">
              <Image
                src="/images/inquiry-user.jpg"
                alt="User"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 36vw"
                priority
              />
            </div>
          </div>

          {/* Kolom Kanan: Chat Form */}
          <div className="w-full lg:w-[64%] flex flex-col">
            <div className="h-[calc(100dvh-100px)] bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
              <InquiryChat mode="inline" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
