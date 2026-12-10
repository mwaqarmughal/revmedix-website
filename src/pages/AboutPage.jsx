import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Check, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { CREDENTIALS, EXPERTISE, IMAGES, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, organizationSchema, webPageSchema } from '@/lib/seo';

const seo = PAGE_SEO.about;

export default function AboutPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>About RevMedix | Behavioral Health Billing Experts</title>
        <meta
          name="description"
          content="Meet RevMedix Solutions LLC—specialty behavioral health medical billing partners with HIPAA-aligned ops. Learn our expertise and apply."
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
          organizationSchema(),
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path, type: 'AboutPage' }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="About RevMedix"
        title="When you call, you reach people who"
        highlight="know behavioral health billing."
        description="RevMedix Solutions LLC exists for one specialty: behavioral health revenue cycle management. We function as your third-party, in-house billing and RCM team."
        image={IMAGES.team}
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Our focus</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Built around the realities of mental health and substance use care
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Behavioral health reimbursement is shaped by session-based care, medical necessity scrutiny,
                authorization timelines, parity rules, telehealth complexity, and payer carve-outs. Generalist billing
                shops often treat those details as edge cases. For us, they are the core workflow.
              </p>
              <p>
                RevMedix partners with solo clinicians, group practices, outpatient clinics, and higher-acuity programs
                that need accurate claims, disciplined follow-up, and a team that understands both the clinical mission
                and the business of care.
              </p>
              <p>
                We do not invent vanity metrics or promise overnight miracles. We bring specialty process, transparent
                communication, and steady execution—so your organization can protect revenue without sacrificing the
                patient experience.
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground"
            >
              Work with us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={IMAGES.team}
              alt="RevMedix behavioral health revenue cycle specialists collaborating on medical billing"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Specialty expertise</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                Expertise that shows up in daily operations
              </h2>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {EXPERTISE.map((point, index) => (
              <Reveal key={point} delay={index * 0.04}>
                <li className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <Check className="h-3.5 w-3.5 text-highlight" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground sm:text-base">{point}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Trust signals</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                Professional standards providers should expect
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-border bg-card p-6">
                  <BadgeCheck className="h-6 w-6 text-highlight" strokeWidth={2} />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-1 h-8 w-8 shrink-0 text-highlight" strokeWidth={2} />
                <div>
                  <h2 className="font-display text-3xl font-semibold tracking-tight">HIPAA is not a footer badge</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    Behavioral health providers entrust us with highly sensitive operational and clinical support
                    information. Our engagement model includes Business Associate Agreements, access controls, secure
                    communication practices, and staff awareness of the confidentiality standards that apply to mental
                    health and substance use records.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    If your organization has specific security or onboarding requirements, we address them during
                    implementation—not as an afterthought.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <img
                src={IMAGES.hipaa}
                alt="HIPAA-aligned medical billing operations for mental health providers"
                className="aspect-square w-full max-w-sm rounded-3xl object-cover shadow-md lg:ml-auto"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Partner with RevMedix"
        title="Let’s talk about your revenue cycle goals."
        highlight="revenue cycle"
        description="Share your practice type, current bottlenecks, and EHR. We’ll respond with next steps for a free assessment."
      />
    </SiteLayout>
  );
}
