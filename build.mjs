import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import c from './site.config.mjs';
import { tanker } from './src/tanker.mjs';
import { pages, industries, faqs, factor } from './src/content.mjs';

const site = c.siteUrl.trim().replace(/\/+$/, '');
if (site && !/^https:\/\/[^/]+$/.test(site)) throw new Error('siteUrl must look like https://www.yourdomain.com');
const live = !!site;
const abs = (p) => site + p;
const css = fs.readFileSync('src/styles.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\r?\n\s*/g, '');
const js = fs.readFileSync('src/app.js');
const v = crypto.createHash('md5').update(js).digest('hex').slice(0, 8);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const tel = `tel:+91${c.phone}`;
const phone = `+91 ${c.phone.slice(0, 5)} ${c.phone.slice(5)}`;
const wa = `https://wa.me/91${c.whatsapp}?text=${encodeURIComponent('Hello, I need a quote for sulphuric acid supply.')}`;
const addr = `${c.address.street}, ${c.address.city}, ${c.address.state} ${c.address.pin}`;
const today = new Date().toISOString().slice(0, 10);

/* ---------- structured data ---------- */
const bizRef = { '@id': abs('/#business') };
const org = {
  '@type': 'LocalBusiness', ...bizRef, name: c.name, url: abs('/'),
  logo: abs('/img/icon-512.png'), image: abs('/img/og.png'), telephone: `+91${c.phone}`, email: c.email, taxID: c.gstin,
  description: 'Kanpur-based bulk supplier of sulphuric spent acid 75% and sulphuric acid 98% for industrial units.',
  address: { '@type': 'PostalAddress', streetAddress: c.address.street, addressLocality: c.address.city, addressRegion: c.address.state, postalCode: c.address.pin, addressCountry: 'IN' },
  knowsAbout: ['Sulphuric acid', 'Spent sulphuric acid', 'Bulk acid tanker supply'],
  ...(c.profiles.length ? { sameAs: c.profiles } : {}),
};
const breadcrumbs = (crumbs) => ({ '@type': 'BreadcrumbList', itemListElement: [['/', 'Home'], ...crumbs].map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) });

/* ---------- shared layout ---------- */
const mainNav = [['/spent-sulphuric-acid-75/', 'Spent acid 75%'], ['/sulphuric-acid-98/', 'Sulphuric acid 98%'], ['/industries/', 'Industries'], ['/about/', 'About'], ['/contact/', 'Contact']];
const link = (cur) => ([h, l]) => `<li><a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${l}</a></li>`;
const brand = (alt, lazy = '') => `<a class="brand" href="/"><img src="/img/mjd-logo.webp" width="62" height="42" alt="${alt}"${lazy}><span>Maa Jungli Devi<small>Enterprises</small></span></a>`;

function layout({ path: p, title, desc, graph = [], crumbs = [], main, noindex }) {
  const index = live && !noindex;
  const ld = { '@context': 'https://schema.org', '@graph': [org, ...graph, ...(crumbs.length ? [breadcrumbs(crumbs)] : [])] };
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${index ? 'index,follow,max-image-preview:large' : 'noindex'}">
${index ? `<link rel="canonical" href="${abs(p)}">
<meta property="og:url" content="${abs(p)}"><meta property="og:image" content="${abs('/img/og.png')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(c.name)}, bulk sulphuric acid supplier in Kanpur">` : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(c.name)}"><meta property="og:locale" content="en_IN"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta name="twitter:card" content="summary_large_image">
${c.googleVerification ? `<meta name="google-site-verification" content="${esc(c.googleVerification)}">` : ''}${c.bingVerification ? `<meta name="msvalidate.01" content="${esc(c.bingVerification)}">` : ''}
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" type="image/png" sizes="48x48" href="/img/icon-48.png"><link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png"><link rel="apple-touch-icon" href="/img/icon-180.png"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#0b1620">
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/text.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.className='js'</script>
<style>${css}</style>
${noindex ? '' : `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`}
<script src="/app.js?v=${v}" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">${brand('MJD logo')}
<nav class="main-nav" id="nav" aria-label="Main"><ul>${mainNav.map(link(p)).join('')}</ul></nav>
<a class="btn solid call-top" href="${tel}">Call ${phone}</a><button class="btn menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></header>
${crumbs.length ? `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${crumbs.map(([h, n], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${h}">${n}</a></li>`)).join('')}</ol></nav>` : ''}
<main id="main">${main}</main>
<footer><div class="wrap"><div class="foot">
<div>${brand('', ' loading="lazy"')}<p style="margin-top:1rem;max-width:22em">Bulk supplier of sulphuric spent acid 75% and sulphuric acid 98%, based in Kanpur.</p></div>
<div><h2>Products</h2><ul>${[...prodRows, ['/#calculator', 'Acid calculator']].map(link()).join('')}</ul></div>
<div><h2>Industries</h2><ul>${indRows.map(link()).join('')}</ul></div>
<div><h2>Contact</h2><ul><li><a href="${tel}">${phone}</a></li><li><a href="mailto:${c.email}" style="overflow-wrap:anywhere">${c.email}</a></li><li style="padding-top:.3rem">${addr}</li></ul></div></div>
<p class="legal">© ${new Date().getFullYear()} ${c.name}. GSTIN ${c.gstin}.</p></div></footer>
<div class="dock"><a class="btn" href="${tel}">Call</a><a class="btn solid" href="${wa}" target="_blank" rel="noopener">WhatsApp</a></div>
</body></html>`;
}

/* ---------- components ---------- */
const prodRows = pages.slice(0, 3).map((x) => [x.path, x.nav]);
const indRows = industries.map((i) => [`/industries/${i.slug}/`, i.name]);
const list = (h, rows) => `<h2>${h}</h2><ul>${rows.map(link()).join('')}</ul>`;

const enquiry = (h = 'h2') => `<section class="enquire" id="enquiry-section"><div class="wrap split"><div><${h}>Tell us what you need</${h}><p style="margin-top:1rem">Give us the quantity and delivery location to start. You can also call or write directly.</p>
<dl class="contact-list"><dt>Phone</dt><dd><a href="${tel}">${phone}</a></dd><dt>Email</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd><dt>Proprietor</dt><dd>${c.proprietor}</dd><dt>Address</dt><dd>${addr}</dd></dl></div>
<form class="form" id="enquiry" action="mailto:${c.email}" method="post" enctype="text/plain" data-wa="91${c.whatsapp}" data-email="${c.email}" novalidate>
<div class="field"><label for="f-p">Product</label><select id="f-p" name="product"><option>Sulphuric spent acid 75%</option><option>Sulphuric acid 98%</option><option>Both products</option><option>Not sure yet</option></select></div>
<div class="two"><div class="field"><label for="f-q">Quantity</label><input id="f-q" name="quantity" placeholder="100 MT per month" required></div><div class="field"><label for="f-l">Delivery location</label><input id="f-l" name="location" placeholder="City or plant address" required></div></div>
<div class="two"><div class="field"><label for="f-u">Used for (optional)</label><input id="f-u" name="use" placeholder="Alum, SSP, zinc…"></div><div class="field"><label for="f-c">Company name (optional)</label><input id="f-c" name="company" autocomplete="organization"></div></div>
<div class="field"><label for="f-d">Specification or other details (optional)</label><textarea id="f-d" name="details" rows="3"></textarea></div>
<div class="actions"><button class="btn solid" value="whatsapp">Send on WhatsApp</button><button class="btn" value="email">Send by email</button></div>
<p class="err" role="alert"></p><p class="note">This opens WhatsApp or your email app with the message written for you. Nothing is stored on this website.</p></form></div></section>`;

const indList = `<ul class="ind">${industries.map((i) => `<li><a href="/industries/${i.slug}/"><strong>${i.name}</strong><span>${i.short}</span><em aria-hidden="true">${i.formula}</em></a></li>`).join('')}</ul>`;
const opt = (f, label, tonnes) => `<option value="${f}" data-label="${tonnes}">${label}</option>`;

const calculator = `<section class="section" id="calculator" style="padding-top:var(--gap)"><div class="wrap"><div class="calc"><div><h2>How much acid do you need?</h2><p>Enter the tonnes you make, or see how much spent acid replaces the 98% acid you use now.</p>
<div class="field"><label for="calc-use">I want to</label><select id="calc-use">${opt(0.98, 'Replace 98% acid with 75%', 'Tonnes of 98% acid')}${opt(factor.alum, 'Make alum (16 H₂O)', 'Tonnes of alum')}${opt(factor.ferrous, 'Make ferrous sulphate (7 H₂O)', 'Tonnes of ferrous sulphate')}${opt(factor.zinc, 'Make zinc sulphate (7 H₂O)', 'Tonnes of zinc sulphate')}${opt(factor.magnesium, 'Make magnesium sulphate (7 H₂O)', 'Tonnes of magnesium sulphate')}</select></div>
<div class="field"><label for="calc-qty" id="calc-label">Tonnes of 98% acid</label><input id="calc-qty" type="number" min="0" max="1000000" step="any" inputmode="decimal" value="100"></div></div>
<div class="bars"><div><div class="bar-top"><span>Spent acid 75%</span><output id="out75" for="calc-use calc-qty">130.7 MT</output></div><div class="bar"><span class="b75"></span></div></div>
<div><div class="bar-top"><span>Sulphuric acid 98%</span><output id="out98" for="calc-use calc-qty">100 MT</output></div><div class="bar"><span class="b98" style="transform:scaleX(.765)"></span></div></div>
<p class="note">These are theoretical figures based on H<sub>2</sub>SO<sub>4</sub> content only. Actual use depends on raw material, losses and excess acid.</p></div></div></div></section>`;

const spec = (label, a, z) => `<div><dt>${label}</dt><dd data-swap="${z}">${a}</dd></div>`;
const home = `<section class="hero"><div class="wrap hero-copy"><h1>Sulphuric spent acid 75% and sulphuric acid 98%, in bulk</h1><div><p class="lead">${c.name} is a bulk sulphuric acid supplier in Kanpur, Uttar Pradesh. We serve alum, fertiliser, ferrous sulphate, zinc and magnesium plants.</p>
<div class="actions"><a class="btn solid" href="#enquiry-section">Get a quote</a><a class="btn" href="${wa}" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div></div>
<div class="stage"><div class="wrap">${tanker}</div></div>
<div class="wrap panel"><div class="switch" role="group" aria-label="Choose acid strength"><button type="button" aria-pressed="true" data-grade="75">Spent acid 75%</button><button type="button" aria-pressed="false" data-grade="98">Sulphuric acid 98%</button></div>
<dl class="specs">${spec('Acid per tonne', '750 kg', '980 kg')}${spec('Density at 20°C', '1.67 kg/L', '1.84 kg/L')}${spec('Transport code', 'UN 1832', 'UN 1830')}</dl>
<a class="btn" id="grade-link" href="/spent-sulphuric-acid-75/" data-swap-href="/sulphuric-acid-98/">View full details</a></div></section>
<section class="section full"><div class="wrap"><dl class="facts"><div><dt>Approximate supply per month, across both acids</dt><dd>${c.monthly} MT</dd></div><div><dt>Years of experience in the acid trade</dt><dd>${c.years}</dd></div><div><dt>Main user industries we supply</dt><dd>${industries.length}</dd></div></dl></div></section>
<section class="section full light"><div class="wrap"><div class="head"><h2>Two strengths, one supplier</h2><p>Both are supplied in bulk to a specification agreed with you.</p></div>
<div class="scroll"><table class="grades"><thead><tr><td></td><th scope="col">Spent acid 75%</th><th scope="col">Sulphuric acid 98%</th></tr></thead><tbody>
<tr><th scope="row">What it is</th><td>Acid already used once in another process</td><td>Concentrated sulphuric acid</td></tr>
<tr><th scope="row">H<sub>2</sub>SO<sub>4</sub> per tonne</th><td>About 750 kg</td><td>About 980 kg</td></tr>
<tr><th scope="row">Choose it when</th><td>Your process accepts some impurities and extra water</td><td>Purity, water balance or storage space matters more</td></tr>
<tr><th scope="row">Delivery</th><td>Bulk tanker</td><td>Bulk industrial delivery</td></tr>
<tr><th scope="row">More</th><td><a href="/spent-sulphuric-acid-75/">Spent acid 75% details</a></td><td><a href="/sulphuric-acid-98/">Sulphuric acid 98% details</a></td></tr></tbody></table></div>
<p style="margin-top:1.4rem"><a href="/spent-acid-vs-98-sulphuric-acid/">Read the full comparison and how to compare cost</a></p></div></section>
${calculator}
<section class="section"><div class="wrap"><div class="head"><h2>Industries we supply</h2><p>See how each industry uses the acid, how much it needs and what to check. We also consider other industries that use spent acid.</p></div>${indList}</div></section>
<section class="section"><div class="wrap split"><h2>Our supply experience</h2><ul class="plain">${c.clients.map((k) => `<li><h3>${c.showClientNames && k.name ? `${k.name}, ${k.place}` : `${k.anonymous}, ${k.region}`}</h3><p>${k.supply}</p></li>`).join('')}</ul></div></section>
<section class="section" style="padding-bottom:var(--gap)"><div class="wrap split"><h2>Questions buyers ask</h2><div>${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>${enquiry()}`;

const inner = (x, aside) => `<div class="wrap"><div class="page-top"><div><h1>${x.h1}</h1><p class="lead">${x.lead}</p><div class="actions"><a class="btn solid" href="/contact/${x.type === 'service' ? `?product=${parseInt(x.mark)}` : ''}">Get a quote</a><a class="btn" href="${tel}">Call ${phone}</a></div></div>${x.mark ? `<div class="mark${x.conc ? ' conc' : ''}${x.formula ? ' sm' : ''}" aria-hidden="true">${x.mark}</div>` : ''}</div></div>
<div class="prose light"><div class="wrap"><article>${x.body}</article><aside>${aside}</aside></div></div>`;

/* ---------- pages ---------- */
const out = [{
  path: '/', title: 'Sulphuric Acid Supplier in Kanpur | Spent Acid 75% & 98%',
  desc: `${c.name}, Kanpur: bulk supplier of sulphuric spent acid 75% and sulphuric acid 98% for alum, SSP, zinc and other plants. Call ${c.phone}.`,
  graph: [{ '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: c.name, inLanguage: 'en-IN', publisher: bizRef }], main: home,
}];
const graphFor = {
  service: (x) => ({ '@type': 'Service', '@id': abs(`${x.path}#service`), name: x.service, serviceType: 'Bulk chemical supply', description: x.desc, url: abs(x.path), provider: bizRef, areaServed: { '@type': 'State', name: 'Uttar Pradesh' } }),
  article: (x) => ({ '@type': 'Article', headline: x.h1, description: x.desc, mainEntityOfPage: abs(x.path), image: abs('/img/og.png'), author: bizRef, publisher: bizRef }),
  about: (x) => ({ '@type': 'AboutPage', url: abs(x.path), name: x.title, about: bizRef }),
};
for (const x of pages) out.push({ ...x, crumbs: [[x.path, x.nav]], graph: [graphFor[x.type](x)], main: inner(x, list('Products', prodRows.filter((r) => r[0] !== x.path)) + list('Industries', indRows)) });
out.push({
  path: '/industries/', title: 'Industries That Use Spent Sulphuric Acid in India', crumbs: [['/industries/', 'Industries']],
  desc: 'How alum, ferrous sulphate, SSP fertiliser, zinc and magnesium plants use sulphuric spent acid 75%, with acid needed per tonne and quality points to check.',
  main: `<div class="wrap"><div class="page-top"><div><h1>Industries that use sulphuric spent acid</h1><p class="lead">These industries react sulphuric acid with a mineral or metal to make a sulphate or fertiliser. Many of them can use 75% spent acid.</p></div></div>${indList}<div class="section measure"><h2>Is your industry not listed?</h2><p style="margin-top:1rem">We consider other sectors too, based on product suitability, quantity, location and commercial terms. Tell us about your process and we will discuss whether spent acid or 98% acid fits.</p><a class="btn solid" href="/contact/">Describe your requirement</a></div></div>`,
});
for (const i of industries) {
  const p = `/industries/${i.slug}/`;
  out.push({ path: p, title: i.title, desc: i.desc, crumbs: [['/industries/', 'Industries'], [p, i.name]], main: inner({ ...i, mark: i.formula }, list('Products', prodRows) + list('Other industries', indRows.filter((r) => r[0] !== p))) });
}
out.push({
  path: '/contact/', title: 'Get a Bulk Sulphuric Acid Quote | Contact, Kanpur', crumbs: [['/contact/', 'Contact']],
  desc: `Get a quote for bulk sulphuric spent acid 75% or sulphuric acid 98%. Contact ${c.name}, Kidwai Nagar, Kanpur. Phone ${c.phone}.`,
  graph: [{ '@type': 'ContactPage', url: abs('/contact/'), about: bizRef }], main: `<div style="height:1.4rem"></div>${enquiry('h1')}`,
});

/* ---------- write ---------- */
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
write('dist/app.js', js);
for (const p of out) write(`dist${p.path}index.html`, layout(p));
write('dist/404.html', layout({ path: '/404', noindex: true, title: `Page not found | ${c.name}`, desc: 'This page does not exist.', main: '<div class="wrap" style="padding-block:var(--gap)"><h1>This page does not exist</h1><p class="lead" style="margin:1.3rem 0 1.6rem">The link may be old or mistyped. Start from the home page, or contact us with your requirement.</p><div class="actions"><a class="btn solid" href="/">Go to the home page</a><a class="btn" href="/contact/">Contact us</a></div></div>' }));
write('dist/site.webmanifest', JSON.stringify({ name: c.name, short_name: 'MJD', start_url: '/', display: 'browser', background_color: '#0b1620', theme_color: '#0b1620', icons: [192, 512].map((s) => ({ src: `/img/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }));
write('dist/robots.txt', `User-agent: *\nAllow: /\n${live ? `\nSitemap: ${abs('/sitemap.xml')}\n` : ''}`);
if (live) write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.map((p) => `<url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${out.length} pages into dist/`);
if (!live) console.warn('\nNOT READY TO LAUNCH: siteUrl is empty in site.config.mjs, so every page is noindex and there is no sitemap.\n');
