import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import { RESOURCES, SITE } from '@/lib/siteData';
import { breadcrumbSchema, webPageSchema } from '@/lib/seo';

function resourceMetaDescription(resource) {
  const base = `${resource.summary} Get specialty billing support from RevMedix.`;
  return base.length > 160 ? `${base.slice(0, 157).trim()}…` : base;
}

export default function ResourceDetailPage() {
  const { slug } = useParams();
  const resource = RESOURCES.find((item) => item.slug === slug);

  if (!resource) {
    return <Navigate to="/blog" replace />;
  }

  const path = `/blog/${resource.slug}`;
  const title = `${resource.title} Billing Guide | RevMedix Solutions`;
  const description = resourceMetaDescription(resource);

  return (
    <SiteLayout>
      <Helmet>
        <title>{resource.title} Billing Guide | RevMedix Solutions</title>
        <meta name="description" content={description} />
      </Helmet>
      <Seo title={title} description={description} url={path} siteName={SITE.name} />
      <JsonLd
        data={[
          webPageSchema({ title, description, path, type: 'Article' }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: resource.title, path },
          ]),
        ]}
      />
      <PageHero eyebrow={resource.category} title={resource.title} description={resource.summary} />
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              All posts
            </Link>
            {resource.date && <p className="mt-8 text-sm text-muted-foreground">{resource.date}</p>}
            <p className="mt-4 text-lg leading-relaxed text-foreground">{resource.intro || resource.body}</p>
            {resource.sections ? (
              <>
                {resource.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h2 className="mt-9 font-display text-2xl font-semibold">{sec.heading}</h2>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{sec.text}</p>
                  </div>
                ))}
                <p className="mt-10 text-base leading-relaxed text-foreground">{resource.closing}</p>
              </>
            ) : (
              <>
                <h2 className="mt-10 font-display text-2xl font-semibold">
                  {resource.category === 'Billing insights' ? 'Key takeaways' : 'What providers typically need'}
                </h2>
                <ul className="mt-5 space-y-3">
                  {resource.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-accent">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Next step</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">Talk through your service line</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {resource.category === 'Billing insights' ? 'Tell us about your practice and we will show you where revenue is slipping, at no cost.' : `Share how you deliver ${resource.title.toLowerCase()} today. We will map eligibility, auth, claims, and A/R handoffs without obligation.`}
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground"
              >
                Apply for services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.phoneHref}
                className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-border text-sm font-semibold"
              >
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
