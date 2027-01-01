import { useState } from 'react';
import type { FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, CalendarCheck } from 'lucide-react';
import { PageHero } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { clinic, services } from '@/data/clinic';

const inputClass =
  'w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 sm:text-sm';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();

    if (!name || !phone) {
      setError('Please enter your name and phone number so we can reach you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact & Appointments"
        subtitle="Book a visit, ask a question, or drop by the clinic — we usually reply within an hour during working hours."
        image="https://images.pexels.com/photos/6627353/pexels-photo-6627353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
      />

      <section className="bg-white py-12 sm:py-24">
        <div className="container-app grid gap-8 sm:gap-12 lg:grid-cols-5">
          {/* Info panel */}
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-2">
            <Reveal style="left">
              <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
                <h2 className="text-xl font-bold">Clinic information</h2>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">Address</p>
                      <p className="mt-0.5 text-neutral-600">{clinic.address}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">Phone</p>
                      <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="mt-0.5 block text-neutral-600 hover:text-primary-700">
                        {clinic.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">Email</p>
                      <a href={`mailto:${clinic.email}`} className="mt-0.5 block text-neutral-600 hover:text-primary-700">
                        {clinic.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">WhatsApp</p>
                      <a
                        href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 block text-neutral-600 hover:text-primary-700"
                      >
                        {clinic.whatsapp}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal style="left" delay={100}>
              <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <Clock className="h-5 w-5 text-primary-600" />
                  Opening hours
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {clinic.hours.map((h) => (
                    <li key={h.days} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 border-b border-neutral-200/70 pb-2.5 last:border-0 last:pb-0">
                      <span className="font-medium text-neutral-800">{h.days}</span>
                      <span className="text-neutral-600">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal style="left" delay={200}>
              <div className="overflow-hidden rounded-2xl border border-neutral-100">
                <iframe
                  title="Clinic location on map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=73.04%2C33.70%2C73.08%2C33.73&layer=mapnik&marker=33.715%2C73.06"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div id="booking-form" className="order-1 scroll-mt-24 lg:order-2 lg:col-span-3">
            <Reveal style="up">
              <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-lg sm:rounded-3xl sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success-100 text-success-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold">Request received</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
                    Thank you — our front desk will call you shortly to confirm your appointment time. If you need
                    urgent care, please call {clinic.phone} directly.
                  </p>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn-secondary mt-8">
                    Book another appointment
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold">Book an appointment</h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Fill in the form and we will confirm your slot by phone or WhatsApp.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Full name <span className="text-error-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Ahmed Raza"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Phone number <span className="text-error-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        placeholder="0300 1234567"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Email <span className="font-normal text-neutral-400">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Treatment needed
                      </label>
                      <select id="service" name="service" className={inputClass} defaultValue="">
                        <option value="" disabled>
                          Select a treatment
                        </option>
                        {services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Other">Other / not sure</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Preferred date
                      </label>
                      <input id="date" name="date" type="date" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="time" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Preferred time
                      </label>
                      <select id="time" name="time" className={inputClass} defaultValue="">
                        <option value="" disabled>
                          Select a time
                        </option>
                        <option value="Morning (10 AM – 1 PM)">Morning (10 AM – 1 PM)</option>
                        <option value="Afternoon (1 PM – 5 PM)">Afternoon (1 PM – 5 PM)</option>
                        <option value="Evening (5 PM – 9 PM)">Evening (5 PM – 9 PM)</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-neutral-800">
                        Message <span className="font-normal text-neutral-400">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us briefly about your concern..."
                        className={inputClass}
                      />
                    </div>
                    {error && (
                      <p className="sm:col-span-2 rounded-xl bg-error-50 px-4 py-3 text-sm font-medium text-error-700">
                        {error}
                      </p>
                    )}
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn-primary w-full sm:w-auto">
                        <Send className="h-4 w-4" />
                        Request Appointment
                      </button>
                    </div>
                  </form>
                </>
              )}
              </div>
            </Reveal>

            <Reveal style="up" delay={150}>
              <div className="mt-6 flex items-start gap-4 rounded-2xl bg-accent-50 p-6">
                <CalendarCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent-600" />
                <p className="text-sm leading-relaxed text-accent-800">
                  <span className="font-bold">Dental emergency?</span> Call us directly for same-day slots. For
                  knocked-out permanent teeth, keep the tooth in milk and come in within an hour.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
