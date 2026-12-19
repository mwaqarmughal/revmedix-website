import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import { SERVICES } from '@/lib/siteData';

export default function NotFoundPage() {
  return (
    <SiteLayout>
      <Helmet>
        <title>Page not found | RevMedix Solutions</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <Seo title="Page not found | RevMedix Solutions" description="This page could not be found." url="/404" noindex />
      <PageHero eyebrow="404" title="This page could not be found" description="The link may be old or mistyped. Try one of these pages instead." />
      <section className="py-16">
        <div className="mx-auto max-w-3xl space-y-3 px-4 sm:px-6">
          <Link className="block font-semibold text-primary" to="/">Home</Link>
          <Link className="block font-semibold text-primary" to="/services">Services</Link>
          <Link className="block font-semibold text-primary" to="/blog">Blog</Link>
          <Link className="block font-semibold text-primary" to="/contact">Contact</Link>
          {SERVICES.slice(0, 4).map((s) => (
            <Link key={s.slug} className="block text-sm text-muted-foreground" to={`/services/${s.slug}`}>{s.title}</Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
