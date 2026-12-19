import { MessageCircle } from 'lucide-react';
import { clinic } from '@/data/clinic';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-success-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-success-700 active:scale-95 sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-success-500 opacity-20" />
      <MessageCircle className="relative h-6 w-6" />
    </a>
  );
}
