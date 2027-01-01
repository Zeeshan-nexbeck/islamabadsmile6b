import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Plus, Info } from 'lucide-react';
import { clinic, services } from '@/data/clinic';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="container-app footer-safe-bottom py-12 sm:py-14 md:pb-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white">
                <Plus className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-lg font-bold text-white">Islamabad Smile</span>
                <span className="block text-[11px] font-medium uppercase tracking-widest text-primary-300">
                  Dental Clinic
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Modern, gentle dental care in the heart of Islamabad. From routine checkups to complete smile
              makeovers, we treat every patient like family.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:contents">
            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white sm:text-sm">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-0.5 text-sm sm:mt-4 sm:space-y-1">
                {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/contact', 'Appointments']].map(
                  ([to, label]) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="inline-block py-1.5 transition-all duration-200 hover:translate-x-1 hover:text-primary-300"
                      >
                        {label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white sm:text-sm">
                Treatments
              </h3>
              <ul className="mt-3 space-y-0.5 text-sm sm:mt-4 sm:space-y-1">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services#${s.id}`}
                      className="inline-block py-1.5 transition-all duration-200 hover:translate-x-1 hover:text-primary-300"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-white sm:text-sm">Contact</h3>
            <ul className="mt-3 space-y-2.5 text-sm sm:mt-4 sm:space-y-3">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>{clinic.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="hover:text-primary-300">
                  {clinic.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <a href={`mailto:${clinic.email}`} className="hover:text-primary-300">
                  {clinic.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>Mon–Fri 10 AM–9 PM · Sat 11 AM–8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
          <p className="flex items-start gap-1.5 md:items-center">
            <Info className="h-3.5 w-3.5 shrink-0 text-warning-500" />
            <span>
              This website uses placeholder data for demonstration purposes. Sample website by{' '}
              <span className="font-semibold text-neutral-300">Nexbeck</span>.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
