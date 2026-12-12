'use client';

import { FaWhatsapp } from 'react-icons/fa';

export function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href="https://wa.me/905546621245?text=Merhaba%2C%20fizyoterapistenesarica.com%20%C3%BCzerinden%20yaz%C4%B1yorum.%20Bilgi%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#128C4A] text-white border-2 border-white hover:bg-[#0E7440] transition-colors"
      >
        <FaWhatsapp className="w-7 h-7" />
      </a>
    </div>
  );
}
