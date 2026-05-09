import { MessageCircle } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/constants";

export default function WhatsappFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Book a consultation on WhatsApp"
      className="whatsapp-pulse fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.34)] transition hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(37,211,102,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7 sm:size-16"
    >
      <MessageCircle className="size-6 sm:size-7" />
      <span className="sr-only">WhatsApp consultation booking</span>
    </a>
  );
}
