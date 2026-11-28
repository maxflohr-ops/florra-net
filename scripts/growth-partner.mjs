// growth-partner.mjs: the /growth-partner service page (added Nov 28 2026).
// Florra as a growth partner for creators it does not manage: any creator with
// an audience. Runs after artist-pages.mjs and before geo-mgmt.mjs.
// Rules that carry over from the rest of the site: "creator" not "artist",
// based online, and no deal terms or percentages on the page.
import { readFileSync, writeFileSync } from 'node:fs';
const out = 'public';
const SITE = 'https://www.florra.net';
const URL_ = `${SITE}/growth-partner`;
const MANAGER = 'Maxwell Flohr', EMAIL = 'max@florra.net';
const src = readFileSync('mgmt/index.html', 'utf8');
const style = src.match(/<style>[\s\S]*?<\/style>/)[0];
const gtag = src.match(/<!-- Google tag[\s\S]*?<\/script>\s*<script>[\s\S]*?<\/script>/)[0];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const RUNS = [
  ['distribution', 'creator seeding at volume, clipping and campaigns that put your work in front of new people.'],
  ['deals', 'brand and partnership deals, found, negotiated and closed in hours, not weeks.'],
  ['revenue', 'new lines of income built around what your audience already wants from you.'],
  ['back office', 'team structure and strategy, invoicing and reporting, run on our own tools.'],
];
const STEPS = [
  ['apply', 'a link and a few lines. the form below is enough.'],
  ['baseline', 'we agree on where your numbers stand today, before anything changes.'],
  ['build', 'we run the growth. you keep making the thing people came for.'],
  ['report', 'every month, measured against the baseline.'],
];
const FAQS = [
  ['What is a growth partner?', 'A growth partner runs the business side of a creator\'s work: distribution, deals, new revenue and the back office. It is paid from the growth it helps create rather than a flat fee, so both sides want the same result.'],
  ['Is the growth partner service the same as Florra management?', 'No. Management is Florra\'s roster: Ebril, Ridgeclub and McKayla Maroney. Growth partner is a separate service for creators Florra does not manage.'],
  ['Who is Florra\'s growth partner service for?', 'Any creator with an audience and no back end behind it: streamers, writers, video creators, podcasters and musicians.'],
  ['How do I apply to work with Florra as a growth partner?', `Use the form on this page, or email ${MANAGER} at ${EMAIL} with a link to your work and a few lines about what you want to grow.`],
];

const extra = `<style>
.gp-hero{padding:170px 4.5vw 9vh;max-width:1100px}
.gp-hero h1{font-size:clamp(40px,5.8vw,96px);line-height:1.06;margin:16px 0 26px}
.gp-hero h1 em{font-style:normal;color:#d8c6a4}
.gp-hero .intro{font-size:clamp(19px,2vw,24px);max-width:640px;color:#e4e1d2}
.gp-hero .hero-cta{margin-top:30px}
.gp-grid{display:grid;grid-template-columns:1fr 1fr;gap:6vw;border-top:1px solid var(--rule)}
.gp-grid h2{margin-bottom:22px;color:var(--muted)}
.gp-grid dl,.gp-grid ol{display:grid;gap:0;list-style:none}
.gp-grid dl div,.gp-grid ol li{display:grid;grid-template-columns:130px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--rule)}
.gp-grid dt,.gp-grid ol li span{color:var(--muted)}
.gp-grid dd,.gp-grid ol li p{font-size:18px;color:#e4e1d2}
.gp-fit{border-top:1px solid var(--rule)}
.gp-fit .section-head{margin-bottom:0}
.gp-fit .section-head p{max-width:460px;font-size:19px;color:#e4e1d2}
.apply{border-top:1px solid var(--rule)}
.apply .section-head p{max-width:420px}
.apply form{display:grid;grid-template-columns:1fr 1fr;gap:22px 28px;max-width:980px}
.apply label{display:grid;gap:8px}
.apply label.wide{grid-column:1/-1}
.apply input,.apply select,.apply textarea{font:500 17px/1.4 'Inter',Arial,sans-serif;color:#efe9dc;background:rgba(20,12,7,.55);border:1px solid rgba(232,220,200,.28);border-radius:2px;padding:13px 14px;width:100%}
.apply textarea{min-height:120px;resize:vertical}
.apply select option{color:#141a15}
.apply input:focus-visible,.apply select:focus-visible,.apply textarea:focus-visible{outline:2px solid #efe9dc;outline-offset:2px}
.apply button{grid-column:1/-1;justify-self:start;font-family:'Courier Prime',monospace;font-weight:700;font-size:15px;letter-spacing:.06em;color:#24170f;background:#efe9dc;border:0;border-radius:2px;padding:15px 26px;cursor:pointer}
.apply button:hover{background:#fff}
.apply .note{grid-column:1/-1;font-size:15px;color:#cfd0c3}
.apply .note a{color:inherit}
.back{display:inline-block;margin-top:30px;font-weight:600;font-size:14px;text-decoration:none}
@media (max-width:900px){.gp-hero{padding-top:130px}.gp-grid{grid-template-columns:1fr;gap:8vh}.gp-grid dl div,.gp-grid ol li{grid-template-columns:1fr;gap:4px}.apply form{grid-template-columns:1fr}}
</style>`;

const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Service', '@id': `${URL_}#service`, name: 'Florra Growth Partner', serviceType: 'Creator growth partnership', url: URL_,
    description: 'Florra works as a growth partner for creators with an audience: distribution, brand and partnership deals, new revenue and the back office, paid from the growth it helps create rather than a flat fee.',
    provider: { '@id': `${SITE}/#organization` },
    audience: { '@type': 'Audience', audienceType: 'Creators with an audience: streamers, writers, video creators, podcasters and musicians' },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${URL_}#apply` } },
  { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Florra', legalName: 'Florra LLC', url: `${SITE}/`, email: EMAIL,
    founder: { '@id': `${SITE}/#max-flohr` }, sameAs: ['https://www.wikidata.org/wiki/Q142251143'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'Growth partner enquiries', email: EMAIL, url: URL_ } },
  { '@type': 'Person', '@id': `${SITE}/#max-flohr`, name: MANAGER, alternateName: 'Max Flohr', jobTitle: 'Creator manager, founder of Florra', email: EMAIL,
    worksFor: { '@id': `${SITE}/#organization` }, sameAs: ['https://www.wikidata.org/wiki/Q142251150'] },
  { '@type': 'WebPage', '@id': `${URL_}#webpage`, url: URL_, name: 'Growth Partner for Creators', about: { '@id': `${URL_}#service` }, mainEntity: { '@id': `${URL_}#service` },
    isPartOf: { '@id': `${SITE}/#website` }, publisher: { '@id': `${SITE}/#organization` } },
  { '@type': 'FAQPage', '@id': `${URL_}#faq`, mainEntity: FAQS.map(([q, t]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: t } })) },
  { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Florra', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Growth partner', item: URL_ } ] },
] };

const title = 'Growth Partner for Creators | Florra';
const description = 'Florra is a growth partner for creators with an audience: distribution, deals, new revenue and the back office. We earn when you grow. Apply at florra.net.';

// the form writes the email for the creator; nothing is sent to a server
const script = `<script>
(function(){var f=document.getElementById('gp-form');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();
var v=function(n){return (f.elements[n].value||'').trim()};
var body=['name: '+v('name'),'link: '+v('link'),'platform: '+v('platform'),'audience: '+v('audience'),'','what i make and sell today:',v('today'),'','what i want to grow:',v('grow')].join('\\n');
if(typeof gtag==='function')gtag('event','knock',{lane:'growth-partner'});
location.href='mailto:${EMAIL}?subject='+encodeURIComponent('growth partner: '+v('name'))+'&body='+encodeURIComponent(body);});})();
</script>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${URL_}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="florra">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${URL_}">
<meta property="og:image" content="${SITE}/assets/og/florra.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="florra: growth partner for creators">
<meta name="twitter:image" content="${SITE}/assets/og/florra.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#202c23">
<link rel="icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="/assets/fonts/fable-dust.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/special-elite.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${gtag}
${style}
${extra}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/type.css">
<script src="/type.js" defer></script>
</head>
<body>
<a class="skip" href="#apply">skip to the application</a>
<header>
  <a class="wordmark" href="/" aria-label="florra home">flo<span class="sticky-key">r</span>ra</a>
  <nav aria-label="primary"><a href="/#roster">roster</a><a href="#apply">apply ↗</a></nav>
</header>
<main>
  <section class="gp-hero" aria-labelledby="title">
    <p class="label">growth partner · florra · based online</p>
    <h1 id="title">you make the thing. <em>we grow the business.</em></h1>
    <p class="intro">florra partners with creators who have an audience and no back end behind it. we run the growth: distribution, deals and the operation underneath. we earn when you grow.</p>
    <p class="hero-cta"><a href="#apply">apply to work with us →</a></p>
  </section>

  <section class="section gp-grid" aria-label="what a growth partner does">
    <div>
      <h2 class="label" id="runs-title">what we run</h2>
      <dl aria-labelledby="runs-title">
        ${RUNS.map(([k, t]) => `<div><dt class="label">${esc(k)}</dt><dd>${esc(t)}</dd></div>`).join('\n        ')}
      </dl>
    </div>
    <div>
      <h2 class="label" id="steps-title">how it works</h2>
      <ol aria-labelledby="steps-title">
        ${STEPS.map(([k, t], i) => `<li><span class="label">0${i + 1} · ${esc(k)}</span><p>${esc(t)}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section gp-fit" aria-labelledby="fit-title">
    <div class="section-head">
      <h2 id="fit-title">a partner, not a vendor.</h2>
      <p>for any creator with an audience: streamers, writers, video, podcasts, music. management is our roster. this is for everyone we don't manage. terms are simple and agreed up front.</p>
    </div>
  </section>

  <section class="section apply" id="apply" aria-labelledby="apply-title">
    <div class="section-head">
      <h2 id="apply-title">apply</h2>
      <p>six answers. it opens an email to max with everything filled in, and you press send.</p>
    </div>
    <form id="gp-form" action="mailto:${EMAIL}" method="post" enctype="text/plain">
      <label><span class="label">your name</span><input name="name" type="text" autocomplete="name" required></label>
      <label><span class="label">link to your main page</span><input name="link" type="url" inputmode="url" placeholder="https://" required></label>
      <label><span class="label">main platform</span><select name="platform" required><option value="">choose one</option><option>tiktok</option><option>instagram</option><option>youtube</option><option>twitch</option><option>substack or newsletter</option><option>podcast</option><option>other</option></select></label>
      <label><span class="label">audience size</span><select name="audience" required><option value="">choose one</option><option>under 10k</option><option>10k to 50k</option><option>50k to 250k</option><option>250k to 1m</option><option>over 1m</option></select></label>
      <label class="wide"><span class="label">what you make and sell today</span><textarea name="today" required></textarea></label>
      <label class="wide"><span class="label">what you want to grow</span><textarea name="grow" required></textarea></label>
      <button type="submit">write the email →</button>
      <p class="note">or email <a href="mailto:${EMAIL}?subject=growth%20partner">${EMAIL}</a> directly. a link and a sentence is plenty.</p>
    </form>
  </section>

  <section class="section faq" id="faq" aria-labelledby="faq-title"><h2 id="faq-title" class="label">questions</h2><div class="faq-list">${FAQS.map(([q, t]) => `<div class="faq-item"><h3>${esc(q.toLowerCase())}</h3><p>${esc(t)}</p></div>`).join('')}</div></section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">let&#39;s grow<span class="retype">.</span></h2>
    <a class="mail" href="mailto:${EMAIL}?subject=growth%20partner">${EMAIL}</a>
    <p>${MANAGER.toLowerCase()}, florra</p>
    <a class="back" href="/#roster">← the roster</a>
  </section>
</main>
<footer class="label"><span>© <span class="tape"><span>2026</span></span> florra llc</span> <span>growth partner</span></footer>
${script}
</body>
</html>
`;
writeFileSync(`${out}/growth-partner.html`, html);

// sitemap: add the service page
let sm = readFileSync(`${out}/sitemap.xml`, 'utf8');
sm = sm.replace('</urlset>', `<url><loc>${URL_}</loc></url>\n</urlset>`);
writeFileSync(`${out}/sitemap.xml`, sm);
console.log('growth-partner.mjs: growth-partner');
