import branches from '@/data/branches';

const message = 'Merhaba, fizyoterapistenesarica.com üzerinden yazıyorum. Bilgi almak istiyorum.';
const href = `https://wa.me/${branches[0].whatsapp}?text=${encodeURIComponent(message)}`;

export default function WhatsAppLink({ placement, children, ...props }) {
  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-placement={placement}
    >
      {children}
    </a>
  );
}
