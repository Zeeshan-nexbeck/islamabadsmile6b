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

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-950">
        <img
          src={heroImage}
          alt="Modern dental clinic in Islamabad"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/75 to-neutral-950/30" />
        <div className="container-app relative flex min-h-[92vh] items-center py-32">
          <div className="max-w-2xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Islamabad's trusted dental clinic
            </span>
            <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Healthy teeth. Confident smiles.
            </h1>
            <p className="animate-fade-up-delay-2 mt-5 text-lg leading-relaxed text-neutral-200">
              Complete dental care for your whole family in the heart of Islamabad — from routine checkups to
              implants, aligners, and smile makeovers, all under one roof.
            </p>
            <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                <CalendarCheck className="h-4 w-4" />
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="animate-fade-up-delay-2 mt-10 flex items-center gap-3 text-sm text-neutral-300">
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning-500 text-warning-500" />
                ))}
              </span>
              Rated 4.9 by 800+ patients across Islamabad
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-neutral-100 bg-white">
        <div className="container-app grid grid-cols-2 gap-x-4 gap-y-8 py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="flex flex-col items-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <s.icon className="h-6 w-6" />
              </span>
              <p className="mt-3 font-heading text-3xl font-bold text-neutral-900">
                <CountUp end={s.end} suffix={s.suffix} decimals={s.decimals} duration={s.duration} />
              </p>
              <p className="mt-1 text-sm text-neutral-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-neutral-50 py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Our Services"
              title="Everything your smile needs, in one clinic"
              description="From six-month checkups to full smile transformations, our specialists cover every branch of modern dentistry."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 100}>
                <Link
                  to="/services"
                  className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{s.tagline}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-app">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal style="left" className="relative">
              <img
                src="https://images.pexels.com/photos/6812558/pexels-photo-6812558.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Dentist examining a patient with modern equipment"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
              />
              <div className="absolute -bottom-6 -right-2 animate-float rounded-2xl bg-primary-600 p-5 text-white shadow-xl sm:right-6">
                <p className="font-heading text-3xl font-bold">
                  <CountUp end={98} suffix="%" duration={1600} />
                </p>
                <p className="text-sm text-primary-100">of patients recommend us to family & friends</p>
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
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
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

      {/* Testimonials */}
      <section className="overflow-hidden bg-neutral-50 py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Patient Stories"
              title="Loved by patients across Islamabad"
              description="Real feedback from the people who matter most — our patients."
            />
          </Reveal>
        </div>
        <div className="reviews-marquee mt-12">
          <div className="reviews-track py-2">
            {[0, 1].map((dupIndex) =>
              testimonials.map((t, i) => (
                <div
                  key={`${dupIndex}-${t.name}-${i}`}
                  aria-hidden={dupIndex === 1}
                  className="w-[310px] shrink-0 pr-5 sm:w-[360px] sm:pr-6 lg:w-[400px]"
                >
                  <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <Quote className="h-7 w-7 text-primary-300" />
                      <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, sIdx) => (
                          <Star key={sIdx} className="h-3.5 w-3.5 fill-warning-500 text-warning-500" />
                        ))}
                      </span>
                    </div>
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-neutral-700">
                      {t.text}
                    </blockquote>
                    <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-primary-100 sm:h-12 sm:w-12"
                        />
                        <div>
                          <p className="text-sm font-bold text-neutral-900">{t.name}</p>
                          <p className="text-xs text-neutral-500">{t.area}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                        {t.treatment}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary-700 py-16">
        <div className="container-app flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <Reveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready for a healthier smile?</h2>
            <p className="mt-3 max-w-xl text-primary-100">
              Call us or book online — new patients get a free consultation and digital smile assessment.
            </p>
          </Reveal>
          <Reveal style="scale" className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-50"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
            <a
              href={`tel:${clinic.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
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
