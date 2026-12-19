import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { RESOURCES, SERVICES, SITE } from '@/lib/siteData';

// Blog guides shown on each service page. Edit this list to change the links.
const SERVICE_GUIDES = {
  'eligibility-benefits': ['eligibility-verification-first-step', 'in-network-vs-out-of-network'],
  'utilization-review': ['tms', 'substance-abuse', 'spravato-billing-2026-denials-guide'],
  'claims-submission': ['clean-claims-before-submission', 'mdm-and-therapy-billing', 'therapy'],
  'denial-management': ['why-behavioral-health-claims-get-denied', 'preventing-claim-denials'],
  'ar-follow-up': ['catching-underpayments', 'why-behavioral-health-claims-get-denied'],
  'credentialing-contracting': ['in-network-vs-out-of-network', 'eligibility-verification-first-step'],
  'patient-billing': ['eligibility-verification-first-step', 'therapy'],
  'reporting-analytics': ['preventing-claim-denials', 'catching-underpayments'],
  'payment-posting': ['catching-underpayments', 'clean-claims-before-submission'],
};
import { breadcrumbSchema, serviceSchema } from '@/lib/seo';

function serviceMetaDescription(service) {
  const base = `${service.summary} Partner with RevMedix for specialty behavioral health RCM.`;
  return base.length > 160 ? `${base.slice(0, 157).trim()}…` : base;
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return <Navigate to="/services" replace />;

  const related = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);
  const guides = (SERVICE_GUIDES[service.slug] || []).map((s) => RESOURCES.find((r) => r.slug === s)).filter(Boolean);
  const title = `${service.title} | Behavioral Health Billing | RevMedix`;
  const description = serviceMetaDescription(service);
  const path = `/services/${service.slug}`;

  return (
    <SiteLayout>
      <Helmet>
        <title>{service.title} | Behavioral Health Billing | RevMedix</title>
        <meta name="description" content={description} />
      </Helmet>
      <Seo title={title} description={description} image={service.image} url={path} siteName={SITE.name} />
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.shortTitle, path },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Service detail"
        title={service.title}
        description={service.summary}
        image={service.image}
        compact
      >
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All services
        </Link>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold tracking-tight">How this service helps</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{service.description}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="mt-12 text-lg font-semibold">What providers typically struggle with</h3>
              <ul className="mt-4 space-y-3">
                {service.painPoints.map((point) => (
                  <li
                    key={point}
                    className="rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm leading-relaxed text-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Included focus areas</p>
                <ul className="mt-5 space-y-4">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <Check className="h-3 w-3 text-highlight" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground"
                >
                  Apply for this service
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <img
                src={service.image}
                alt={`${service.title} — specialty behavioral health medical billing support`}
                className="mt-6 aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="border-t border-border py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Related guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {guides.map((g) => (
                <Link
                  key={g.slug}
                  to={`/blog/${g.slug}`}
                  className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
                >
                  <h3 className="font-semibold">{g.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{g.summary}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-primary">Read the guide →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Related services</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <h3 className="font-semibold">{item.shortTitle}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-primary">View service →</span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Exploring a full partnership? Review our{' '}
            <Link to="/process" className="font-semibold text-primary underline-offset-4 hover:underline">
              onboarding process
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
              request a free revenue assessment
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready to put specialists on this workflow?"
        highlight="specialists"
        description={`Talk with RevMedix about ${service.shortTitle.toLowerCase()} and how it fits your broader revenue cycle.`}
      />
    </SiteLayout>
  );
}
