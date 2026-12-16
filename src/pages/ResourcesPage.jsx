import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import { RESOURCES, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, webPageSchema } from '@/lib/seo';

const seo = PAGE_SEO.resources;

export default function ResourcesPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>Behavioral Health Billing Blog | RevMedix Solutions</title>
        <meta
          name="description"
          content="Practical behavioral health billing guidance on denials, eligibility, authorizations, TMS and SPRAVATO from specialty billers."
        />
      </Helmet>
      <Seo title={seo.title} description={seo.description} url={seo.path} siteName={SITE.name} />
      <JsonLd
        data={[
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path, type: 'CollectionPage' }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Blog"
        title="Behavioral health billing insights"
        description="Practical guidance on denials, eligibility, authorizations and revenue recovery, written by specialty behavioral health billers."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          {RESOURCES.map((resource, index) => (
            <Reveal key={resource.slug} delay={index * 0.06}>
              <Link
                to={`/blog/${resource.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {resource.cover ? (
                  <img
                    src={resource.cover.src}
                    alt={resource.cover.alt}
                    width={resource.cover.width}
                    height={resource.cover.height}
                    loading="lazy"
                    className="-mx-7 -mt-7 mb-6 max-w-none"
                    style={{ width: 'calc(100% + 3.5rem)' }}
                  />
                ) : null}
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                  {resource.category}
                </p>
                {resource.date ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {resource.date}
                    {resource.readTime ? ` · ${resource.readTime}` : ''}
                  </p>
                ) : null}
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight group-hover:text-primary">{resource.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{resource.summary}</p>
                <ul className="mt-5 space-y-2">
                  {resource.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="text-sm text-foreground before:mr-2 before:text-accent before:content-['•']">
                      {item}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Read the article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
