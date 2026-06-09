import InquiryChat from "@/components/inquiry-chat";
import Image from "next/image";

export default function InquiryFormPage() {
  return (
    <div className="flex-1 flex items-start lg:items-center justify-center -mx-4.5 -my-5.25 px-6 py-10 lg:py-16">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
        {/* Kolom Kiri: Foto User */}
        <div className="w-full lg:w-[36%] flex-shrink-0">
          <div className="relative w-full max-w-xs mx-auto lg:mx-0 aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800">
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
          <h1 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-3 lg:mb-5">
            Start a Project
          </h1>
          <div className="h-[60vh] sm:h-[65vh] lg:h-[70vh] bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
            <InquiryChat mode="inline" />
          </div>
        </div>
      </div>
    </div>
  );
}
