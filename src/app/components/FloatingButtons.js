import { FaWhatsapp } from 'react-icons/fa';
import WhatsAppLink from './WhatsAppLink';

export function FloatingButtons() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <WhatsAppLink
        placement="floating"
        aria-label="WhatsApp ile iletişime geç"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#128C4A] text-white border-2 border-white hover:bg-[#0E7440] transition-colors"
      >
        <FaWhatsapp className="w-7 h-7" />
      </WhatsAppLink>
    </div>
  );
}
