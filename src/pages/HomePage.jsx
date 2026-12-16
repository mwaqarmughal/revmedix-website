import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import CtaBand from '@/components/site/CtaBand';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  AUDIENCES,
  DIFFERENTIATORS,
  FAQS,
  IMAGES,
  PAYERS,
  PROCESS_STEPS,
  RESOURCES,
  SERVICES,
  SITE,
} from '@/lib/siteData';
import {
  PAGE_SEO,
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  professionalServiceSchema,
  websiteSchema,
} from '@/lib/seo';

const audienceIcons = [User, Users, Building2];
const homeSeo = PAGE_SEO.home;

export default function HomePage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>RevMedix Solutions | Behavioral Health Medical Billing & RCM</title>
        <meta
          name="description"
          content="Specialty medical billing and revenue cycle management for behavioral health. Eligibility, claims, denials & A/R—request your free audit today."
        />
        <meta
          name="keywords"
          content="behavioral health billing, medical billing, revenue cycle management, mental health billing, RCM, denial management, credentialing"
        />
      </Helmet>
      <Seo
        title={homeSeo.title}
        description={homeSeo.description}
        image={IMAGES.hero}
        url={homeSeo.path}
        siteName={SITE.name}
      />
      <JsonLd
        data={[
          organizationSchema(),
          professionalServiceSchema(),
          websiteSchema(),
          breadcrumbSchema([{ name: 'Home', path: '/' }]),
          faqSchema(FAQS.slice(0, 6)),
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[100dvh] overflow-hidden bg-navy text-white">
        <img
          src={IMAGES.hero}
          alt="Behavioral health medical billing and revenue cycle team supporting outpatient providers"
          width={1920}
          height={1080}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy/94 to-navy/75" />
        <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:pt-32">
          <Reveal>
            <img
              src={IMAGES.logo}
              alt="RevMedix Solutions LLC logo — behavioral health medical billing"
              className="mb-8 h-16 w-auto max-w-[280px] rounded-md bg-white object-contain p-2 shadow-lg sm:h-20 sm:max-w-[320px]"
            />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="inline-block h-px w-8 bg-accent" />
              {SITE.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              Stop Losing Revenue to{' '}
              <span className="text-highlight">Billing Problems.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
              RevMedix Solutions helps healthcare practices and facilities take control of the entire revenue
              cycle — from eligibility and authorization to clean claims, payment posting, denials, A/R recovery
              and reporting.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground shadow-lg transition-all hover:brightness-105 active:scale-[0.98]"
              >
                Schedule a Free Revenue Health Audit
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
              <Link
                to="/services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                See Our Services →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.28}>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={2.2} />
                HIPAA-aligned workflows & BAAs
              </li>
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-highlight" strokeWidth={2.2} />
                Behavioral health coding specialists
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" strokeWidth={2.2} />
                Dedicated account contact
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* HIPAA band — critical */}
      <section className="border-b border-border bg-secondary/70 py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex items-start gap-4 lg:col-span-7">
            <img
              src={IMAGES.hipaa}
              alt="HIPAA-aligned behavioral health billing compliance and confidentiality"
              className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                HIPAA & confidentiality
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Behavioral health data deserves specialty-level protection.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Mental health and substance use records carry heightened sensitivity. RevMedix operates with
                HIPAA-aligned processes, signed Business Associate Agreements, encrypted systems, least-privilege
                access, and staff trained on the confidentiality expectations unique to behavioral health.
              </p>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            {[
              'Business Associate Agreements with every client',
              'Role-based access and audit-minded workflows',
              'Secure handling of clinical support documentation',
              'Clear separation of duties across revenue cycle tasks',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground"
              >
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-highlight" strokeWidth={2.2} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Why practices choose RevMedix
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Three things that make us different.
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <Check className="h-5 w-5" strokeWidth={2.4} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Payers */}
      <section className="border-y border-border bg-card py-5">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Experience across commercial, Medicaid, Medicare & behavioral health carve-out payers
        </p>
        <div className="relative mt-4 overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-10 pr-10">
            {[...PAYERS, ...PAYERS].map((payer, index) => (
              <span
                key={`${payer}-${index}`}
                className="whitespace-nowrap font-display text-lg font-medium text-muted-foreground/80"
              >
                {payer}
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-card to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-card to-transparent" />
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-secondary/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">What we do</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Your full revenue cycle, one team.
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Billing, credentialing, A/R, utilization review, authorizations, and payer operations—streamlined
                into a single behavioral health revenue system.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.06}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={`${service.title} — behavioral health revenue cycle service`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-semibold leading-snug">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex justify-center">
              <Link
                to="/services"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
              >
                See the Full Service List
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Resources preview */}
      <section className="border-y border-border bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Blog</p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Specialty billing insight for modern behavioral health
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Practical guidance on Spravato, TMS, therapy, and substance use programs—kept in one place so
                  your team can stay current without hunting payer portals.
                </p>
              </div>
              <Link
                to="/blog"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Browse all posts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCES.slice(0, 4).map((resource, index) => (
              <Reveal key={resource.slug} delay={index * 0.06}>
                <Link
                  to={`/blog/${resource.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-highlight/40 hover:shadow-md"
                >
                  {resource.cover ? (
                    <img
                      src={resource.cover.src}
                      alt={resource.cover.alt}
                      width={resource.cover.width}
                      height={resource.cover.height}
                      loading="lazy"
                      className="-mx-6 -mt-6 mb-5 max-w-none"
                      style={{ width: 'calc(100% + 3rem)' }}
                    />
                  ) : null}
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                    {resource.category}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug group-hover:text-primary">
                    {resource.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{resource.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Who we serve</p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Built for the practices generalist billers struggle with
                </h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  Session-based authorizations, parity rules, telehealth modifiers, and carve-out payers trip up
                  generalist companies every day. We built RevMedix specifically for behavioral health providers.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <img
                  src={IMAGES.session}
                  alt="Behavioral health counseling office supported by specialty medical billing"
                  className="mt-8 aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
                  loading="lazy"
                />
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="divide-y divide-border border-y border-border">
                {AUDIENCES.map((audience, index) => {
                  const Icon = audienceIcons[index] || Users;
                  return (
                    <Reveal key={audience.title} delay={index * 0.08}>
                      <div className="flex gap-5 px-1 py-8 sm:px-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                          <Icon className="h-6 w-6" strokeWidth={2} />
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-semibold">{audience.title}</h3>
                          <p className="mt-2 leading-relaxed text-muted-foreground">{audience.description}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process preview */}
      <section className="border-y border-border bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How it works</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                From free audit to full collections partnership
              </h2>
            </div>
          </Reveal>
          <div className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-border lg:block" />
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="relative">
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-lg font-semibold text-primary">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/process" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Explore the full process →
            </Link>
          </div>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <img
          src={IMAGES.clinic}
          alt="Modern outpatient behavioral health clinic exterior"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-navy-deep/88" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Behavioral health revenue cycle management
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              We handle the revenue cycle so your team can{' '}
              <span className="text-highlight">focus on patient care.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-white/75">
              More than a billing vendor—a partner invested in your cash flow, compliance, and clinical mission.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground transition-all hover:brightness-105 active:scale-[0.98]"
            >
              Request a Free Revenue Cycle Assessment
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />

      {/* FAQ */}
      <section className="bg-secondary/40 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Common questions</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                What providers ask before partnering with us
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="mt-10">
              {FAQS.slice(0, 6).map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border">
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Contact teaser */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Apply for services</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to strengthen your revenue cycle?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tell us about your practice. A billing specialist—not a salesperson—reviews every inquiry and follows
              up within one business day.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground transition-all hover:brightness-105"
            >
              Apply for Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-7 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
