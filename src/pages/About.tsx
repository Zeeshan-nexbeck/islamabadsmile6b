import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Microscope, Leaf, GraduationCap, Award, X, Maximize2 } from 'lucide-react';
import { PageHero, SectionHeading } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { CountUp } from '@/components/CountUp';
import { team, gallery } from '@/data/clinic';

const values = [
  {
    icon: HeartHandshake,
    title: 'Patient-first care',
    text: 'We recommend only what we would choose for our own families. Honest advice, transparent pricing, no upselling — ever.',
  },
  {
    icon: Microscope,
    title: 'Clinical excellence',
    text: 'Our dentists hold postgraduate qualifications and complete continuing education every year to stay current.',
  },
  {
    icon: Leaf,
    title: 'Comfort & calm',
    text: 'Warm lighting, gentle techniques, and a team that explains each step. Nervous patients are our speciality.',
  },
  {
    icon: GraduationCap,
    title: 'Education & prevention',
    text: 'We teach you how to keep your teeth for life, because the best dentistry is the kind you never need.',
  },
];

export default function About() {
  const [selectedDoctor, setSelectedDoctor] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<(typeof gallery)[number] | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem]);

  const activeDoc = team[selectedDoctor];

  return (
    <>
      <PageHero
        title="About Our Clinic"
        subtitle="A modern dental practice in the heart of Islamabad, built on one belief: great dentistry should feel human."
        image="https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      />

      {/* Story */}
      <section className="bg-white py-14 sm:py-24">
        <div className="container-app grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
          <Reveal style="left" className="grid grid-cols-2 gap-3 sm:gap-4">
            <img
              src="https://images.pexels.com/photos/6812461/pexels-photo-6812461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Treatment room at Islamabad Smile Dental Clinic"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
            />
            <img
              src="https://images.pexels.com/photos/6627353/pexels-photo-6627353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Dentist examining a patient under dental light"
              loading="lazy"
              className="mt-6 aspect-[3/4] w-full rounded-2xl object-cover shadow-md sm:mt-8"
            />
          </Reveal>
          <div>
            <Reveal style="right">
              <SectionHeading align="left" label="Our Story" title="Serving Islamabad's smiles since 2011" />
            </Reveal>
            <Reveal style="right" delay={100}>
              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-neutral-600 sm:mt-6 sm:space-y-4 sm:text-base">
                <p>
                  Islamabad Smile Dental Clinic began as a two-chair practice in F-7 Markaz with a simple mission:
                  bring international-standard dentistry to Islamabad at honest, local prices.
                </p>
                <p>
                  Fifteen years later, we have grown into a full-service clinic with a specialist team, digital
                  imaging, guided implant surgery, and thousands of patients who trust us with their smiles — from
                  toddlers getting their first checkup to grandparents receiving implants.
                </p>
                <p>
                  What has not changed is how we work. Every treatment plan starts with listening, every price is
                  quoted upfront, and every patient leaves knowing exactly how to care for their teeth.
                </p>
              </div>
            </Reveal>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
              {[
                { end: 15, suffix: '+', label: 'Years serving Islamabad', tone: 'primary' },
                { end: 8, suffix: '', label: 'Specialists & dentists', tone: 'accent' },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 100} style="scale">
                  <div
                    className={`rounded-2xl p-4 sm:p-5 ${
                      s.tone === 'primary' ? 'bg-primary-50' : 'bg-accent-50'
                    }`}
                  >
                    <p
                      className={`font-heading text-2xl font-bold ${
                        s.tone === 'primary' ? 'text-primary-700' : 'text-accent-700'
                      }`}
                    >
                      <CountUp end={s.end} suffix={s.suffix} duration={1400} />
                    </p>
                    <p className={`mt-0.5 text-xs sm:text-sm ${s.tone === 'primary' ? 'text-primary-800' : 'text-accent-800'}`}>
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values: compact 2x2 grid on mobile */}
      <section className="bg-neutral-50 py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Our Values"
              title="What we stand for"
              description="Four principles guide every appointment, every treatment plan, and every interaction at our clinic."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="group h-full rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 sm:p-6 sm:hover:-translate-y-1.5 sm:hover:shadow-lg">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white transition-transform duration-300 sm:h-12 sm:w-12 sm:group-hover:rotate-6 sm:group-hover:scale-110">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-sm font-bold leading-snug sm:mt-4 sm:text-lg">{v.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:mt-2 sm:text-sm">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team: interactive 2x2 selector + detail panel on mobile, 4-column grid on desktop */}
      <section className="bg-white py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Meet the Team"
              title="Specialists who genuinely care"
              description="Every dentist on our team is registered with the Pakistan Medical & Dental Council and brings postgraduate training to the chair."
            />
          </Reveal>

          {/* Mobile: interactive 2x2 selector grid + expandable bio card */}
          <div className="mt-8 md:hidden">
            <div className="grid grid-cols-2 gap-3">
              {team.map((m, i) => {
                const isSelected = selectedDoctor === i;
                return (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => setSelectedDoctor(i)}
                    className={`overflow-hidden rounded-2xl bg-white text-left transition-all duration-200 active:scale-[0.98] ${
                      isSelected
                        ? 'ring-2 ring-primary-600 shadow-md'
                        : 'ring-1 ring-neutral-200 shadow-sm'
                    }`}
                  >
                    <div className="relative aspect-[4/4] overflow-hidden">
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                      {isSelected && (
                        <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-primary-500 ring-2 ring-white" />
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-bold leading-snug text-neutral-900">{m.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-primary-600">{m.role}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={activeDoc.name}
              className="animate-fade-up mt-4 rounded-2xl border border-primary-100 bg-primary-50/50 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">Selected Specialist</p>
              <h3 className="mt-1 text-lg font-bold text-neutral-900">{activeDoc.name}</h3>
              <p className="text-sm font-semibold text-primary-600">{activeDoc.role}</p>
              <p className="mt-1 text-xs font-medium text-neutral-500">{activeDoc.credentials}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">{activeDoc.bio}</p>
            </div>
          </div>

          {/* Desktop & tablet: 4-column card layout */}
          <div className="mt-12 hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold">{m.name}</h3>
                    <p className="text-sm font-semibold text-primary-600">{m.role}</p>
                    <p className="mt-1 text-xs text-neutral-500">{m.credentials}</p>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery: bento mosaic on mobile with always-visible captions & tap lightbox */}
      <section className="bg-neutral-50 py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Inside the Clinic"
              title="A calm, modern space designed around you"
              description="Take a look around before your visit — tap any photo to view it full screen."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 lg:grid-cols-3">
            {gallery.map((g, i) => {
              const isWideOnMobile = i === 0 || i === 3;
              return (
                <Reveal
                  key={g.caption}
                  delay={(i % 3) * 80}
                  className={isWideOnMobile ? 'col-span-2 lg:col-span-1' : 'col-span-1'}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(g)}
                    className="group relative block w-full overflow-hidden rounded-2xl text-left shadow-sm transition-transform duration-200 active:scale-[0.98]"
                  >
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-500 sm:group-hover:scale-105 ${
                        isWideOnMobile ? 'aspect-[16/9] lg:aspect-[4/3]' : 'aspect-[4/3]'
                      }`}
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950/50 text-white opacity-90 backdrop-blur-sm sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/35 to-transparent p-3 pt-8 text-xs font-semibold text-white opacity-100 transition-all duration-300 sm:translate-y-2 sm:p-4 sm:text-sm sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                      {g.caption}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
          <Reveal style="scale">
            <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-primary-700 p-6 text-center sm:mt-12 sm:gap-5 sm:p-10">
              <Award className="h-8 w-8 text-primary-200" />
              <p className="max-w-lg text-base font-semibold text-white sm:text-lg">
                Registered with the Pakistan Medical & Dental Council (PMDC) and following international
                sterilisation standards.
              </p>
              <Link
                to="/contact"
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-all duration-200 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5 sm:hover:bg-primary-50"
              >
                Visit Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close photo preview"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.caption}
              className="max-h-[75svh] w-full rounded-2xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm font-semibold text-white">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
