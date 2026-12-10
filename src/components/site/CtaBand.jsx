import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function CtaBand({
  eyebrow = 'Book now',
  title = 'See what your practice is leaving on the table.',
  highlight = 'practice',
  description = 'Complimentary behavioral health revenue cycle assessment. We’ll review recent workflows and claims activity to identify what may be slipping through the cracks.',
  cta = 'Schedule Your Complimentary Assessment',
  to = '/contact',
  dark = true,
}) {
  const parts = title.split(highlight);
  return (
    <section className={dark ? 'bg-navy-deep py-16 text-white lg:py-20' : 'bg-secondary py-16 lg:py-20'}>
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
        <Reveal>
          <div className="max-w-xl">
            <p
              className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-accent' : 'text-primary'}`}
            >
              <span className={`inline-block h-px w-8 ${dark ? 'bg-accent' : 'bg-primary'}`} />
              {eyebrow}
            </p>
            <h2 className={`mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-foreground'}`}>
              {parts.length > 1 ? (
                <>
                  {parts[0]}
                  <span className="text-highlight">{highlight}</span>
                  {parts[1]}
                </>
              ) : (
                title
              )}
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="max-w-md">
            <p className={`text-sm leading-relaxed ${dark ? 'text-white/70' : 'text-muted-foreground'}`}>
              {description}
            </p>
            <Link
              to={to}
              className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-all hover:brightness-105 active:scale-[0.98]"
            >
              {cta}
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
