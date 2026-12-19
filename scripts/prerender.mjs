// Runs after "vite build". Writes a real HTML file for every page with its own title,
// description, share image, structured data and readable text, so search engines and
// AI tools can read the site without running JavaScript. Also writes sitemap.xml and llms.txt.
// If anything goes wrong the build still succeeds and the normal site keeps working.
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ORIGIN = 'https://revmedixsolutions.com';
const TODAY = new Date().toISOString().slice(0, 10);
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const trunc = (s, n = 160) => (s.length > n ? `${s.slice(0, n - 3).trim()}...` : s);

const assetFiles = fs.existsSync(path.join(dist, 'assets')) ? fs.readdirSync(path.join(dist, 'assets')) : [];
function finalUrl(src) {
  if (!src) return src;
  if (/^https?:/.test(src)) return src;
  const clean = src.split('?')[0];
  if (clean.startsWith('/src/assets/')) {
    const base = path.basename(clean);
    const ext = path.extname(base);
    const name = base.slice(0, -ext.length).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`^${name}-[A-Za-z0-9_-]{6,}${ext.replace('.', '\\.')}$`);
    const hit = assetFiles.find((f) => re.test(f));
    return hit ? `/assets/${hit}` : clean;
  }
  return clean;
}
const absolute = (p) => (/^https?:/.test(p) ? p : `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`);

function blocksHtml(blocks = []) {
  return blocks.map((b) => {
    switch (b.type) {
      case 'p': return `<p>${esc(b.text)}</p>`;
      case 'h2': return `<h2>${esc(b.text)}</h2>`;
      case 'h3': return `<h3>${esc(b.text)}</h3>`;
      case 'ul': return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
      case 'ol': return `<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>`;
      case 'image': return `<figure><img src="${esc(finalUrl(b.src))}" alt="${esc(b.alt)}" loading="lazy" />${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
      case 'callout': return `<aside><h3>${esc(b.title)}</h3>${b.text ? `<p>${esc(b.text)}</p>` : ''}${b.items ? `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}</aside>`;
      case 'checklist': return `<div><h3>${esc(b.title)}</h3><ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`;
      case 'table': return `<table><thead><tr>${b.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      default: return '';
    }
  }).join('\n');
}

async function main() {
  if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('dist/index.html not found');
  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

  const vite = await createServer({
    root, appType: 'custom', logLevel: 'silent',
    server: { middlewareMode: true },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  let data; let seo;
  try {
    data = await vite.ssrLoadModule('/src/lib/siteData.js');
    seo = await vite.ssrLoadModule('/src/lib/seo.js');
  } finally {
    await vite.close();
  }
  const { SITE, SERVICES, RESOURCES, FAQS, CAREERS, PROCESS_STEPS, DIFFERENTIATORS, EXPERTISE } = data;
  const PS = seo.PAGE_SEO;

  const NAV = [['Home', '/'], ['Services', '/services'], ['Blog', '/blog'], ['About', '/about'], ['Process', '/process'], ['Careers', '/careers'], ['Contact', '/contact']];
  const shell = (bodyHtml) => `<div class="seo-shell"><header><a href="/">${esc(SITE.name)}</a><nav>${NAV.map(([l, h]) => `<a href="${h}">${l}</a>`).join(' ')}</nav></header><main>${bodyHtml}</main><footer><p>${esc(SITE.name)}. ${esc(SITE.tagline)}</p><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a>. Phone <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>.</p><h2>Services</h2><ul>${SERVICES.map((s) => `<li><a href="/services/${s.slug}">${esc(s.title)}</a></li>`).join('')}</ul><h2>Latest guides</h2><ul>${RESOURCES.slice(0, 6).map((r) => `<li><a href="/blog/${r.slug}">${esc(r.title)}</a></li>`).join('')}</ul></footer></div>`;

  const org = seo.organizationSchema();
  const crumbs = (items) => seo.breadcrumbSchema(items);
  const routes = [];

  routes.push({ path: '/', title: PS.home.title, description: PS.home.description,
    ld: [org, seo.professionalServiceSchema(), seo.websiteSchema(), seo.webPageSchema({ title: PS.home.title, description: PS.home.description, path: '/' }), seo.faqSchema(FAQS)],
    body: `<h1>Stop Losing Revenue to Billing Problems</h1><p>${esc(PS.home.description)}</p><h2>Our services</h2><ul>${SERVICES.map((s) => `<li><a href="/services/${s.slug}">${esc(s.title)}</a>. ${esc(s.summary)}</li>`).join('')}</ul><h2>Why practices choose RevMedix</h2><ul>${DIFFERENTIATORS.map((d) => `<li><strong>${esc(d.title)}</strong> ${esc(d.description)}</li>`).join('')}</ul><h2>Frequently asked questions</h2>${FAQS.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}<h2>From the blog</h2><ul>${RESOURCES.slice(0, 6).map((r) => `<li><a href="/blog/${r.slug}">${esc(r.title)}</a>. ${esc(r.summary)}</li>`).join('')}</ul>` });

  routes.push({ path: '/services', title: PS.services.title, description: PS.services.description,
    ld: [seo.webPageSchema({ title: PS.services.title, description: PS.services.description, path: '/services' }), crumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])],
    body: `<h1>Behavioral health billing services</h1><p>${esc(PS.services.description)}</p><ul>${SERVICES.map((s) => `<li><h2><a href="/services/${s.slug}">${esc(s.title)}</a></h2><p>${esc(s.description || s.summary)}</p></li>`).join('')}</ul>` });

  SERVICES.forEach((s) => {
    const title = `${s.title} | Behavioral Health Billing | RevMedix`;
    const description = trunc(`${s.summary} Partner with RevMedix for specialty behavioral health RCM.`);
    routes.push({ path: `/services/${s.slug}`, title, description,
      ld: [seo.serviceSchema(s), crumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.title, path: `/services/${s.slug}` }])],
      body: `<h1>${esc(s.title)}</h1><p>${esc(s.description || s.summary)}</p>${s.includes ? `<h2>What is included</h2><ul>${s.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}${s.painPoints ? `<h2>Problems we solve</h2><ul>${s.painPoints.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}` });
  });

  routes.push({ path: '/blog', title: PS.resources.title, description: PS.resources.description,
    ld: [seo.webPageSchema({ title: PS.resources.title, description: PS.resources.description, path: '/blog', type: 'CollectionPage' }), crumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])],
    body: `<h1>Behavioral health billing insights</h1><p>${esc(PS.resources.description)}</p><ul>${RESOURCES.map((r) => `<li><h2><a href="/blog/${r.slug}">${esc(r.title)}</a></h2><p>${esc(r.summary)}</p></li>`).join('')}</ul>` });

  RESOURCES.forEach((r) => {
    const title = r.metaTitle || (r.category === 'Billing insights' ? `${r.title} | RevMedix Solutions` : `${r.title} Billing Guide | RevMedix Solutions`);
    const description = r.metaDescription || trunc(`${r.summary} Get specialty billing support from RevMedix.`);
    const p = `/blog/${r.slug}`;
    const image = r.cover ? absolute(finalUrl(r.cover.src)) : undefined;
    const article = { ...seo.webPageSchema({ title, description, path: p, type: 'Article' }), headline: r.title,
      ...(r.isoDate ? { datePublished: r.isoDate, dateModified: r.isoDate } : {}), ...(image ? { image } : {}),
      author: { '@type': 'Organization', name: r.author || SITE.name }, publisher: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: absolute(p) };
    const faq = (r.faq || []).length ? `<h2>Frequently asked questions</h2>${r.faq.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}` : '';
    const content = Array.isArray(r.blocks)
      ? blocksHtml(r.blocks)
      : `<p>${esc(r.intro || r.body || r.summary)}</p>${(r.sections || []).map((s) => `<h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p>`).join('')}${r.closing ? `<p>${esc(r.closing)}</p>` : ''}${r.highlights && !r.sections ? `<h2>Key takeaways</h2><ul>${r.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}`;
    routes.push({ path: p, title, description, image, type: 'article', lastmod: r.isoDate,
      ld: [article, crumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: r.title, path: p }]), ...((r.faq || []).length ? [seo.faqSchema(r.faq)] : [])],
      body: `<p><a href="/blog">All posts</a></p><h1>${esc(r.title)}</h1><p>${esc([r.author, r.date, r.readTime].filter(Boolean).join(' . '))}</p>${content}${faq}` });
  });

  routes.push({ path: '/about', title: PS.about.title, description: PS.about.description,
    ld: [seo.webPageSchema({ title: PS.about.title, description: PS.about.description, path: '/about' }), crumbs([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
    body: `<h1>About RevMedix Solutions</h1><p>${esc(PS.about.description)}</p><h2>Expertise</h2><ul>${(EXPERTISE || []).map((e) => `<li>${esc(typeof e === 'string' ? e : e.title || '')}</li>`).join('')}</ul><h2>What sets us apart</h2><ul>${DIFFERENTIATORS.map((d) => `<li><strong>${esc(d.title)}</strong> ${esc(d.description)}</li>`).join('')}</ul>` });
  routes.push({ path: '/process', title: PS.process.title, description: PS.process.description,
    ld: [seo.webPageSchema({ title: PS.process.title, description: PS.process.description, path: '/process' }), crumbs([{ name: 'Home', path: '/' }, { name: 'Process', path: '/process' }])],
    body: `<h1>How RevMedix works</h1><p>${esc(PS.process.description)}</p><ol>${PROCESS_STEPS.map((s) => `<li><strong>${esc(s.title)}</strong> ${esc(s.description)}</li>`).join('')}</ol>` });
  routes.push({ path: '/careers', title: PS.careers.title, description: PS.careers.description,
    ld: [seo.webPageSchema({ title: PS.careers.title, description: PS.careers.description, path: '/careers' }), crumbs([{ name: 'Home', path: '/' }, { name: 'Careers', path: '/careers' }])],
    body: `<h1>Careers at RevMedix</h1><p>${esc(PS.careers.description)}</p>${CAREERS.map((c) => `<h2>${esc(c.title)}</h2><p>${esc(c.summary)}</p><ul>${c.requirements.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>`).join('')}` });
  routes.push({ path: '/contact', title: PS.contact.title, description: PS.contact.description,
    ld: [seo.contactPageSchema(), crumbs([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])],
    body: `<h1>Contact RevMedix and request a free revenue audit</h1><p>${esc(PS.contact.description)}</p><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a>. Phone <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>. ${esc(SITE.hours)}.</p>` });

  const css = '<style data-seo-shell>.seo-shell{font-family:system-ui,sans-serif;max-width:860px;margin:0 auto;padding:24px;color:#1d3347;line-height:1.6}.seo-shell header{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;margin-bottom:24px}.seo-shell a{color:#1f78b4}.seo-shell table{border-collapse:collapse;width:100%}.seo-shell td,.seo-shell th{border:1px solid #d5e3ee;padding:6px 8px;text-align:left}.seo-shell img{max-width:100%;height:auto}</style>';

  let written = 0;
  for (const r of routes) {
    const url = absolute(r.path);
    const img = r.image || absolute('/logo.jpg');
    const tag = (s) => s.replace(/^<(\w+)/, '<$1 data-react-helmet="true"');
    const extra = [
      css,
      tag(`<link rel="canonical" href="${esc(url)}" />`),
      tag('<meta name="robots" content="index, follow" />'),
      tag(`<meta property="og:site_name" content="${esc(SITE.name)}" />`),
      tag(`<meta property="og:type" content="${r.type || 'website'}" />`),
      tag(`<meta property="og:title" content="${esc(r.title)}" />`),
      tag(`<meta property="og:description" content="${esc(r.description)}" />`),
      tag(`<meta property="og:url" content="${esc(url)}" />`),
      tag(`<meta property="og:image" content="${esc(img)}" />`),
      tag('<meta name="twitter:card" content="summary_large_image" />'),
      tag(`<meta name="twitter:title" content="${esc(r.title)}" />`),
      tag(`<meta name="twitter:description" content="${esc(r.description)}" />`),
      tag(`<meta name="twitter:image" content="${esc(img)}" />`),
      ...r.ld.map((o) => tag(`<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)),
    ].join('\n');
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
      .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(r.description)}" data-react-helmet="true" />`)
      .replace('</head>', `${extra}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${shell(r.body)}</div>`);
    const file = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    written += 1;
  }

  // sitemap
  const urls = routes.map((r) => `  <url><loc>${absolute(r.path)}</loc><lastmod>${r.lastmod || TODAY}</lastmod></url>`).join('\n');
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

  // llms.txt for AI tools
  const line = (r) => `- [${r.title}](${absolute(r.path)}): ${r.description}`;
  fs.writeFileSync(path.join(dist, 'llms.txt'), `# ${SITE.name}\n\n> Specialty medical billing and revenue cycle management for behavioral health providers, including therapy, psychiatry, TMS, SPRAVATO and substance use programs. Contact ${SITE.email} or ${SITE.phoneDisplay}.\n\n## Pages\n${routes.filter((r) => !r.path.startsWith('/blog/') && !r.path.startsWith('/services/')).map(line).join('\n')}\n\n## Services\n${routes.filter((r) => r.path.startsWith('/services/')).map(line).join('\n')}\n\n## Blog\n${routes.filter((r) => r.path.startsWith('/blog/')).map(line).join('\n')}\n`);

  console.log(`Prerendered ${written} pages, sitemap.xml and llms.txt`);
}

main().catch((err) => {
  console.warn('Prerender skipped, the site still works:', err && err.message ? err.message : err);
  process.exit(0);
});
