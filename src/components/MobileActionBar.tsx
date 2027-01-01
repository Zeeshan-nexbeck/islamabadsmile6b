import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { clinic } from '@/data/clinic';

export default function MobileActionBar() {
  const { pathname } = useLocation();
  const isContact = pathname === '/contact';
  const whatsappUrl = `https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200/80 bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,23,42,0.08)] md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5 px-4 py-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-success-600 px-4 text-sm font-semibold text-white shadow-sm transition-transform duration-150 active:scale-[0.97]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          WhatsApp
        </a>
        {isContact ? (
          <a
            href="#booking-form"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-600 px-4 text-sm font-semibold text-white shadow-sm transition-transform duration-150 active:scale-[0.97]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" />
            Book Now
          </a>
        ) : (
          <Link
            to="/contact"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-600 px-4 text-sm font-semibold text-white shadow-sm transition-transform duration-150 active:scale-[0.97]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" />
            Book
          </Link>
        )}
      </div>
    </div>
  );
}
