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
        <title>Behavioral Health Billing Resources | RevMedix Solutions</title>
        <meta
          name="description"
          content="Provider guides for Spravato, TMS, therapy, and SUD billing. Practical revenue cycle insight from specialty behavioral health billers."
        />
      </Helmet>
      <Seo title={seo.title} description={seo.description} url={seo.path} siteName={SITE.name} />
      <JsonLd
        data={[
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path, type: 'CollectionPage' }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Resources', path: '/resources' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Resources"
        title="Billing insight for specialty behavioral health services"
        description="Clear, provider-focused guidance on high-complexity service lines. Content lives in one data file so your team can expand topics without rebuilding the site."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          {RESOURCES.map((resource, index) => (
            <Reveal key={resource.slug} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                  {resource.category}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">{resource.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{resource.summary}</p>
                <ul className="mt-5 space-y-2">
                  {resource.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="text-sm text-foreground before:mr-2 before:text-accent before:content-['•']">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/resources/${resource.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Open resource
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
