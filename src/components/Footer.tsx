import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Plus, Info } from 'lucide-react';
import { clinic, services } from '@/data/clinic';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="container-app py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
          <div>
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
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              Modern, gentle dental care in the heart of Islamabad. From routine checkups to complete smile
              makeovers, we treat every patient like family.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-white">Quick Links</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {[['/', 'Home'], ['/about', 'About Us'], ['/services', 'Services'], ['/contact', 'Contact & Appointments']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1.5 transition-all duration-200 hover:translate-x-1 hover:text-primary-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-white">Treatments</h3>
            <ul className="mt-4 space-y-1 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to="/services" className="inline-block py-1.5 transition-all duration-200 hover:translate-x-1 hover:text-primary-300">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>{clinic.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>{clinic.phone}</span>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>{clinic.email}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" />
                <span>Mon–Fri 10 AM–9 PM · Sat 11 AM–8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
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
