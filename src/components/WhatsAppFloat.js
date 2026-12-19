import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/siteData';

export default function WhatsAppFloat() {
  const url = getWhatsAppLink(
    `Namaste ${BRAND.name}, mujhe decoration booking ke baare me baat karni hai.`
  );
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-xl hover:scale-105 transition-transform"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
