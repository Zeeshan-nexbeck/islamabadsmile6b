import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Plus } from 'lucide-react';
import { clinic } from '@/data/clinic';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || open ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white/85 backdrop-blur'
        }`}
      >
        <div className="container-app">
          <div className="flex h-16 items-center justify-between sm:h-20">
            <Link to="/" className="flex items-center gap-2.5" aria-label={clinic.name}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm transition-transform duration-300 hover:rotate-6 sm:h-10 sm:w-10">
                <Plus className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-heading text-base font-bold text-neutral-900 sm:text-lg">Islamabad Smile</span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-primary-600 sm:text-[11px]">
                  Dental Clinic
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                      isActive ? 'bg-primary-50 text-primary-700' : 'text-neutral-600 hover:text-primary-700'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden md:block">
              <Link to="/contact" className="btn-primary !px-5 !py-2.5">
                <Phone className="h-4 w-4" />
                Book Appointment
              </Link>
            </div>

            <div className="flex items-center gap-1.5 md:hidden">
              <a
                href={`tel:${clinic.phone.replace(/\s/g, '')}`}
                aria-label="Call clinic"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-700 transition-transform duration-150 active:scale-90"
              >
                <Phone className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100 active:scale-90"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-neutral-100 bg-white transition-[max-height,opacity] duration-300 ease-out md:hidden ${
            open ? 'max-h-96 opacity-100 shadow-xl' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <nav className="container-app flex flex-col gap-1 py-4">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold transition-all duration-300 active:scale-[0.98] ${
                    open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                  } ${isActive ? 'bg-primary-50 text-primary-700' : 'text-neutral-800 hover:bg-neutral-50'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 border-t border-neutral-100 pt-3">
              <p className="px-1 text-xs font-medium text-neutral-500">
                Mon–Fri 10 AM–9 PM · Sat 11 AM–8 PM
              </p>
              <Link to="/contact" className="btn-primary mt-2.5 w-full">
                <Phone className="h-4 w-4" />
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>

        {/* Scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-primary-100/60"
        >
          <div
            className="h-full origin-left bg-primary-600 transition-transform duration-75 ease-out will-change-transform"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Backdrop for mobile drawer */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
    </>
  );
}
