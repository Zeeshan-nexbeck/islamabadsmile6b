import type { ReactNode } from 'react';

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
}: {
  label: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="section-label">{label}</span>
      <h2 className="mt-2.5 text-2xl font-bold sm:mt-3 sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4 sm:text-base">{description}</p>
      )}
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-neutral-950">
      <img
        src={image}
        alt=""
        className="animate-hero-zoom absolute inset-0 h-full w-full object-cover opacity-30"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/70 to-neutral-950/40" />
      <div className="container-app relative py-14 pt-24 sm:py-28 sm:pt-40">
        <div className="max-w-2xl">
          <h1 className="animate-fade-up text-3xl font-bold text-white sm:text-5xl">{title}</h1>
          <p className="animate-fade-up-delay-1 mt-3 text-sm leading-relaxed text-neutral-200 sm:mt-4 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="group rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white">
        {icon}
      </span>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
    </div>
  );
}
