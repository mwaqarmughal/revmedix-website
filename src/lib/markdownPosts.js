// Turns the Markdown files in src/content/blog into blog posts.
// To add a post, add a new .md file in src/content/blog. No code changes are needed.
// Images go in src/assets/blog-images and are referenced by file name.

const files = import.meta.glob('/src/content/blog/*.md', { query: '?raw', import: 'default', eager: true });
const images = import.meta.glob('/src/assets/blog-images/*.{png,jpg,jpeg,webp,svg,gif}', {
  query: '?url',
  import: 'default',
  eager: true,
});

const imageUrl = {};
Object.entries(images).forEach(([path, url]) => {
  imageUrl[path.split('/').pop()] = url;
});

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function prettyDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return iso || '';
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}

function splitFrontmatter(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  m[1].split('\n').forEach((line) => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  });
  return { meta, body: m[2] };
}

const bullet = /^\s*[-*]\s+(.*)$/;
const numbered = /^\s*\d+\.\s+(.*)$/;

function parseBlocks(body) {
  const lines = body.split('\n');
  const blocks = [];
  const faq = [];
  const sources = [];
  let disclaimer = '';
  let mode = 'body';
  let question = null;
  let i = 0;

  const flushParagraph = (buf) => {
    const text = buf.join(' ').trim();
    if (!text) return;
    if (mode === 'faq') {
      if (question) faq.push({ question, answer: text });
      question = null;
    } else {
      blocks.push({ type: 'p', text });
    }
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }

    // Callout style blocks
    const fence = /^:::(\w+)\s*(.*)$/.exec(line);
    if (fence) {
      const [, kind, title] = fence;
      const inner = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ':::') { inner.push(lines[i]); i += 1; }
      i += 1;
      const items = inner.map((l) => bullet.exec(l)).filter(Boolean).map((m) => m[1].trim());
      const text = inner.filter((l) => l.trim() && !bullet.test(l)).join(' ').trim();
      if (kind === 'pain') blocks.push({ type: 'callout', tone: 'pain', title, items });
      else if (kind === 'warn') blocks.push({ type: 'callout', tone: 'warn', title, text });
      else if (kind === 'checklist') blocks.push({ type: 'checklist', title, items });
      else if (kind === 'disclaimer') disclaimer = text;
      continue;
    }

    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      if (/^frequently asked questions$/i.test(text)) { mode = 'faq'; question = null; }
      else if (/^sources/i.test(text)) { mode = 'sources'; }
      else { mode = 'body'; blocks.push({ type: 'h2', text }); }
      i += 1; continue;
    }

    if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      if (mode === 'faq') question = text; else blocks.push({ type: 'h3', text });
      i += 1; continue;
    }

    // Image with optional italic caption on the next line
    const img = /^!\[(.*?)\]\((.*?)\)\s*$/.exec(line);
    if (img) {
      let caption = '';
      const next = lines[i + 1] || '';
      if (/^\*[^*].*\*\s*$/.test(next)) caption = next.trim().slice(1, -1);
      const file = img[2].split('/').pop();
      blocks.push({ type: 'image', src: imageUrl[file] || img[2], alt: img[1], caption });
      i += caption ? 2 : 1;
      continue;
    }

    // Table
    if (line.trim().startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i]); i += 1; }
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const [head, , ...rest] = rows;
      blocks.push({ type: 'table', headers: cells(head), rows: rest.map(cells) });
      continue;
    }

    // Lists
    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const re = ordered ? numbered : bullet;
      const items = [];
      while (i < lines.length && re.test(lines[i])) { items.push(re.exec(lines[i])[1].trim()); i += 1; }
      if (mode === 'sources') {
        items.forEach((t) => {
          const m = /^\[(.*?)\]\((.*?)\)/.exec(t);
          if (m) sources.push({ label: m[1], url: m[2] });
        });
      } else {
        blocks.push({ type: ordered ? 'ol' : 'ul', items });
      }
      continue;
    }

    // Paragraph
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |:::|!\[|\||\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) { buf.push(lines[i].trim()); i += 1; }
    if (!buf.length) { i += 1; continue; }
    flushParagraph(buf);
  }
  return { blocks, faq, sources, disclaimer };
}

const countWords = (o) => {
  if (typeof o === 'string') return o.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(o)) return o.reduce((n, x) => n + countWords(x), 0);
  if (o && typeof o === 'object') return Object.entries(o).reduce((n, [k, v]) => (['type', 'src', 'tone'].includes(k) ? n : n + countWords(v)), 0);
  return 0;
};

function toPost(path, raw) {
  const { meta, body } = splitFrontmatter(raw);
  const { blocks, faq, sources, disclaimer } = parseBlocks(body);
  const slug = meta.slug || path.split('/').pop().replace(/\.md$/, '');
  const words = countWords(blocks) + countWords(faq);
  const h2s = blocks.filter((b) => b.type === 'h2').map((b) => b.text);
  const post = {
    slug,
    title: meta.title || slug,
    metaTitle: meta.metaTitle || undefined,
    metaDescription: meta.metaDescription || undefined,
    category: meta.category || 'Billing insights',
    date: prettyDate(meta.date),
    isoDate: meta.date,
    readTime: `${Math.max(3, Math.round(words / 200))} min read`,
    author: meta.author || 'RevMedix Solutions billing team',
    summary: meta.summary || '',
    body: meta.summary || '',
    highlights: meta.highlights ? meta.highlights.split('|').map((s) => s.trim()).filter(Boolean) : h2s.slice(0, 3),
    related: meta.related ? meta.related.split(',').map((s) => s.trim()).filter(Boolean) : undefined,
    blocks,
    faq: faq.length ? faq : undefined,
    sources: sources.length ? sources : undefined,
    disclaimer: disclaimer || undefined,
  };
  if (meta.cover) {
    post.cover = { src: imageUrl[meta.cover] || meta.cover, alt: meta.coverAlt || post.title, width: 1200, height: 630 };
  }
  return post;
}

export const markdownPosts = Object.entries(files)
  .map(([path, raw]) => toPost(path, raw))
  .sort((a, b) => String(b.isoDate).localeCompare(String(a.isoDate)));
