import { MessageCircle } from "lucide-react";
import { waLink, defaultWaMessage } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink(defaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="btn-focus group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] py-3 pl-3 pr-3 text-white shadow-xl shadow-black/20 transition-all duration-300 hover:pr-5 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-6 w-6 shrink-0" fill="white" strokeWidth={0} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[10rem]">
        Chat on WhatsApp
      </span>
      <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-white/90" />
      </span>
    </a>
  );
}
