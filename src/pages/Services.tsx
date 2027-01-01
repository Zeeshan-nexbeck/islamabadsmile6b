import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, CalendarCheck, Phone, BadgeCheck } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { services, clinic } from '@/data/clinic';

const steps = [
  { step: '01', title: 'Book a visit', text: 'Call, message on WhatsApp, or use the booking form online.' },
  { step: '02', title: 'Full examination', text: 'Digital X-rays and a complete oral assessment with clear explanations.' },
  { step: '03', title: 'Your plan & quote', text: 'A written treatment plan with options and fixed prices — no surprises.' },
  { step: '04', title: 'Treatment & aftercare', text: 'Gentle treatment followed by follow-up calls and home-care guidance.' },
];

const shortLabels: Record<string, string> = {
  general: 'Checkups',
  cosmetic: 'Cosmetic',
  orthodontics: 'Aligners',
  implants: 'Implants',
  kids: 'Pediatric',
  emergency: 'Emergency',
};

export default function Services() {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(services[0].id);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveId(id);
      }, 80);
    }
  }, [hash]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    services.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Complete dental care under one roof — preventive, restorative, cosmetic, and emergency treatments delivered by specialists."
        image="https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      />

      {/* Sticky jump-to-treatment bar */}
      <nav
        aria-label="Jump to treatment"
        className="sticky top-16 z-30 border-b border-neutral-100 bg-white/95 backdrop-blur-md sm:top-20"
      >
        <div className="container-app">
          <div className="no-scrollbar flex gap-2 overflow-x-auto py-3">
            {services.map((s) => {
              const isActive = activeId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(s.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-sm'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-primary-50 hover:text-primary-700'
                  }`}
                >
                  {shortLabels[s.id] ?? s.title}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <section className="bg-white py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Treatments"
              title="Care for every smile in your family"
              description="All prices are indicative estimates shared for transparency; your dentist confirms an exact quote after examination."
            />
          </Reveal>

          <div className="mt-10 space-y-14 sm:mt-16 sm:space-y-20">
            {services.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className={`scroll-mt-32 grid items-center gap-8 sm:scroll-mt-36 sm:gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <Reveal style={i % 2 === 1 ? 'right' : 'left'} className="relative hidden lg:block">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-sm font-bold text-primary-700 shadow-sm backdrop-blur">
                    {s.price}
                  </span>
                </Reveal>
                <Reveal style={i % 2 === 1 ? 'left' : 'right'} delay={80}>
                  <span className="section-label">0{i + 1}</span>
                  <h2 className="mt-2 text-2xl font-bold sm:mt-3 sm:text-3xl">{s.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-primary-600">{s.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">{s.description}</p>
                  <div className="relative mt-5 lg:hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-2xl object-cover shadow-md"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary-700 shadow-sm backdrop-blur">
                      {s.price}
                    </span>
                  </div>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-neutral-800">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                          <Check className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
                    <Link to="/contact" className="btn-primary w-full !px-5 !py-3 sm:w-auto sm:!py-2.5">
                      <CalendarCheck className="h-4 w-4" />
                      Book This Treatment
                    </Link>
                    <a
                      href={`tel:${clinic.phone.replace(/\s/g, '')}`}
                      className="btn-secondary w-full !px-5 !py-3 sm:w-auto sm:!py-2.5"
                    >
                      <Phone className="h-4 w-4" />
                      Ask a Question
                    </a>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process: compact 2x2 step grid on mobile */}
      <section className="bg-neutral-50 py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="How It Works"
              title="Your journey with us"
              description="Four simple steps from first call to a healthy, confident smile."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
            {steps.map((p, i) => (
              <Reveal key={p.step} delay={i * 80}>
                <div className="group h-full rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 sm:p-7 sm:hover:-translate-y-1.5 sm:hover:shadow-lg">
                  <span className="font-heading text-2xl font-bold text-primary-200 transition-colors duration-300 sm:text-4xl sm:text-primary-100 sm:group-hover:text-primary-300">
                    {p.step}
                  </span>
                  <h3 className="mt-2 text-sm font-bold leading-snug sm:mt-3 sm:text-lg">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:mt-2 sm:text-sm">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal style="scale">
            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-primary-700 p-7 text-center sm:mt-14 sm:gap-5 sm:rounded-3xl sm:p-10">
              <BadgeCheck className="h-8 w-8 text-primary-200 sm:h-9 sm:w-9" />
              <h2 className="text-xl font-bold text-white sm:text-3xl">Not sure which treatment you need?</h2>
              <p className="max-w-xl text-sm text-primary-100 sm:text-base">
                Book a free consultation and our dentists will examine your teeth, explain the options, and help you
                decide — with zero pressure.
              </p>
              <Link
                to="/contact"
                className="w-full rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow-sm transition-all duration-200 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5 sm:hover:bg-primary-50"
              >
                Free Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
