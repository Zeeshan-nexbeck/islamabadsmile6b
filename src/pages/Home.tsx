import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Users,
  Quote,
  Phone,
} from 'lucide-react';
import { SectionHeading, Feature } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { CountUp } from '@/components/CountUp';
import { clinic, services, testimonials } from '@/data/clinic';

const heroImage =
  'https://images.pexels.com/photos/6812463/pexels-photo-6812463.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const stats = [
  { icon: Users, end: 12000, suffix: '+', decimals: 0, duration: 1800, label: 'Happy patients' },
  { icon: Stethoscope, end: 15, suffix: '+', decimals: 0, duration: 1400, label: 'Years of experience' },
  { icon: Award, end: 25, suffix: '+', decimals: 0, duration: 1400, label: 'Specialised treatments' },
  { icon: Star, end: 4.9, suffix: '/5', decimals: 1, duration: 1500, label: 'Patient rating' },
];

const features = [
  {
    icon: ShieldCheck,
    title: 'Strict Sterilisation',
    text: 'Hospital-grade sterilisation protocols and single-use disposables for every patient, every time.',
  },
  {
    icon: HeartPulse,
    title: 'Pain-Free Dentistry',
    text: 'Gentle techniques and modern anaesthesia so even anxious patients stay comfortable throughout.',
  },
  {
    icon: Sparkles,
    title: 'Modern Technology',
    text: 'Digital X-rays, intraoral cameras, and rotary endodontics for faster, more precise treatment.',
  },
  {
    icon: CalendarCheck,
    title: 'Same-Day Appointments',
    text: 'Emergencies seen the same day, and evening hours that work around your schedule.',
  },
];

function ReviewCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 sm:p-7 md:hover:-translate-y-1 md:hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <Quote className="h-6 w-6 text-primary-300 sm:h-7 sm:w-7" />
        <span className="flex gap-0.5" aria-label="5 out of 5 stars">
          {[...Array(5)].map((_, sIdx) => (
            <Star key={sIdx} className="h-3.5 w-3.5 fill-warning-500 text-warning-500" />
          ))}
        </span>
      </div>
      <blockquote className="mt-3.5 flex-1 text-sm leading-relaxed text-neutral-700 sm:mt-4">
        {t.text}
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-100 pt-4 sm:mt-6 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <img
            src={t.avatar}
            alt={t.name}
            loading="eager"
            referrerPolicy="no-referrer"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-primary-100 sm:h-12 sm:w-12"
          />
          <div>
            <p className="text-sm font-bold text-neutral-900">{t.name}</p>
            <p className="text-xs text-neutral-500">{t.area}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-semibold text-primary-700 sm:px-3 sm:text-xs">
          {t.treatment}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeReview, setActiveReview] = useState(0);

  const handleReviewScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 1;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveReview(Math.max(0, Math.min(testimonials.length - 1, index)));
  };

  const scrollToReview = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-950">
        <img
          src={heroImage}
          alt="Modern dental clinic in Islamabad"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/75 to-neutral-950/85 sm:bg-gradient-to-r sm:from-neutral-950/95 sm:via-neutral-950/75 sm:to-neutral-950/30" />
        <div className="container-app relative flex min-h-[78svh] items-center py-20 pt-24 sm:min-h-[92vh] sm:py-32">
          <div className="max-w-2xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary-200 backdrop-blur sm:px-4 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Islamabad's trusted dental clinic
            </span>
            <h1 className="animate-fade-up-delay-1 mt-5 text-[2.15rem] font-bold leading-[1.15] text-white sm:mt-6 sm:text-5xl lg:text-6xl">
              Healthy teeth. Confident smiles.
            </h1>
            <p className="animate-fade-up-delay-2 mt-4 text-base leading-relaxed text-neutral-200 sm:mt-5 sm:text-lg">
              Complete dental care for your whole family in the heart of Islamabad — from routine checkups to
              implants, aligners, and smile makeovers, all under one roof.
            </p>
            <div className="animate-fade-up-delay-2 mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link to="/contact" className="btn-primary w-full sm:w-auto">
                <CalendarCheck className="h-4 w-4" />
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5 sm:hover:bg-white/10"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="animate-fade-up-delay-2 mt-7 flex items-center gap-2.5 text-xs text-neutral-300 sm:mt-10 sm:gap-3 sm:text-sm">
              <span className="flex shrink-0">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-warning-500 text-warning-500 sm:h-4 sm:w-4" />
                ))}
              </span>
              Rated 4.9 by 800+ patients across Islamabad
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-neutral-100 bg-white">
        <div className="container-app grid grid-cols-2 gap-x-4 gap-y-6 py-9 sm:gap-y-8 sm:py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="flex flex-col items-center text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 sm:h-12 sm:w-12">
                <s.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <p className="mt-2.5 font-heading text-2xl font-bold text-neutral-900 sm:mt-3 sm:text-3xl">
                <CountUp end={s.end} suffix={s.suffix} decimals={s.decimals} duration={s.duration} />
              </p>
              <p className="mt-0.5 text-xs text-neutral-500 sm:mt-1 sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services preview: compact 2x3 visual grid on mobile, spacious 3x2 cards on desktop */}
      <section className="bg-neutral-50 py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Our Services"
              title="Everything your smile needs, in one clinic"
              description="From six-month checkups to full smile transformations, our specialists cover every branch of modern dentistry."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 80}>
                <Link
                  to={`/services#${s.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-all duration-200 active:scale-[0.98] sm:duration-300 sm:hover:-translate-y-1.5 sm:hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-110"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-primary-700 shadow-sm backdrop-blur sm:hidden">
                      {s.price}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5 sm:p-6">
                    <h3 className="text-sm font-bold leading-snug sm:text-lg">{s.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-600 sm:mt-1.5 sm:line-clamp-none sm:text-sm">
                      {s.tagline}
                    </p>
                    <span className="mt-auto hidden pt-4 text-sm font-semibold text-primary-600 sm:inline-flex sm:items-center sm:gap-1.5">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link to="/services" className="btn-secondary w-full">
              View all treatments & prices
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us: clean compact icon rows on mobile, 2x2 Feature cards on sm+ */}
      <section className="bg-white py-14 sm:py-24">
        <div className="container-app">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2">
            <Reveal style="left" className="relative">
              <img
                src="https://images.pexels.com/photos/6812558/pexels-photo-6812558.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Dentist examining a patient with modern equipment"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg sm:rounded-3xl"
              />
              <div className="absolute bottom-3 right-3 rounded-2xl bg-primary-600 px-4 py-3 text-white shadow-xl sm:-bottom-6 sm:right-6 sm:animate-float sm:p-5">
                <p className="font-heading text-2xl font-bold sm:text-3xl">
                  <CountUp end={98} suffix="%" duration={1600} />
                </p>
                <p className="max-w-[160px] text-[11px] leading-snug text-primary-100 sm:max-w-none sm:text-sm">
                  of patients recommend us to family & friends
                </p>
              </div>
            </Reveal>
            <div>
              <Reveal style="right">
                <SectionHeading
                  align="left"
                  label="Why Choose Us"
                  title="Dental care that puts you first"
                  description="We built this clinic around one idea: dentistry should be comfortable, honest, and something you don't dread."
                />
              </Reveal>

              {/* Mobile: compact horizontal icon-left rows */}
              <div className="mt-6 space-y-3 sm:hidden">
                {features.map((f, i) => (
                  <Reveal key={f.title} delay={i * 60}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
                        <f.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-900">{f.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">{f.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Desktop & tablet: 2x2 Feature grid */}
              <div className="mt-8 hidden gap-5 sm:grid sm:grid-cols-2">
                {features.map((f, i) => (
                  <Reveal key={f.title} delay={i * 90}>
                    <Feature icon={<f.icon className="h-5 w-5" />} title={f.title} text={f.text} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials: swipeable snap carousel on mobile, continuous marquee on md+ */}
      <section className="overflow-hidden bg-neutral-50 py-14 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Patient Stories"
              title="Loved by patients across Islamabad"
              description="Real feedback from the people who matter most — our patients."
            />
          </Reveal>
        </div>

        {/* Mobile swipeable carousel */}
        <div className="mt-8 md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleReviewScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3"
          >
            {testimonials.map((t, i) => (
              <div key={`${t.name}-${i}`} className="w-[84vw] max-w-[340px] shrink-0 snap-start">
                <ReviewCard t={t} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-1.5" role="tablist" aria-label="Review slides">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={activeReview === i}
                aria-label={`Show review by ${t.name}`}
                onClick={() => scrollToReview(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeReview === i ? 'w-6 bg-primary-600' : 'w-2 bg-neutral-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop continuous marquee */}
        <div className="reviews-marquee mt-12 hidden md:block">
          <div className="reviews-track py-2">
            {[0, 1].map((dupIndex) =>
              testimonials.map((t, i) => (
                <div
                  key={`${dupIndex}-${t.name}-${i}`}
                  aria-hidden={dupIndex === 1}
                  className="w-[360px] shrink-0 pr-6 lg:w-[400px]"
                >
                  <ReviewCard t={t} />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary-700 py-12 sm:py-16">
        <div className="container-app flex flex-col items-center gap-6 text-center sm:gap-8 lg:flex-row lg:justify-between lg:text-left">
          <Reveal>
            <h2 className="text-2xl font-bold text-white sm:text-4xl">Ready for a healthier smile?</h2>
            <p className="mt-2.5 max-w-xl text-sm text-primary-100 sm:mt-3 sm:text-base">
              Call us or book online — new patients get a free consultation and digital smile assessment.
            </p>
          </Reveal>
          <Reveal style="scale" className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-sm transition-all duration-200 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5 sm:hover:bg-primary-50"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
            <a
              href={`tel:${clinic.phone.replace(/\s/g, '')}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] sm:w-auto sm:hover:-translate-y-0.5 sm:hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              {clinic.phone}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
