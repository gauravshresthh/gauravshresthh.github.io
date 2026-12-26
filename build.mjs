// Generates every page of the site. Run: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// a new address for each version, so a page never runs with an older copy of its styles or scripts
const fresh = f => `/${f}?v=${createHash('md5').update(readFileSync(f)).digest('hex').slice(0, 8)}`;

const SITE = 'https://gauravshresthh.github.io';
const MAIL = 'gauravshresthh@gmail.com';
const CHAT = `https://wa.me/9779816947062?text=${encodeURIComponent('Hi Gaurav, I saw your portfolio.')}`;
const CV = '/gaurav-shrestha-resume.pdf'; // public copy, without a phone number

const works = [
  {
    id: 'epiphra', name: 'Epiphra', bg: '#ead9c6', ink: '#33251b', kind: 'phones', bare: true,
    line: 'An AI voice and text assistant for understanding your closest relationships.',
    say: 'People bring Epiphra the conversations they keep replaying. It listens, answers out loud, and helps them see the pattern.',
    credits: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Inseed.dev'], ['Team', 'A QA engineer and a junior React Native developer'], ['Built with', 'React Native, Expo, Google Gemini']],
    did: ['Led it end to end, from mobile architecture to App Store release and support.', 'Built real-time voice conversations on Google Gemini, with a choice of voices.', 'Designed the prompts, memory flows and safety guardrails.', 'Ran code reviews, QA and release cycles.'],
    links: [['Visit Epiphra', 'https://www.epiphra.com/']],
    phones: ['p/epiphra-talk', 'p/epiphra-chat', 'p/epiphra-done'], phone: 'p/epiphra-chat',
    stills: [['p/epiphra-talk', 'Epiphra ready to listen: Tap to Talk'], ['p/epiphra-chat', 'A conversation about family in Epiphra'], ['p/epiphra-done', 'The end of a reflection: You did well'], ['s/epiphra', 'The Epiphra website']],
  },
  {
    id: 'afterlight', name: 'Afterlight', bg: '#170d30', ink: '#efe9ff', kind: 'phones',
    line: 'A journal that turns what you say into cosmic artwork and a map of your feelings.',
    say: 'Speak for a minute. Afterlight turns it into a reflection, paints it as deep space, and places it in a constellation of everything you have felt.',
    credits: [['Role', 'Lead developer'], ['Company', 'Inseed.dev'], ['First prototype', 'Two weeks'], ['Built with', 'React Native, Expo, LLM pipelines, speech-to-text']],
    did: ['Led development and shipped the first iOS prototype in a two-week sprint.', 'Architected the full path from voice or text to AI reflection, symbolic image and saved entry.', 'Built voice recording, speech-to-text, feeds, filters and entry views.', 'Added local-first storage and multilingual support.'],
    links: [['View on the App Store', 'https://apps.apple.com/us/app/afterlight-ai/id6769384491'], ['Visit the site', 'https://afterlight.inseed.dev/']],
    phones: ['p/afterlight-entry', 'p/afterlight-cover', 'p/afterlight-constellation'], phone: 'p/afterlight-cover', bare: true,
    stills: [['p/afterlight-entry', 'A reflection with artwork of a desert under a spiral galaxy'], ['p/afterlight-write', 'Writing a new entry'], ['p/afterlight-threads', 'Reflections linked into threads'], ['p/afterlight-constellation', 'Topics drawn as a constellation'], ['p/afterlight-timeline', 'Feelings over time'], ['p/afterlight-logbook', 'The weekly logbook'], ['s/afterlight', 'The Afterlight website']],
  },
  {
    id: 'newtree-social', name: 'NewTree Social', bg: '#b9e6da', ink: '#12342b', kind: 'phones', bare: true,
    line: 'Find local events, reserve a spot in one tap, and meet your kind of people.',
    say: 'Making friends in a new city is hard. NewTree puts the brunches, gallery walks and matcha meetups near you on one map.',
    credits: [['Role', 'Team Lead'], ['Company', 'Inseed.dev'], ['Where', 'Florida and Washington, D.C.'], ['Built with', 'React Native']],
    didTitle: 'What it does',
    did: ['Shows events nearby on a live map and in a local feed.', 'Reserves a spot in one tap and keeps every plan in one place.', 'Lets venues and hosts create events, fill seats and build a following.', 'Gives each member a profile with interests, plans and reviews.'],
    links: [['View on the App Store', 'https://apps.apple.com/us/app/newtree-social/id6776629723'], ['Visit NewTree', 'https://www.newtreehq.com']],
    phones: ['p/newtree-event', 'p/newtree-home', 'p/newtree-map'], phone: 'p/newtree-home',
    stills: [['p/newtree-map', 'Events on the map'], ['p/newtree-event', 'An art lovers meetup in Sarasota'], ['p/newtree-rsvp', 'Reserving a spot at Books and Brunch'], ['p/newtree-plans', 'Upcoming and past plans'], ['p/newtree-profile', 'A member profile'], ['p/newtree-host', 'A host page with events'], ['p/newtree-location', 'Choosing a city']],
  },
  {
    id: 'artizan', name: 'Artizan', bg: '#0d0b1a', ink: '#f4f1ea', kind: 'phones', bare: true,
    line: 'Market intelligence for art: prices, auctions, news and your own collection.',
    say: 'The art market is scattered across auction houses, galleries and portals. Artizan pulls it together and puts a price chart next to the painting.',
    credits: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Inseed.dev'], ['Built with', 'React Native, Node.js, data pipelines, image recognition']],
    did: ['Led the mobile app and the Node.js services behind it.', 'Gathered live data from marketplaces, exhibitions, auctions and art portals around the world.', 'Built artist recognition from uploaded photos.', 'Added price trends, recommendations, nearby auctions and alerts for favourite artists.'],
    links: [['View on the App Store', 'https://apps.apple.com/us/app/artizanai/id6451500125']],
    phones: ['p/art-watchlist', 'p/art-valuation', 'p/art-auctions'], phone: 'p/artizan-inventory',
    stills: [['p/art-cover', 'Where the art market lives'], ['p/art-watchlist', 'Track every artist you follow'], ['p/art-events', 'Find exhibitions near you'], ['p/art-auctions', 'Every auction, one place'], ['p/art-news', 'The art world, every morning'], ['p/art-scan', 'Photograph an artwork and Artizan fills in the rest'], ['p/art-valuation', 'Know what every piece is worth'], ['p/art-sales', 'Close the sale in one place']],
  },
  {
    id: 'myfonts', name: 'MyFonts', bg: '#1560d8', ink: '#ffffff', kind: 'web',
    line: "Monotype's font marketplace. I oversaw the frontend of the store.",
    say: 'More than 400,000 fonts, sold in one shop. My job was the part people see: the landing page, the navigation and the pieces every page is made from.',
    credits: [['Role', 'Senior Software Engineer'], ['Company', 'Monotype, through UBA Solutions'], ['Year', '2024'], ['Built with', 'Shopify Liquid, React']],
    did: ['Oversaw the frontend in Shopify Liquid and React.', 'Built the landing page, navigation bars and UI components.', 'Developed click interactions and added analytics across the storefront.', 'Contributed to work that helped generate millions in revenue.'],
    links: [['Visit MyFonts', 'https://www.myfonts.com/']],
    main: 's/myfonts', phone: 'p/myfonts',
    stills: [['s/myfonts', 'The MyFonts homepage'], ['p/myfonts', 'The MyFonts homepage on a phone'], ['s/myfonts-2', 'Browsing sans serif fonts on MyFonts']],
  },
  {
    id: 'metalbox-ai', name: 'Metalbox AI', bg: '#14181a', ink: '#eef3f4', kind: 'web',
    line: 'One workspace and one subscription for many AI models.',
    say: 'Every AI model comes with its own app and its own bill. Metalbox puts many of them behind one screen and one subscription.',
    credits: [['Role', 'Everything'], ['Company', 'Personal project'], ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, Node.js, Python']],
    did: ['Built the interface, APIs, sign-in and AI services.', 'Connected several language models behind a single chat.', 'Set up deployment, infrastructure and production tuning.', 'Keep it running and growing on my own.'],
    links: [['Visit Metalbox AI', 'https://metalboxai.com/']],
    main: 's/metalbox', phone: 'p/metalbox',
    stills: [['s/metalbox-2', 'Metalbox AI features'], ['s/metalbox-3', 'Metalbox AI creative studio'], ['s/metalbox-4', 'Metalbox AI model list']],
  },
  {
    id: 'careerai', name: 'CareerAI', bg: '#2a1f8f', ink: '#ffffff', kind: 'web',
    line: 'Resumes and cover letters, written with AI and ready to send.',
    say: 'It started as a resume builder. Over nearly three years it became a full set of career tools, with AI doing the first draft.',
    credits: [['Role', 'Senior Software Engineer'], ['Company', 'Maven Solutions'], ['Years', '2022 to 2024'], ['Built with', 'React, TypeScript, Redux Toolkit, Node.js, Express, MySQL, OpenAI, AWS']],
    did: ['Worked across the React app and the Express API.', 'Used OpenAI to write resumes and cover letters tailored to each job.', 'Built export to PDF and Word.', 'Wrote the database queries and models behind it.'],
    links: [['Visit CareerAI', 'https://www.careerai.io/']],
    main: 's/careerai', phone: 'p/careerai',
    stills: [['s/careerai-2', 'CareerAI resume matching'], ['s/careerai-3', 'CareerAI cover letter editor'], ['p/careerai', 'CareerAI on a phone']],
  },
  {
    id: 'learnt', name: 'Learnt', bg: '#c9f3f2', ink: '#0d3b40', kind: 'web',
    line: 'A workplace training platform. I built backend services for its mobile app.',
    say: 'Learnt is used by companies to train their staff. Its mobile app needed backend services of its own.',
    credits: [['Role', 'Senior Backend Developer'], ['Company', 'EB Pearls'], ['Years', '2021 to 2022'], ['Built with', 'Node.js, Firestore, Google Cloud Functions']],
    did: ['Built Node.js microservices for the mobile app.', 'Worked with Firestore for data and Google Cloud Functions for serverless code.'],
    links: [['Visit Learnt', 'https://learntbusiness.com.au/']],
    main: 's/learnt', phone: 'p/learnt',
    stills: [['s/learnt-1', 'Progress tracking on the Learnt website'], ['s/learnt-2', 'The Learnt learning and communication platform'], ['p/learnt', 'The Learnt website on a phone']],
  },
  {
    id: 'anydone', name: 'Anydone', bg: '#1d2430', ink: '#eaf3ff', kind: 'web',
    line: 'An AI workspace with chat, video calls and tasks. I worked on its virtual assistant.',
    say: "Anydone kept a team's messages, calls and tasks in one workspace. The virtual assistant had to work inside it.",
    credits: [['Role', 'React Developer'], ['Company', 'Treeleaf.ai'], ['Years', '2020 to 2021'], ['Built with', 'React']],
    did: ["Worked on the virtual assistant's interface in React."],
    links: [['Visit Anydone', 'https://www.anydone.com/']],
    main: 's/anydone', phone: 'p/anydone',
    stills: [['s/anydone-1', 'Anydone products today'], ['s/anydone-2', 'About Anydone'], ['p/anydone', 'The Anydone website on a phone']],
  },
  {
    id: 'hamro-service', name: 'Hamro Service', bg: '#f3ead9', ink: '#25201a', kind: 'web',
    line: 'A local marketplace for Nepal: groceries, food and sweets from neighbourhood vendors.',
    say: 'The shop down the road, on your phone. Hamro Service brings local vendors into one order, paid in cash at the door.',
    credits: [['For', 'Shoppers and vendors in Nepal'], ['Where', 'Web and Android'], ['Built with', 'TypeScript, React, Node.js']],
    did: ['One storefront for bakeries, groceries, restaurants and household goods.', 'Vendor pages, search, categories and a single basket.', 'An Android app alongside the website.'],
    didTitle: 'What it does',
    links: [['Visit Hamro Service', 'https://www.hamroservice.com.np/']],
    main: 's/hamro', phone: 'p/hamro',
    stills: [['s/hamro-2', 'Hamro Service products'], ['s/hamro-3', 'Hamro Service collections'], ['s/hamro-4', 'Hamro Service vendors']],
  },
  {
    id: 'vogue-hong-kong', name: 'Vogue Hong Kong', bg: '#f6d77f', ink: '#101820', kind: 'number',
    line: 'Moving a magazine and 890 GB of media without breaking a page.',
    say: '890 GB of photos and media had to leave AWS for DigitalOcean, with every link still working when it landed.',
    credits: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Milologic'], ['Moved', '890 GB of production media'], ['Built with', 'AWS S3, DigitalOcean, Docker, WordPress']],
    did: ['Planned and ran the move from AWS to DigitalOcean.', 'Kept every image and link working throughout.', 'Ran WordPress in Docker on the new servers.', 'Lowered the risk with staged syncs and checked backups.'],
    links: [['Visit Vogue Hong Kong', 'https://www.voguehk.com/zh/']],
    main: 's/vogue', phone: 'p/vogue',
    stills: [['s/vogue-2', "Editor's picks on the Vogue Hong Kong homepage"], ['p/vogue', 'The Vogue Hong Kong homepage on a phone'], ['s/vogue-3', 'The Vogue Hong Kong runway section']],
  },
];

/* narrated Loom recordings; the player loads only when someone presses play */
const talks = [
  { id: 'careerai', loom: '7be6761dd1014eecbcea7095c8b8e685', name: 'CareerAI', bg: '#2a1f8f', ink: '#ffffff', line: 'I walk through the site and the resume builder, from choosing a template to editing a finished resume.', work: 'careerai' },
  { id: 'hisense', loom: 'bde13975ccf14a329691f7424e78c763', name: 'Hisense mobile app', bg: '#00a08f', ink: '#04211e', line: 'A freelance project. I walk through the React Native app for Hisense Academy members, from sign-in to courses, reward points and gift cards.' },
];

const jobs = [
  ['Nov 2026 to now', 'Audit Ai', 'Senior Full-Stack Developer, contractor', 'Full-stack features for an AI-native audit platform for mid-tier firms in the UK, working with the UK team.'],
  ['Jan 2026 to Nov 2026', 'Inseed.dev', 'Team Lead and Full-Stack Engineer, remote (US)', 'Led AI mobile products from architecture to release, including Epiphra, NewTree Social, Afterlight and Artizan.'],
  ['Oct 2024 to Jan 2026', 'Milologic', 'Team Lead and Full-Stack Engineer, remote (Singapore)', "Vogue Hong Kong's migration, plus multi-tenant SaaS platforms with custom domains and Keycloak sign-in."],
  ['May 2024 to Oct 2024', 'Monotype', 'Senior Software Engineer, through UBA Solutions', "The frontend of MyFonts, Monotype's font marketplace: landing page, navigation, components and analytics, in Shopify Liquid and React."],
  ['Jan 2022 to Apr 2024', 'Maven Solutions', 'Senior Software Engineer, remote (US)', "CareerAI's resume and cover letter tools, with React, Express, MySQL and OpenAI."],
  ['Apr 2021 to Jan 2022', 'EB Pearls', 'Senior Backend Developer, Lalitpur', 'Node.js microservices, Firestore and Google Cloud Functions for the Learnt mobile app.'],
  ['Nov 2020 to Apr 2021', 'Treeleaf.ai', 'React Developer, Kathmandu', 'The virtual assistant in Anydone, an AI workspace with chat, video calls and tasks.'],
  ['Sep 2019 to Aug 2020', 'Hash Technologies', 'Full-Stack Developer, Biratnagar', "Hami Nepal, a youth organisation's web app with online donations. Mentored junior developers."],
  ['Mar 2018 to Sep 2019', 'Corpola Tech', 'React Developer', 'Gymhub, a React Native app with Firebase push notifications.'],
  ['Sep 2017 to Mar 2018', 'BlendWit International', 'React Developer Intern, Kathmandu', 'Where I started, with JavaScript and React.'],
];

const skills = [
  ['Mobile apps', 'React Native, Expo, Firebase, push notifications, store releases', 'p/afterlight-constellation'],
  ['Applied AI', 'OpenAI, Google Gemini, voice assistants, prompt design, memory, guardrails', 'p/epiphra-chat'],
  ['Web platforms', 'React, Next.js, TypeScript, Redux, Tailwind CSS, Material UI, Shopify', 'p/careerai'],
  ['Backends and data', 'Node.js, Express, Python, FastAPI, Flask, Kafka, PostgreSQL, MySQL, MongoDB, Firestore, Redis', 'p/artizan-inventory'],
  ['Cloud', 'AWS, Google Cloud, Azure, DigitalOcean, Vercel, Docker, Kubernetes, CI/CD', 'p/metalbox'],
];

const SIZE = { 's/vogue': [2912, 1560], 's/vogue-2': [2330, 1680], 's/vogue-3': [2912, 1680], 'p/vogue': [1166, 2448], s: [2880, 1800], 'p/afterlight': [706, 1453, '14%/6.8%'], 'p/epiphra': [1080, 2230, '0'], 'p/newtree': [904, 1924, '10%/4.7%'], 'p/artizan': [896, 1928, '9%/4.2%'], 'p/art': [1242, 2688, '4.5%/2.1%'], p: [1170, 2532] };
const img = (src, alt, cls = '', eager = false) => {
  const [w, h, r] = SIZE[src] || SIZE[src.split('-')[0]] || SIZE[src[0]], web = src[0] === 's';
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/${src}.webp" srcset="/img/${src}-sm.webp ${web ? 1200 : 520}w, /img/${src}.webp ${w}w" sizes="${web ? '100vw' : '(max-width:820px) 60vw, 24vw'}" width="${w}" height="${h}" alt="${alt}"${r ? ` style="--r:${r}"` : ''}${eager ? '' : ' loading="lazy"'}>`;
};
/* silent demo of the product, played by site.js only while it is on screen */
const RADIUS = { epiphra: '12.5%/6.05%', afterlight: '14%/6.8%', 'newtree-social': '10%/4.7%', artizan: '9%/4.2%' };
const PHONE = { epiphra: [940, 1942], afterlight: [706, 1452], 'newtree-social': [904, 1924], artizan: [896, 1928] };
const demo = w => {
  const [x, y] = PHONE[w.id] || [1920, 1200];
  return `<video width="${x}" height="${y}" poster="/video/${w.id}.webp" muted loop playsinline preload="none" aria-label="Demo of ${w.name}"${RADIUS[w.id] ? ` style="--r:${RADIUS[w.id]}"` : ''}>${PHONE[w.id] ? '' : `<source src="/video/${w.id}-sm.mp4" type="video/mp4" media="(max-width:820px)">`}<source src="/video/${w.id}.mp4" type="video/mp4"></video>`;
};
/* websites, recorded at phone size: the reel shows these on phones */
const pocket = w => w.kind === 'web' ? `<div class="phones pocket"><video width="780" height="1688" poster="/video/${w.id}-m.webp" muted loop playsinline preload="none" aria-label="Demo of ${w.name} on a phone"><source src="/video/${w.id}-m.mp4" type="video/mp4"></video></div>` : '';
const words = t => t.split(' ').map((w, i, a) => `<span style="--i:${(i / a.length).toFixed(3)}">${w}</span>`).join(' ');
const letters = t => t.split(' ').map(w => `<span class="w">${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ');
const tick = a => { const r = a.map(x => `<li>${x}</li>`).join(''); return `<div class="tick"><ul>${r}</ul><ul aria-hidden="true">${r}</ul></div>`; };
const shot = `<div class="shot"><img class="back" src="/img/back.webp" alt=""><img class="front" src="/img/gaurav.webp" width="1174" height="1196" alt="Gaurav Shrestha in a dark coat on a snowy street at dusk"></div>`;
/* the same street and lamp without the portrait, which appears once, on the home page */
const dusk = `<div class="shot dusk" aria-hidden="true"><i></i></div>`;
const vars = w => `--bg:${w.bg};--ink:${w.ink}`;

const media = (w, eager) => w.kind === 'phones'
  ? `<div class="phones${w.bare ? ' bare' : ''}">${w.phones.map((p, i) => i === 1 ? demo(w) : img(p, '', '', eager)).join('')}</div>`
  : w.kind === 'web' ? `<div class="screen">${demo(w)}</div>`
  : `<p class="num" aria-label="890 GB"><span aria-hidden="true"></span></p><div class="screen">${img(w.main, `The ${w.name} homepage`, '', eager)}</div>`;

const poster = w => `<li><a class="poster" href="/work/${w.id}/" style="${vars(w)}"><strong>${w.name}</strong>${img(w.phone, '', w.bare ? 'bare' : '')}<span>${w.line}</span></a></li>`;

const talk = (t, tag = 'h3') => `<article class="talk" style="${vars(t)}"><a class="play" href="https://www.loom.com/share/${t.loom}" data-loom="${t.loom}" data-name="${t.name}" aria-label="Play the ${t.name} walkthrough"><img src="/img/talk-${t.id}.webp" width="1920" height="1200" alt="" loading="lazy"><span aria-hidden="true"></span></a><${tag}>${t.name}</${tag}><p>${t.line}</p></article>`;

/* The closing scene. site.js pins it and plays it with the scroll; without that, only the yellow page shows. */
const line = t => `<span>${letters(t)}</span>`;
const lines = ["Let's build", 'something', 'worth launching.'].map(line).join('');
const finale = `<section class="finale" aria-label="Contact"><i class="land" id="contact"></i>
  <div class="pin">
    <div class="sky" aria-hidden="true"><img src="/img/kathmandu.webp" srcset="/img/kathmandu-sm.webp 1400w, /img/kathmandu.webp 2358w" sizes="max(100vw,140svh)" width="2358" height="1420" alt="" loading="lazy"><canvas></canvas><p class="big">${lines}</p></div>
    <div class="flood">
      <h2><span class="sr">Let's build something worth launching.</span><span class="big" aria-hidden="true">${lines}</span></h2>
      <div class="write"><a href="mailto:${MAIL}">${MAIL}</a><button type="button" data-copy="${MAIL}" hidden><span aria-live="polite">Copy email</span></button><a class="chat" href="${CHAT}">Chat on WhatsApp</a></div>
      <p class="where"><span data-clock>Based in Kathmandu, Nepal</span><a href="${CV}">Resume</a><a href="https://www.linkedin.com/in/gauravshresthh">LinkedIn</a><a href="https://github.com/gauravshresthh">GitHub</a></p>
    </div>
  </div>
</section>`;

const footer = `<footer>
  <p class="ghostname" aria-hidden="true">Gaurav Shrestha</p>
  <nav aria-label="Footer"><a href="/work/">Work</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="${CV}">Resume</a><a href="https://www.linkedin.com/in/gauravshresthh">LinkedIn</a><a href="https://github.com/gauravshresthh">GitHub</a><span>Kathmandu, Nepal</span></nav>
</footer>`;

/* facts for search engines and AI assistants. Everything here is also said in plain words on the pages */
const UPDATED = '2026-12-27'; // change when the content changes
const ME = { '@id': `${SITE}/#gaurav` };
const person = {
  '@type': 'Person', ...ME, name: 'Gaurav Shrestha', url: `${SITE}/`, image: `${SITE}/img/gaurav.webp`, email: `mailto:${MAIL}`,
  jobTitle: ['AI Engineer', 'Full-Stack Software Engineer'],
  description: 'AI engineer and full-stack software engineer in Kathmandu, Nepal, with more than eight years of experience building AI-powered mobile apps, web platforms and backends.',
  address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' }, nationality: { '@type': 'Country', name: 'Nepal' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Tribhuvan University' },
  knowsAbout: ['Artificial intelligence', 'LLM applications', 'OpenAI API', 'Google Gemini', 'Voice assistants', 'Prompt engineering', 'React Native', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Cloud infrastructure'],
  knowsLanguage: ['en', 'ne', 'hi'],
  sameAs: ['https://www.linkedin.com/in/gauravshresthh', 'https://github.com/gauravshresthh'],
};
const ld = (...g) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g })}</script>\n`;
const crumbs = (...c) => ({ '@type': 'BreadcrumbList', itemListElement: c.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) });
const paths = [];
const page = ({ path, title, desc, body, cls = '', style = '', head = '', share = 'share' }) => {
  if (!path.endsWith('.html')) paths.push(path);
  const at = p => path.startsWith(p) ? ' aria-current="page"' : '';
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/img/${share}.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#090d12">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Sans:wght@400;500;600&family=League+Gothic&display=swap">
<link rel="stylesheet" href="${fresh('style.css')}">
<script src="${fresh('site.js')}" defer></script>
${head}</head>
<body${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><a class="logo" href="/">Gaurav Shrestha</a><nav aria-label="Main"><a href="/work/"${at('/work/')}>Work</a><a href="/about/"${at('/about/')}>About</a><a href="/contact/"${at('/contact/')}>Contact</a></nav></header>
<main id="main">
${body}
</main>
${footer}
</body>
</html>
`;
  const file = path.endsWith('.html') ? '.' + path : `.${path}index.html`;
  mkdirSync(file.slice(0, file.lastIndexOf('/')) || '.', { recursive: true });
  writeFileSync(file, html);
};

/* exact words from public LinkedIn recommendations: never reword them */
const quotes = [
  ['He was proactive in identifying potential challenges early on and always approached problem-solving with creativity and precision.', 'Priyansu Pokharel', 'Project manager on a college placement system', 'priyansu-pokharel-673038200'],
  ['Gaurav has a rare talent for making complex challenges approachable and always took the time to ensure I understood and felt confident.', 'Sresta Malla Thakuri', 'Developer I mentored', 'sresta-malla-thakuri-56558715a'],
  ['He is a strong and goal oriented team player; with every problem there was a solution.', 'Bibhushan Karki', 'Senior frontend engineer, former teammate', 'bibhushan-karki-3184b013a'],
];
/* The connector. Each struck-out phrase is one it really catches in a listing. */
const MCP = 'https://remote-jobs-nepal.gauravshresthh.workers.dev/mcp';
const sift = `<section class="sift">
  <div class="duo"><h1>Remote, but from where?</h1><p>Many remote jobs are only open to people in one country. I built Remote Jobs Nepal, a connector that lets Claude read the small print and bring back the jobs you can do from here.</p></div>
  <ul>${['US only', 'Based in Germany', 'Must reside in Canada', 'Must live in the UK'].map(t => `<li><s>${t}</s></li>`).join('')}<li class="yes">Open to Nepal</li></ul>
  <div class="duo ask">
    <div><h2>Try asking</h2><p class="q">\u201cFind me React Native jobs I can do from Nepal.\u201d</p><p>It searches Himalayas, Remotive and Remote OK, says how sure it is that Nepal is accepted, and links you to the original listing. No sign-in, and it never applies for you.</p></div>
    <div><h2>Add it to Claude</h2><p>In Claude, open Connectors, choose Add custom connector, and paste this address.</p><p class="addr"><code>${MCP}</code><button type="button" data-copy="${MCP}" hidden><span aria-live="polite">Copy address</span></button></p><p class="built">Built with TypeScript, the MCP SDK and Cloudflare Workers.</p><p><a class="link" href="https://github.com/gauravshresthh/job-search-mcp">Read the code on GitHub</a></p></div>
  </div>
</section>`;

/* Home */
page({
  path: '/', cls: 'home', title: 'Gaurav Shrestha | AI Engineer and Software Engineer in Nepal',
  desc: 'Gaurav Shrestha is an AI engineer and full-stack software engineer in Kathmandu, Nepal, with 8+ years building AI-powered mobile apps, web platforms and backends.',
  head: `<script>try{if(sessionStorage.seen)document.documentElement.classList.add('seen');sessionStorage.seen=1}catch(e){}</script>\n` + ld({ '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Gaurav Shrestha', inLanguage: 'en', publisher: ME }, person),
  body: `<div class="card" aria-hidden="true"><p>Gaurav Shrestha</p></div>
<section class="opening">
  ${shot}
  <div class="title">
    <h1><span class="sr">Gaurav Shrestha</span><span aria-hidden="true">${letters('Gaurav Shrestha')}</span></h1>
    <p>AI engineer and team lead in Nepal. I build AI-powered apps, from first idea to launch.</p>
    <p class="go"><a class="button" href="/work/">See the work</a><a class="link" href="#showreel">Watch the reel</a><a class="link" href="${CV}">Resume</a></p>
  </div>
</section>
${tick(['AI products', 'Mobile apps', 'Web platforms', 'Backends', 'Team lead', 'Kathmandu, Nepal'])}
<section class="say"><p>${words('For more than eight years I have led small teams and shipped products people talk to, shop with and get hired through.')}</p></section>
<section class="reel" aria-label="Product reel">
  <div class="stage"><div class="frame">
    ${works.filter(w => w.kind !== 'number').map((w, i) => `<figure style="--n:${i};${vars(w)}">${media(w)}${pocket(w)}<figcaption>${w.name}</figcaption></figure>`).join('\n    ')}
    <button id="reel" type="button" aria-pressed="false">Pause</button>
  </div></div>
</section>
<section class="strip" id="work">
  <div class="stage"><div class="head"><h2>Featured work</h2><a href="/work/">All projects</a></div>
  <ul class="track">${works.map(poster).join('')}</ul></div>
</section>
<section class="talks one showreel" id="showreel">
  <h2>Watch the reel</h2>
  <article class="talk"><a class="play" href="/video/showreel.mp4" data-video aria-label="Play the reel: nine products in 55 seconds, with music"><img src="/img/showreel.webp" width="1920" height="1080" alt="" loading="lazy"><span aria-hidden="true"></span></a><p>Nine products I've worked on, in 55 seconds, with music.</p></article>
</section>
<section class="talks" id="walkthroughs">
  <div class="duo"><h2>Hear me explain it</h2><p>Two five-minute recordings where I demo a product and talk through how it works.</p></div>
  <div class="pair">${talks.map(t => talk(t)).join('')}</div>
</section>
<section class="craft">
  <h2>What I do</h2>
  <ul>${skills.map(([n, d, i]) => `<li><h3>${n}</h3><p>${d}</p>${img(i, '')}</li>`).join('')}</ul>
</section>
<section class="words">
  <h2>What people say</h2>
  <div>${quotes.map(([q, n, r, id]) => `<figure><blockquote>\u201c${q}\u201d</blockquote><figcaption><img src="/img/people/${id.replace(/-[0-9a-z]+$/, '')}.webp" width="240" height="240" alt="" loading="lazy"><a href="https://www.linkedin.com/in/${id}/">${n}<span class="sr"> on LinkedIn</span></a><span>${r}</span></figcaption></figure>`).join('')}</div>
  <p><a class="link" href="https://www.linkedin.com/in/gauravshresthh/details/recommendations/">Read them in full on LinkedIn</a></p>
</section>
<section class="snow">
  <div class="duo"><h2>Based in Kathmandu. Working across time zones.</h2>
  <div><p>I've led teams and shipped remotely for companies in the US and Singapore, usually as the person who owns a product from its architecture to the day it launches and after.</p><a class="link" href="/about/">More about me</a></div></div>
  ${tick(jobs.map(j => j[1]))}
</section>
${finale}`,
});

/* Work */
page({
  path: '/work/', title: 'AI apps and software projects | Gaurav Shrestha', desc: 'AI apps, mobile apps and web platforms from Gaurav Shrestha, an AI and software engineer in Nepal: Epiphra, Afterlight, Artizan, MyFonts, Vogue Hong Kong and more.', head: ld(crumbs(['Home', '/'], ['Work', '/work/'])),
  body: `<section class="plain"><h1>The work</h1><p>Apps I led, platforms I helped grow, and one I run on my own.</p></section>
<ul class="wall">${works.map(poster).join('')}</ul>
<a class="next" href="/work/remote-jobs-nepal/" style="--bg:#12305c;--ink:#eaf0f4"><span>Also built by me, for Claude</span><strong>Remote Jobs Nepal</strong></a>`,
});

/* The connector has a page of its own, linked from Work */
page({
  path: '/work/remote-jobs-nepal/', share: 'work-remote-jobs-nepal', cls: 'project', style: '--bg:#12305c;--ink:#eaf0f4',
  title: 'Remote Jobs Nepal | A connector for Claude by Gaurav Shrestha',
  desc: 'An MCP connector that lets Claude find remote jobs open to people in Nepal. Built by Gaurav Shrestha, AI and software engineer in Kathmandu.',
  head: ld({ '@type': 'SoftwareApplication', name: 'Remote Jobs Nepal', description: 'An MCP connector that finds remote jobs open to people in Nepal.', url: `${SITE}/work/remote-jobs-nepal/`, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', author: ME, sameAs: ['https://github.com/gauravshresthh/job-search-mcp'] }, { '@type': 'Person', ...ME, name: person.name, url: person.url }, crumbs(['Home', '/'], ['Work', '/work/'], ['Remote Jobs Nepal', '/work/remote-jobs-nepal/'])),
  body: `${sift}
<a class="next" href="/work/${works[0].id}/" style="${vars(works[0])}"><span>Next project</span><strong>${works[0].name}</strong></a>`,
});

/* Projects */
works.forEach((w, i) => {
  const next = works[(i + 1) % works.length];
  page({
    path: `/work/${w.id}/`, share: `work-${w.id}`, cls: 'project', style: vars(w), title: `${w.name} | Project by Gaurav Shrestha`, desc: `${w.line} See the work of Gaurav Shrestha, AI and software engineer in Nepal.`,
    head: ld({ '@type': 'CreativeWork', name: w.name, description: `${w.line} ${w.say}`, url: `${SITE}/work/${w.id}/`, image: `${SITE}/img/work-${w.id}.jpg`, contributor: ME, sameAs: w.links.map(l => l[1]) }, { '@type': 'Person', ...ME, name: person.name, url: person.url }, crumbs(['Home', '/'], ['Work', '/work/'], [w.name, `/work/${w.id}/`])),
    body: `<section class="feature k-${w.kind}${w.name.length > 9 ? ' long' : ''}">
  <h1>${w.name}</h1>
  <p>${w.line}</p>
  ${media(w, true)}
</section>
<section class="say"><p>${words(w.say)}</p></section>
<section class="credits"><dl>${w.credits.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>${w.links.map(([t, u]) => `<a class="button" href="${u}">${t}</a>`).join('')}</p></section>
${w.stills.length ? `<section class="strip stills"><div class="stage"><ul class="track">${w.stills.map(([s, a]) => `<li>${img(s, a, w.bare && s.startsWith('p/') ? 'bare' : s.startsWith('p/') ? 'phone' : 'wide')}</li>`).join('')}</ul></div></section>\n` : ''}${talks.filter(t => t.work === w.id).map(t => `<section class="talks one"><h2>Watch the walkthrough</h2>${talk(t)}</section>\n`).join('')}<section class="did"><h2>${w.didTitle || 'What I did'}</h2><ul>${w.did.map(d => `<li>${d}</li>`).join('')}</ul></section>
<a class="next" href="/work/${next.id}/" style="${vars(next)}"><span>Next project</span><strong>${next.name}</strong></a>`,
  });
});

/* Walkthroughs: one page each, so a link to one shows its own preview */
talks.forEach((t, i) => {
  const next = talks[(i + 1) % talks.length];
  page({
    path: `/walkthroughs/${t.id}/`, title: `${t.name} walkthrough, by Gaurav Shrestha`, desc: t.line, share: `share-${t.id}`,
    body: `<section class="talks one first">${talk(t, 'h1')}<p class="go"><a class="button" href="/work/">See the work</a><a class="link" href="/contact/">Contact me</a></p></section>
<a class="next" href="/walkthroughs/${next.id}/" style="${vars(next)}"><span>Next walkthrough</span><strong>${next.name}</strong></a>`,
  });
});

/* About */
const to = id => `<a href="/work/${id}/">${works.find(w => w.id === id).name}</a>`;
const brief = [
  ['Who I am', "I'm Gaurav Shrestha, an AI engineer and full-stack software engineer based in Kathmandu, Nepal. I've been building software since 2017."],
  ['AI I have shipped', `${to('epiphra')}, a voice and text assistant. ${to('afterlight')}, a voice journal. ${to('artizan')}, an art market app. All three are on the App Store.`],
  ['Where I work', "Remotely from Nepal, with teams in the US, the UK and Singapore. I've worked on products for Monotype and Vogue Hong Kong."],
];
page({
  path: '/about/', cls: 'about', title: 'About Gaurav Shrestha | AI and Software Engineer in Kathmandu', desc: 'Gaurav Shrestha is an AI and full-stack software engineer in Kathmandu, Nepal. Eight years, from a React internship to leading AI product teams.',
  head: ld({ '@type': 'ProfilePage', url: `${SITE}/about/`, dateModified: UPDATED, mainEntity: person }),
  body: `<section class="opening">
  ${dusk}
  <div class="title"><h1>From intern to team lead</h1><p>I started with JavaScript in 2017. Since then I've led AI products for companies on the other side of the world.</p><p class="go"><a class="button" href="${CV}">Read my resume</a></p></div>
</section>
<section class="say"><p>${words('I like owning the whole thing: the architecture, the prompts, the release, and what happens after launch.')}</p></section>
<section class="kit brief"><h2>In short</h2><dl>${brief.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></section>
<section class="years"><h2>Experience</h2><ol>${jobs.map(([t, c, r, d]) => `<li><time>${t}</time><div><h3>${c}</h3>${r && `<p>${r}</p>`}</div>${d && `<p>${d}</p>`}</li>`).join('')}</ol></section>
<section class="snow kit"><h2>What I work with</h2><dl>${skills.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}<div><dt>Education</dt><dd>Master's in Computer Science and IT, Tribhuvan University, 2025. Bachelor's in Computer Science and IT, Samriddhi College, 2019.</dd></div></dl></section>
${finale}`,
});

/* Contact */
page({
  path: '/contact/', cls: 'contact', title: 'Contact Gaurav Shrestha | AI Engineer in Nepal', desc: 'Email or WhatsApp Gaurav Shrestha, an AI and software engineer in Kathmandu, Nepal, about AI products, mobile apps and web platforms.',
  body: `<section class="hello">${dusk}<div><h1>Tell me what you're making.</h1><a class="mail" href="mailto:${MAIL}">${MAIL}</a><p class="now"><a class="button" href="${CHAT}">Chat on WhatsApp</a> <span>+977 981-6947062</span></p><p>Or find me on <a href="https://www.linkedin.com/in/gauravshresthh">LinkedIn</a> and <a href="https://github.com/gauravshresthh">GitHub</a>. I'm in Kathmandu, Nepal, and used to working across time zones.</p><p><a href="${CV}">Read my resume</a> (PDF)</p></div></section>`,
});

page({ path: '/404.html', title: 'Page not found', desc: 'This page does not exist.', body: `<section class="plain"><h1>Scene missing</h1><p>This page doesn't exist. <a href="/">Go to the start</a>.</p></section>` });

/* For search engines: every page, open to all of them, AI search included */
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `<url><loc>${SITE}${p}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
