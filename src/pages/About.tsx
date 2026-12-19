import { Link } from 'react-router-dom';
import { HeartHandshake, Microscope, Leaf, GraduationCap, Award } from 'lucide-react';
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
  return (
    <>
      <PageHero
        title="About Our Clinic"
        subtitle="A modern dental practice in the heart of Islamabad, built on one belief: great dentistry should feel human."
        image="https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      />

      {/* Story */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-app grid items-center gap-12 lg:grid-cols-2">
          <Reveal style="left" className="grid grid-cols-2 gap-4">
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
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-md"
            />
          </Reveal>
          <div>
            <Reveal style="right">
              <SectionHeading align="left" label="Our Story" title="Serving Islamabad's smiles since 2011" />
            </Reveal>
            <Reveal style="right" delay={120}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-600">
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
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { end: 15, suffix: '+', label: 'Years serving Islamabad', tone: 'primary' },
                { end: 8, suffix: '', label: 'Specialists & dentists on staff', tone: 'accent' },
              ].map((s, i) => (
                <Reveal key={s.label} delay={i * 120} style="scale">
                  <div
                    className={`rounded-2xl p-5 ${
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
                    <p className={`text-sm ${s.tone === 'primary' ? 'text-primary-800' : 'text-accent-800'}`}>
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-neutral-50 py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Our Values"
              title="What we stand for"
              description="Four principles guide every appointment, every treatment plan, and every interaction at our clinic."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="group h-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Meet the Team"
              title="Specialists who genuinely care"
              description="Every dentist on our team is registered with the Pakistan Medical & Dental Council and brings postgraduate training to the chair."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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

      {/* Gallery */}
      <section className="bg-neutral-50 py-20 sm:py-24">
        <div className="container-app">
          <Reveal>
            <SectionHeading
              label="Inside the Clinic"
              title="A calm, modern space designed around you"
              description="Take a look around before your visit — we think you'll like what you see."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.caption} delay={(i % 3) * 100}>
                <figure className="group relative overflow-hidden rounded-2xl shadow-sm">
                  <img
                    src={g.src}
                    alt={g.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-neutral-950/80 to-transparent p-4 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal style="scale">
            <div className="mt-12 flex flex-col items-center gap-5 rounded-2xl bg-primary-700 p-8 text-center sm:p-10">
              <Award className="h-8 w-8 text-primary-200" />
              <p className="max-w-lg text-lg font-semibold text-white">
                Registered with the Pakistan Medical & Dental Council (PMDC) and following international
                sterilisation standards.
              </p>
              <Link
                to="/contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-50"
              >
                Visit Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
