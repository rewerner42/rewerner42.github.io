// Turns the build into finished HTML files: one per page and language, plus 404.html and sitemap.xml.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = (...parts) => resolve(root, 'dist', ...parts);

const site = await import(pathToFileURL(dist('ssr', 'entry-server.js')).href);
const { about, common, COMPANY, meta, ORIGIN, PATHS, pick, render, talk, tour } = site;
const template = readFileSync(dist('index.html'), 'utf-8');
const manifest = JSON.parse(readFileSync(dist('.vite', 'manifest.json'), 'utf-8'));

const LANGS = ['de', 'en'];
const HTML_LANG = { de: 'de-DE', en: 'en-US' };
const OG_LOCALE = { de: 'de_DE', en: 'en_US' };
const PORTRAIT = `${ORIGIN}/werner-francis-reineke.jpg`;
const PAGE_FILE = { home: 'Home', talk: 'Talk', resources: 'Resources', guests: 'Guests', about: 'About', tour: 'Tour', imprint: 'Legal', privacy: 'Legal', notFound: 'NotFound' };
const GAMES = ['/foxman/', '/invade/', '/steinschlag/', '/ballwechsel/'];

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('**', '');
const url = (page, lang) => ORIGIN + PATHS[page][lang];

// ---------------------------------------------------------------- structured data
const PERSON = `${ORIGIN}/#person`;
const WEBSITE = `${ORIGIN}/#website`;
const ORGANIZATION = 'https://www.reineke-technik.de/#organization';
const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: COMPANY.street,
  postalCode: '33154',
  addressLocality: 'Salzkotten',
  addressRegion: 'NRW',
  addressCountry: 'DE',
};
const PERSON_WORDS = {
  de: {
    description: 'Geschäftsführer der Reineke Technik GmbH, Speaker und Ansprechpartner für Cybersecurity, IT-Sicherheitsstrategie und NIS-2.',
    jobTitle: 'Geschäftsführer der Reineke Technik GmbH',
    occupation: 'Geschäftsführer',
  },
  en: {
    description: 'Managing Director of Reineke Technik GmbH, speaker, and contact for cybersecurity, IT security strategy, and NIS-2.',
    jobTitle: 'Managing Director of Reineke Technik GmbH',
    occupation: 'Managing Director',
  },
};

const person = (lang) => ({
  '@type': 'Person',
  '@id': PERSON,
  name: 'Werner Francis Reineke',
  givenName: 'Werner Francis',
  familyName: 'Reineke',
  alternateName: ['Werner Reineke'],
  description: PERSON_WORDS[lang].description,
  url: `${ORIGIN}/`,
  mainEntityOfPage: `${ORIGIN}/`,
  image: [PORTRAIT, `${ORIGIN}/wfr_logo/og-image.png`],
  worksFor: { '@id': ORGANIZATION },
  workLocation: { '@type': 'Place', name: 'Salzkotten', address: ADDRESS },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'business',
    email: COMPANY.mail,
    telephone: '+49 5258 987282',
    availableLanguage: ['de', 'en'],
    areaServed: 'DE',
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'DePaul University Jarvis College of Computing and Digital Media' },
    { '@type': 'CollegeOrUniversity', name: 'ETH Zurich' },
  ],
  hasOccupation: [
    { '@type': 'Occupation', name: PERSON_WORDS[lang].occupation, occupationLocation: { '@type': 'City', name: 'Salzkotten' } },
    { '@type': 'Occupation', name: 'Cybersecurity Speaker' },
  ],
  jobTitle: PERSON_WORDS[lang].jobTitle,
  nationality: { '@type': 'Country', name: 'Germany' },
  knowsLanguage: ['de', 'en'],
  sameAs: [
    'https://www.linkedin.com/in/wernerfrancisreineke/',
    'https://www.reineke-technik.de/unternehmen/team/',
    'https://www.wikidata.org/wiki/Q139676500',
  ],
  knowsAbout: ['Cybersecurity', 'IT-Sicherheitsstrategie', 'NIS-2'],
  subjectOf: pick(about, lang).media.list.map((entry) => ({ '@type': 'Article', headline: entry.title, url: entry.href, inLanguage: 'de' })),
});

const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION,
  name: COMPANY.name,
  legalName: COMPANY.name,
  url: 'https://www.reineke-technik.de/',
  logo: `${ORIGIN}/wfr_logo/logo-wfr-master.png`,
  image: `${ORIGIN}/wfr_logo/logo-wfr-master.png`,
  email: COMPANY.mail,
  telephone: '+49 5258 987282',
  address: ADDRESS,
  sameAs: [
    'https://www.linkedin.com/company/reineke-technik/',
    'https://www.instagram.com/reineketechnik/',
    'https://x.com/ReinekeTechnik',
    'https://www.wikidata.org/wiki/Q139678017',
  ],
  founder: { '@id': PERSON },
};

const website = (lang) => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: `${ORIGIN}/`,
  name: 'Werner Francis Reineke',
  inLanguage: HTML_LANG[lang],
  description: meta.home.description[lang],
  publisher: { '@id': PERSON },
});

function webPage(type, page, lang, id, extra) {
  const address = url(page, lang);
  return {
    '@type': type,
    '@id': address + id,
    url: address,
    name: page === 'home' ? 'Werner Francis Reineke' : meta[page].title[lang],
    description: meta[page].description[lang],
    inLanguage: HTML_LANG[lang],
    isPartOf: { '@id': WEBSITE },
    breadcrumb: { '@id': `${address}#breadcrumb` },
    ...extra,
  };
}

function breadcrumb(page, lang) {
  const here = page === 'home' ? { de: 'Profil', en: 'Profile' }[lang] : common.nav[page][lang];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url(page, lang)}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: { de: 'Startseite', en: 'Home' }[lang], item: url('home', lang) },
      { '@type': 'ListItem', position: 2, name: here },
    ],
  };
}

const questions = (lang) => ({
  '@type': 'FAQPage',
  '@id': `${url('talk', lang)}#faq`,
  inLanguage: HTML_LANG[lang],
  mainEntity: pick(talk, lang).faq.list.map((entry) => ({
    '@type': 'Question',
    name: entry.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(entry.a) },
  })),
});

const post = (lang) => ({
  '@type': 'BlogPosting',
  '@id': `${url('tour', lang)}#post`,
  headline: tour.title[lang],
  description: meta.tour.description[lang],
  datePublished: tour.published,
  inLanguage: HTML_LANG[lang],
  image: PORTRAIT,
  author: { '@type': 'Person', '@id': PERSON, name: 'Werner Francis Reineke', url: `${ORIGIN}/` },
  mainEntityOfPage: { '@id': `${url('tour', lang)}#webpage` },
});

const SCHEMAS = {
  home: (lang) => [website(lang), webPage('ProfilePage', 'home', lang, '#profile', { mainEntity: { '@id': PERSON } }), breadcrumb('home', lang), organization, person(lang)],
  talk: (lang) => [webPage('WebPage', 'talk', lang, '#webpage', { about: { '@id': PERSON } }), breadcrumb('talk', lang), questions(lang)],
  resources: (lang) => [webPage('CollectionPage', 'resources', lang, '#webpage'), breadcrumb('resources', lang)],
  guests: (lang) => [webPage('WebPage', 'guests', lang, '#webpage'), breadcrumb('guests', lang)],
  tour: (lang) => [webPage('WebPage', 'tour', lang, '#webpage'), breadcrumb('tour', lang), post(lang)],
  about: (lang) => [webPage('AboutPage', 'about', lang, '#webpage', { mainEntity: { '@id': PERSON } }), breadcrumb('about', lang), organization, person(lang)],
};

// ---------------------------------------------------------------- head
/** GitHub Pages cannot send headers, so the content policy travels in the page. Everything comes from this site, except the ticker's headlines. */
const POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://www.reineke-technik.de",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const NO_SCRIPT = '.menu-button,.plus{display:none!important}.nav{display:flex!important}.faq-answer,.group-items{display:revert!important}.group-summary{display:none!important}';

function preloads(page) {
  const file = (ending) => Object.values(manifest).find((entry) => entry.src?.endsWith(ending)).file;
  const chunk = manifest[`src/pages/${PAGE_FILE[page]}.jsx`];
  const scripts = [chunk.file, ...(chunk.imports ?? []).map((key) => manifest[key].file)].filter((name) => !template.includes(name));
  return [
    `<link rel="preload" href="/${file('archivo-latin-wdth-normal.woff2')}" as="font" type="font/woff2" crossorigin />`,
    ...scripts.map((name) => `<link rel="modulepreload" crossorigin href="/${name}" />`),
  ];
}

function head(page, lang) {
  const title = escapeHtml(meta[page].title[lang]);
  const description = escapeHtml(meta[page].description[lang]);
  const alt = escapeHtml(common.portraitAlt[lang]);
  const lines = [
    `<meta http-equiv="Content-Security-Policy" content="${POLICY}" />`,
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="author" content="Werner Francis Reineke" />`,
  ];
  if (page === 'notFound') {
    lines.push('<meta name="robots" content="noindex" />');
  } else {
    lines.push(
      `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />`,
      `<meta property="og:type" content="${page === 'tour' ? 'article' : 'website'}" />`,
      `<meta property="og:site_name" content="Werner Francis Reineke" />`,
      `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
      `<meta property="og:locale:alternate" content="${OG_LOCALE[lang === 'de' ? 'en' : 'de']}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url(page, lang)}" />`,
      `<meta property="og:image" content="${PORTRAIT}" />`,
      `<meta property="og:image:alt" content="${alt}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${PORTRAIT}" />`,
      `<meta name="twitter:image:alt" content="${alt}" />`,
      `<link rel="canonical" href="${url(page, lang)}" />`,
      `<link rel="alternate" hreflang="de" href="${url(page, 'de')}" />`,
      `<link rel="alternate" hreflang="en" href="${url(page, 'en')}" />`,
      `<link rel="alternate" hreflang="x-default" href="${url(page, 'de')}" />`,
    );
  }
  lines.push(...preloads(page), `<noscript><style>${NO_SCRIPT}</style></noscript>`);
  const graph = SCHEMAS[page]?.(lang);
  if (graph) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json">${json}</script>`);
  }
  return lines.join('\n    ');
}

// ---------------------------------------------------------------- files
function write(page, lang, file) {
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace('<!--seo-head-->', () => head(page, lang))
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${page}" data-lang="${lang}">${render(page, lang)}</div>`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf-8');
  console.log(`${file.slice(root.length + 1)} (${Math.round(html.length / 1024)} KB)`);
}

for (const page of Object.keys(PATHS)) {
  for (const lang of LANGS) write(page, lang, dist(`.${PATHS[page][lang]}`, 'index.html'));
}
write('notFound', 'de', dist('404.html'));

/** Day of the last change to these paths, so the sitemap only moves when the content does. */
function changed(...paths) {
  try {
    const day = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { cwd: root, encoding: 'utf-8' }).trim();
    if (day) return day;
  } catch {
    // no git here: use today
  }
  return new Date().toISOString().slice(0, 10);
}

const image = `
    <image:image>
      <image:loc>${PORTRAIT}</image:loc>
    </image:image>`;
const entries = ['home', 'talk', 'resources', 'guests', 'about', 'tour'].flatMap((page) =>
  LANGS.map(
    (lang) => `
  <url>
    <loc>${url(page, lang)}</loc>
    <lastmod>${changed('src')}</lastmod>
    <xhtml:link rel="alternate" hreflang="de" href="${url(page, 'de')}" />
    <xhtml:link rel="alternate" hreflang="en" href="${url(page, 'en')}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(page, 'de')}" />${page === 'home' || page === 'about' ? image : ''}
  </url>`,
  ),
);
const games = GAMES.map(
  (path) => `
  <url>
    <loc>${ORIGIN}${path}</loc>
    <lastmod>${changed(`public${path}`)}</lastmod>
  </url>`,
);
writeFileSync(
  dist('sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${[...entries, ...games].join('')}
</urlset>
`,
);

rmSync(dist('ssr'), { recursive: true, force: true });
rmSync(dist('.vite'), { recursive: true, force: true });
