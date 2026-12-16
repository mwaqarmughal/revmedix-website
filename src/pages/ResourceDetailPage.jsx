import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, CalendarDays, Check, Clock, UserRound } from 'lucide-react';
import Seo from '@/components/Seo';
import JsonLd from '@/components/JsonLd';
import SiteLayout from '@/components/site/SiteLayout';
import PageHero from '@/components/site/PageHero';
import { RESOURCES, SITE } from '@/lib/siteData';
import { absoluteUrl, breadcrumbSchema, faqSchema, webPageSchema } from '@/lib/seo';

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function resourceMetaDescription(resource) {
  if (resource.metaDescription) return resource.metaDescription;
  const base = `${resource.summary} Get specialty billing support from RevMedix.`;
  return base.length > 160 ? `${base.slice(0, 157).trim()}…` : base;
}

function CheckList({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-foreground">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-accent">
            <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Block({ b }) {
  switch (b.type) {
    case 'p':
      return <p className="mt-5 text-[17px] leading-8 text-foreground/90">{b.text}</p>;
    case 'h2':
      return <h2 id={slugify(b.text)} className="mt-14 scroll-mt-28 font-display text-3xl font-semibold leading-tight">{b.text}</h2>;
    case 'h3':
      return <h3 className="mt-9 font-display text-xl font-semibold leading-snug">{b.text}</h3>;
    case 'ul':
      return (
        <ul className="mt-5 space-y-3">
          {b.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[17px] leading-8 text-foreground/90">
              <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="mt-5 space-y-3">
          {b.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3 text-[17px] leading-8 text-foreground/90">
              <span className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      );
    case 'image':
      return (
        <figure className="mt-8">
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" className="w-full rounded-2xl border border-border" />
          {b.caption ? <figcaption className="mt-2 text-center text-sm text-muted-foreground">{b.caption}</figcaption> : null}
        </figure>
      );
    case 'callout': {
      const warn = b.tone === 'warn';
      return (
        <aside className={`mt-8 rounded-2xl border p-6 ${warn ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-primary/20 bg-secondary'}`}>
          <p className="flex items-center gap-2 font-display text-xl font-semibold">
            <AlertCircle className={`h-5 w-5 ${warn ? 'text-amber-600' : 'text-primary'}`} />
            {b.title}
          </p>
          {b.text ? <p className="mt-3 text-base leading-7">{b.text}</p> : null}
          {b.items ? (
            <ul className="mt-4 space-y-2.5">
              {b.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-7 text-foreground">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      );
    }
    case 'checklist':
      return (
        <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <p className="font-display text-xl font-semibold">{b.title}</p>
          <CheckList items={b.items} />
        </div>
      );
    case 'table':
      return (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-secondary text-foreground">
              <tr>{b.headers.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((row) => (
                <tr key={row[0]} className="border-t border-border align-top">
                  {row.map((cell, i) => <td key={i} className={`px-4 py-3 leading-relaxed ${i === 0 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default function ResourceDetailPage() {
  const { slug } = useParams();
  const resource = RESOURCES.find((item) => item.slug === slug);

  if (!resource) {
    return <Navigate to="/blog" replace />;
  }

  const path = `/blog/${resource.slug}`;
  const title =
    resource.metaTitle ||
    (resource.category === 'Billing insights'
      ? `${resource.title} | RevMedix Solutions`
      : `${resource.title} Billing Guide | RevMedix Solutions`);
  const description = resourceMetaDescription(resource);
  const isRich = Array.isArray(resource.blocks);
  const toc = isRich ? resource.blocks.filter((b) => b.type === 'h2').map((b) => ({ id: slugify(b.text), text: b.text })) : [];
  if (isRich && resource.faq) toc.push({ id: 'faq', text: 'Frequently asked questions' });
  const related = (resource.related
    ? resource.related.map((s) => RESOURCES.find((r) => r.slug === s)).filter(Boolean)
    : RESOURCES.filter((r) => r.slug !== resource.slug)
  ).slice(0, 2);

  const article = {
    ...webPageSchema({ title, description, path, type: 'Article' }),
    headline: resource.title,
    ...(resource.isoDate ? { datePublished: resource.isoDate, dateModified: resource.isoDate } : {}),
    ...(resource.cover ? { image: absoluteUrl(resource.cover.src) } : {}),
    author: { '@type': 'Organization', name: resource.author || SITE.name },
    publisher: { '@type': 'Organization', name: SITE.name },
    mainEntityOfPage: absoluteUrl(path),
  };

  return (
    <SiteLayout>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>
      <Seo
        title={title}
        description={description}
        url={path}
        siteName={SITE.name}
        type="article"
        image={resource.cover ? absoluteUrl(resource.cover.src) : undefined}
      />
      <JsonLd
        data={[
          article,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: resource.title, path },
          ]),
          ...(resource.faq ? [faqSchema(resource.faq)] : []),
        ]}
      />
      <PageHero eyebrow={resource.category} title={resource.title} description={resource.summary} />
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              <ArrowLeft className="h-4 w-4" />
              All posts
            </Link>

            {resource.cover ? (
              <img src={resource.cover.src} alt={resource.cover.alt} width={resource.cover.width} height={resource.cover.height} className="mt-6 w-full rounded-2xl border border-border" />
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {resource.author ? <span className="inline-flex items-center gap-1.5"><UserRound className="h-4 w-4" />{resource.author}</span> : null}
              {resource.date ? <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{resource.date}</span> : null}
              {resource.readTime ? <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{resource.readTime}</span> : null}
            </div>

            {isRich ? (
              <>
                {resource.blocks.map((b, i) => <Block key={i} b={b} />)}

                {resource.faq ? (
                  <section id="faq" className="scroll-mt-28">
                    <h2 className="mt-14 font-display text-3xl font-semibold">Frequently asked questions</h2>
                    <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
                      {resource.faq.map((f) => (
                        <div key={f.question} className="p-6">
                          <h3 className="font-display text-lg font-semibold">{f.question}</h3>
                          <p className="mt-2 text-[16px] leading-7 text-muted-foreground">{f.answer}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                ) : null}

                <div className="mt-12 rounded-2xl bg-navy p-8 text-white">
                  <p className="font-display text-2xl font-semibold">Find out where your claims are leaking</p>
                  <p className="mt-2 max-w-xl text-white/75">Request a free billing audit. We review your denials and underpayments and show you what is fixable.</p>
                  <Link to="/contact" className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground">
                    Request a free billing audit <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                {resource.sources ? (
                  <div className="mt-10">
                    <p className="text-sm font-semibold text-foreground">Sources and further reading</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {resource.sources.map((s) => (
                        <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">{s.label}</a></li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {resource.disclaimer ? <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{resource.disclaimer}</p> : null}

                {related.length ? (
                  <div className="mt-12 border-t border-border pt-8">
                    <p className="font-display text-xl font-semibold">Keep reading</p>
                    <ul className="mt-3 space-y-2">
                      {related.map((r) => (
                        <li key={r.slug}><Link to={`/blog/${r.slug}`} className="font-semibold text-primary underline-offset-4 hover:underline">{r.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </>
            ) : (
              <>
                <p className="mt-6 text-lg leading-relaxed text-foreground">{resource.intro || resource.body}</p>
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
              </>
            )}
          </article>

          <aside className="self-start lg:sticky lg:top-28 lg:col-span-4">
            {toc.length ? (
              <nav aria-label="On this page" className="mb-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">On this page</p>
                <ul className="mt-3 space-y-2">
                  {toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} className="text-sm leading-snug text-muted-foreground hover:text-primary">{t.text}</a></li>
                  ))}
                </ul>
              </nav>
            ) : null}
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Next step</p>
              <h3 className="mt-3 font-display text-2xl font-semibold">Talk through your service line</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {resource.category === 'Billing insights' || isRich
                  ? 'Tell us about your practice and we will show you where revenue is slipping, at no cost.'
                  : `Share how you deliver ${resource.title.toLowerCase()} today. We will map eligibility, auth, claims, and A/R handoffs without obligation.`}
              </p>
              <Link to="/contact" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground">
                Apply for services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={SITE.phoneHref} className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-border text-sm font-semibold">
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}
