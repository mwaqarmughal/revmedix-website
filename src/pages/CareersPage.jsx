import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Send } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import ApplicationForm from '@/components/site/ApplicationForm';
import { CAREERS, SITE } from '@/lib/siteData';
import { PAGE_SEO, breadcrumbSchema, webPageSchema } from '@/lib/seo';

const seo = PAGE_SEO.careers;

export default function CareersPage() {
  const [role, setRole] = useState('');
  const choose = (title) => {
    setRole(title);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <SiteLayout>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
      </Helmet>
      <Seo title={seo.title} description={seo.description} url={seo.path} siteName={SITE.name} />
      <JsonLd
        data={[
          webPageSchema({ title: seo.title, description: seo.description, path: seo.path }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Careers', path: '/careers' },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Careers"
        title="Help healthcare practices get paid correctly"
        description="We are building our team. See open roles below and apply by email."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {CAREERS.map((job, i) => (
            <Reveal key={job.slug} delay={i * 0.06}>
              <article className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <h2 className="font-display text-2xl font-semibold tracking-tight">{job.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>
                <ul className="mt-5 space-y-2">
                  {job.requirements.map((r) => (
                    <li key={r} className="text-sm text-foreground before:mr-2 before:text-accent before:content-['•']">{r}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => choose(job.title)}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <Send className="h-4 w-4" />
                  Apply for this role
                </button>
              </article>
            </Reveal>
          ))}
          <div id="apply" className="scroll-mt-28 pt-6">
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">Apply now</h2>
            <ApplicationForm roles={CAREERS.map((c) => c.title)} selectedRole={role} onRoleChange={setRole} />
          </div>
          <p className="text-sm text-muted-foreground">
            Do not see a fit? Send your resume to{' '}
            <a className="font-semibold text-primary" href={`mailto:${SITE.email}`}>{SITE.email}</a> and tell us which area you work in.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
