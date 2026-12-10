import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { IMAGES, PROCESS_STEPS, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, webPageSchema } from '@/lib/seo';

const seo = PAGE_SEO.process;

const DETAILS = [
  {
    title: 'Discovery without the hard sell',
    body: 'The free revenue health audit is a working session, not a pitch deck. We look at claim flow, denial themes, aging patterns, authorization friction, and handoffs between clinical and admin teams.',
  },
  {
    title: 'Implementation that protects continuity',
    body: 'Onboarding sequences access, payer setup, open inventory, and communication norms so patients and cash flow are not left in limbo while systems change hands.',
  },
  {
    title: 'Daily ownership after go-live',
    body: 'Eligibility, auths, claims, denials, A/R, patient billing, and reporting run on a defined cadence with a named contact who understands your panel and payers.',
  },
  {
    title: 'Visible performance over time',
    body: 'Standing reviews keep leadership informed. When something stalls, you know who owns it and what the next action is—without chasing a generic support inbox.',
  },
];

export default function ProcessPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>How Behavioral Health RCM Works | RevMedix Process</title>
        <meta
          name="description"
          content="See how RevMedix onboards practices: free revenue audit, implementation, daily RCM ownership, and clear reporting. Start your assessment."
        />
      </Helmet>
      <Seo
        title={seo.title}
        description={seo.description}
        image={IMAGES.docs}
        url={seo.path}
        siteName={SITE.name}
      />
      <JsonLd
        data={[
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Process', path: '/process' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Process"
        title="A clear path from assessment to"
        highlight="steady collections operations."
        description="We make the transition to professional behavioral health billing structured, transparent, and workable for busy clinical teams."
        image={IMAGES.docs}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07}>
                <article className="relative h-full rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-white">
                    {index + 1}
                  </span>
                  <h2 className="mt-5 font-display text-xl font-semibold leading-snug">{step.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <img
              src={IMAGES.team}
              alt="Behavioral health RCM implementation planning with RevMedix billing team"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
              loading="lazy"
            />
          </Reveal>
          <div className="space-y-8">
            {DETAILS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div>
                  <h3 className="flex items-start gap-3 text-lg font-semibold">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-highlight" strokeWidth={2.4} />
                    {item.title}
                  </h3>
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight">What you should prepare</h2>
            <p className="mt-4 text-muted-foreground">
              To make the free assessment useful, it helps to share recent claims activity, a sense of your top payers,
              your EHR, and the operational pain points your team feels most—denials, aging A/R, credentialing lag,
              authorization bottlenecks, or patient balance friction.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground"
            >
              Start with a free audit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
