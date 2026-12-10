import React from 'react';
import { Helmet } from 'react-helmet';
import { ClipboardCheck, Clock, Linkedin, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import ContactForm from '@/components/site/ContactForm';
import { IMAGES, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, contactPageSchema, organizationSchema } from '@/lib/seo';

const seo = PAGE_SEO.contact;

export default function ContactPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>Contact & Free Revenue Audit | RevMedix Solutions LLC</title>
        <meta
          name="description"
          content="Apply for behavioral health billing services or request a free revenue cycle assessment. Call (786) 869-6569 or send your inquiry today."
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
          contactPageSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title="Apply for services or request a"
        highlight="free revenue assessment."
        description="Tell us about your practice, your EHR, and the revenue cycle friction you want solved. A specialist reviews every inquiry."
        image={IMAGES.team}
        compact
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Get in touch</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                Ready to recover clarity in your revenue cycle?
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                No obligation. Share as much context as you can—practice type, top payers, current billing setup, and
                the outcomes that matter most to your team.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <Phone className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Phone</p>
                    <a
                      href={SITE.phoneHref}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <Mail className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Email</p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <Clock className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Office hours</p>
                    <p className="text-sm text-muted-foreground">{SITE.hours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <MapPin className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Service area</p>
                    <p className="text-sm text-muted-foreground">{SITE.serviceArea}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-highlight">
                    <Linkedin className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">LinkedIn</p>
                    <a
                      href={SITE.linkedIn}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      RevMedix Solutions LLC
                    </a>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-highlight" strokeWidth={2.2} />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    A billing specialist—not a salesperson—reviews every application and follows up within one business
                    day.
                  </p>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-highlight" strokeWidth={2.2} />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Inquiries are handled with confidentiality in mind. We never sell your information, and engagement
                    paperwork includes Business Associate Agreement terms when services begin.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
