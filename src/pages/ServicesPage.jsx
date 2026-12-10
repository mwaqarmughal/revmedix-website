import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { IMAGES, SERVICES, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, webPageSchema } from '@/lib/seo';

const seo = PAGE_SEO.services;

const STAGES = [
  {
    num: '01',
    title: 'Provider & payer readiness',
    detail: 'Credentialing, contracting, enrollment, and setup',
  },
  {
    num: '02',
    title: 'Patient access',
    detail: 'Eligibility, benefits, and authorizations',
  },
  {
    num: '03',
    title: 'Submit clean claims',
    detail: 'Charge capture, coding review, compliance checks, and submission',
  },
  {
    num: '04',
    title: 'Recover every dollar',
    detail: 'A/R follow-up, denials, appeals, and payer follow-through',
  },
  {
    num: '05',
    title: 'Measure & improve',
    detail: 'Reporting, analytics, and performance reviews',
  },
];

export default function ServicesPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>Behavioral Health Billing Services | RevMedix Solutions LLC</title>
        <meta
          name="description"
          content="End-to-end behavioral health RCM: eligibility, authorizations, claims, denials, credentialing & analytics. Explore services and apply today."
        />
      </Helmet>
      <Seo
        title={seo.title}
        description={seo.description}
        image={IMAGES.team}
        url={seo.path}
        siteName={SITE.name}
      />
      <JsonLd
        data={[
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path, type: 'CollectionPage' }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Services"
        title="Your full revenue cycle,"
        highlight="end to end."
        description="Most billing companies sell point solutions. We integrate the stack—from credentialing a new clinician to working the last aging claim—so nothing falls through."
        image={IMAGES.team}
      />

      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How it fits together</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Five stages. One accountable team.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Each stage is owned by people who understand behavioral health operations—not a generic ticket queue.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {STAGES.map((stage, index) => (
              <Reveal key={stage.num} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-border bg-card p-5">
                  <p className="font-display text-2xl font-semibold text-highlight">{stage.num}</p>
                  <h3 className="mt-3 text-base font-semibold leading-snug">{stage.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{stage.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Core RCM services</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything from credentialing to collections
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.05}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={`${service.title} for behavioral health practices`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold leading-snug">{service.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      View service details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <img
                src={IMAGES.docs}
                alt="Medical billing specialist reviewing behavioral health revenue cycle documentation"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Engagement model</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                Full RCM partnership or focused support
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Many organizations engage RevMedix for end-to-end revenue cycle management. Others start with a
                focused need—credentialing backlog, denial clean-up, authorization support, or A/R recovery—and expand
                once the operating rhythm is proven.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-foreground">
                <li className="flex gap-2">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  Comprehensive RCM with a named account contact
                </li>
                <li className="flex gap-2">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  Scoped projects for credentialing, denials, or A/R
                </li>
                <li className="flex gap-2">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  Written scope after a free revenue assessment
                </li>
              </ul>
              <Link
                to="/contact"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground"
              >
                Request a Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
