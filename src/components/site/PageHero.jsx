import React from 'react';
import Reveal from '@/components/Reveal';

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  children,
  compact = false,
}) {
  return (
    <section className={`relative overflow-hidden bg-navy text-white ${compact ? 'py-16 lg:py-20' : 'py-20 lg:py-28'}`}>
      {image ? (
        <img
          src={image}
          alt=""
          role="presentation"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy/95 to-navy/80" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          {eyebrow ? (
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="inline-block h-px w-8 bg-accent" />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
            {title}{' '}
            {highlight ? <span className="text-highlight">{highlight}</span> : null}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{description}</p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
