import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);

const dataPath = path.join(appRoot, 'blog', 'articles.json');
const outputDir = path.join(appRoot, 'public', 'blog');
const sitemapPath = path.join(appRoot, 'public', 'sitemap.xml');

const baseUrl = 'https://petermandk.github.io/Kozmetika-elite/';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function readJson(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text);
}

function validateArticle(article, slugs) {
  if (!article || typeof article !== 'object') {
    throw new Error('Invalid article object');
  }

  const required = [
    'slug',
    'title',
    'description',
    'intro',
    'relatedService',
    'relatedServiceTitle'
  ];

  for (const field of required) {
    if (
      typeof article[field] !== 'string' ||
      !article[field].trim()
    ) {
      throw new Error(`Missing ${field} in article`);
    }
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error(`Invalid slug: ${article.slug}`);
  }

  if (slugs.has(article.slug)) {
    throw new Error(`Duplicate slug: ${article.slug}`);
  }

  slugs.add(article.slug);

  if (
    !Array.isArray(article.sections) ||
    article.sections.length === 0
  ) {
    throw new Error(`Missing sections: ${article.slug}`);
  }

  for (const section of article.sections) {
    if (
      typeof section.heading !== 'string' ||
      typeof section.text !== 'string' ||
      !section.heading.trim() ||
      !section.text.trim()
    ) {
      throw new Error(`Invalid section: ${article.slug}`);
    }
  }

  if (
    !/^\.\.\/sluzby\/[a-z0-9-]+\.html$/.test(
      article.relatedService
    )
  ) {
    throw new Error(
      `Invalid related service: ${article.slug}`
    );
  }

  const serviceFile = path.resolve(
    outputDir,
    article.relatedService
  );

  if (!fs.existsSync(serviceFile)) {
    throw new Error(
      `Related service does not exist: ${article.relatedService}`
    );
  }
}

function renderArticle(article) {
  const url = `${baseUrl}blog/${article.slug}.html`;

  const title = escapeHtml(article.title);
  const description = escapeHtml(article.description);
  const intro = escapeHtml(article.intro);

  const sections = article.sections.map(section => `
    <section>
      <h2>${escapeHtml(section.heading)}</h2>
      <p>${escapeHtml(section.text)}</p>
    </section>
  `).join('\n');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    inLanguage: 'sk',
    mainEntityOfPage: url,
    author: {
      '@type': 'Organization',
      name: 'Kozmetika Elite'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Kozmetika Elite'
    }
  };

  const schemaJson = JSON.stringify(schema).replaceAll('<', '\\u003c');

  return `<!doctype html>
<html lang="sk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>${title} | Kozmetika Elite</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="index, follow">

  <link rel="canonical" href="${url}">
  <link rel="stylesheet" href="blog.css">

  <meta property="og:type" content="article">
  <meta property="og:locale" content="sk_SK">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">

  <script type="application/ld+json">${schemaJson}</script>
</head>

<body>
  <nav class="article-nav" aria-label="Navigácia článku">
    <a href="../" aria-label="Kozmetika Elite - domov">
      <img src="../images/logo.svg" alt="Kozmetika Elite">
    </a>

    <a href="../#blog">SPÄŤ NA PORADŇU</a>
  </nav>

  <main>
    <article class="article-wrap">
      <span class="eyebrow">PORADŇA KRÁSY</span>

      <h1>${title}</h1>

      <p class="intro">${intro}</p>

      ${sections}

      <div class="article-related">
        <p>
          Súvisiace ošetrenie:
          <a href="${escapeHtml(article.relatedService)}">
            ${escapeHtml(article.relatedServiceTitle)}
          </a>
        </p>
      </div>

      <a class="article-cta" href="../#contact">
        KONTAKTUJTE NÁS
      </a>
    </article>
  </main>

  <footer class="article-footer">
    © Kozmetika Elite. Všetky práva vyhradené.
  </footer>
</body>
</html>
`;
}

function updateSitemap(articles) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8')
    .replace(/^\uFEFF/, '');

  if (!sitemap.includes('</urlset>')) {
    throw new Error('Invalid sitemap.xml');
  }

  const withoutBlog = sitemap.replace(
    /<url>\s*<loc>https:\/\/petermandk\.github\.io\/Kozmetika-elite\/blog\/[^<]+<\/loc>\s*<\/url>\s*/g,
    ''
  );

  const entries = articles.map(article => {
    const url = `${baseUrl}blog/${article.slug}.html`;
    return `  <url><loc>${url}</loc></url>`;
  }).join('\n');

  return withoutBlog.replace(
    '</urlset>',
    `${entries}\n</urlset>`
  );
}

function updateHomeCards(articles) { const p = path.join(appRoot, "src", "app", "app.html"); const html = fs.readFileSync(p, "utf8"); const re = /(<div class="blog-grid blog-carousel-track"[^>]*>)([\s\S]*?)(<\/div>)/g; const matches = [...html.matchAll(re)]; if (matches.length !== 1) throw new Error("Expected exactly one blog-grid in app.html"); const cards = articles.map(a => `<article class="blog-card"><span>PORADŇA KRÁSY</span><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.description)}</p><a href="blog/${a.slug}.html">ČÍTAŤ ČLÁNOK →</a></article>`).join("\n"); const updated = html.replace(re, (_m, start, _old, end) => `${start}\n${cards}\n${end}`); fs.writeFileSync(p, updated, "utf8"); }

function main() {
  const articles = readJson(dataPath);

  if (!Array.isArray(articles) || articles.length === 0) {
    throw new Error('articles.json must contain articles');
  }

  const slugs = new Set();

  for (const article of articles) {
    validateArticle(article, slugs);
  }

  const generated = articles.map(article => ({
    file: path.join(outputDir, `${article.slug}.html`),
    html: renderArticle(article)
  }));

  const sitemap = updateSitemap(articles);

  fs.mkdirSync(outputDir, { recursive: true });

  for (const item of generated) {
    fs.writeFileSync(item.file, item.html, 'utf8');
  }

  fs.writeFileSync(sitemapPath, sitemap, 'utf8');
  updateHomeCards(articles);

  console.log(
    `SUCCESS: Generated ${articles.length} blog articles and updated sitemap.`
  );
}

try {
  main();
} catch (error) {
  console.error(`FAILED: ${error.message}`);
  process.exitCode = 1;
}

