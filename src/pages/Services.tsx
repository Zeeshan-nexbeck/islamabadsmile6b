import { Link } from 'react-router-dom';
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

export default function Services() {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Complete dental care under one roof — preventive, restorative, cosmetic, and emergency treatments delivered by specialists."
        image="https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Treatments"
              title="Care for every smile in your family"
              description="All prices are indicative estimates shared for transparency; your dentist confirms an exact quote after examination."
            />
          </Reveal>

          <div className="mt-16 space-y-20">
            {services.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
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
                <Reveal style={i % 2 === 1 ? 'left' : 'right'} delay={100}>
                  <span className="section-label">0{i + 1}</span>
                  <h2 className="mt-3 text-3xl font-bold">{s.title}</h2>
                  <p className="mt-1 text-sm font-semibold text-primary-600">{s.tagline}</p>
                  <p className="mt-4 text-base leading-relaxed text-neutral-600">{s.description}</p>
                  <div className="relative mt-6 lg:hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-sm font-bold text-primary-700 shadow-sm backdrop-blur">
                      {s.price}
                    </span>
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-neutral-800">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                          <Check className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/contact" className="btn-primary !px-5 !py-2.5">
                      <CalendarCheck className="h-4 w-4" />
                      Book This Treatment
                    </Link>
                    <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="btn-secondary !px-5 !py-2.5">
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

      {/* Process */}
      <section className="bg-neutral-50 py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="How It Works"
              title="Your journey with us"
              description="Four simple steps from first call to a healthy, confident smile."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((p, i) => (
              <Reveal key={p.step} delay={i * 110}>
                <div className="group h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <span className="font-heading text-4xl font-bold text-primary-100 transition-colors duration-300 group-hover:text-primary-300">
                    {p.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal style="scale">
            <div className="mt-14 flex flex-col items-center gap-5 rounded-3xl bg-primary-700 p-10 text-center">
              <BadgeCheck className="h-9 w-9 text-primary-200" />
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Not sure which treatment you need?</h2>
              <p className="max-w-xl text-primary-100">
                Book a free consultation and our dentists will examine your teeth, explain the options, and help you
                decide — with zero pressure.
              </p>
              <Link
                to="/contact"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-50"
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
