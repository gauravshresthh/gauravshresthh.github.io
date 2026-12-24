// Generates every page of the site. Run: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const SITE = 'https://gauravshresthh.github.io';
const MAIL = 'gauravshresthh@gmail.com';

/* demo: app = phone recording, web = browser recording. The red light takes a different form (mark) in each project. */
const works = [
  {
    id: 'epiphra', name: 'Epiphra', demo: 'app', size: [940, 1942], r: '12.5%/6.05%',
    line: 'A voice and text assistant for talking through difficult relationships.',
    problem: 'People come to Epiphra with things like weeks of silence from a parent. It has to hold a spoken conversation in real time and keep its answers within safety guardrails.',
    facts: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Inseed.dev'], ['Team', 'A QA engineer and a junior React Native developer'], ['Built with', 'React Native, Expo, Google Gemini']],
    did: ['Designed the mobile architecture and took the app through App Store release and support.', 'Built real-time voice conversation on Google Gemini, with a choice of voices.', 'Designed the prompts, the memory flows and the safety guardrails.', 'Ran code review, QA and release cycles for the team.'],
    links: [['Epiphra website', 'https://www.epiphra.com/']],
    shots: [['p/epiphra-welcome', 'Welcome screen'], ['p/epiphra-talk', 'Start screen, with voice and text input'], ['p/epiphra-chat', 'A chat about not speaking to a parent'], ['p/epiphra-done', 'End of a session, with the option to save it or view insights'], ['s/epiphra', 'Epiphra website']],
  },
  {
    id: 'afterlight', name: 'Afterlight', demo: 'app', size: [706, 1452], r: '14%/6.8%',
    line: 'A journal that answers each entry with a written reflection and an image.',
    problem: 'An entry can be spoken or typed. Either way, the app has to return a reflection with its own artwork and save the result where it can be found again.',
    facts: [['Role', 'Lead developer'], ['Company', 'Inseed.dev'], ['First iOS prototype', 'Two weeks'], ['Built with', 'React Native, Expo, LLM pipelines, speech-to-text']],
    did: ['Led development and shipped the first iOS prototype in a two-week sprint.', 'Designed the pipeline that takes a voice or text entry through AI reflection and image generation to a saved record.', 'Built voice recording, speech-to-text, the feeds, filters and entry views.', 'Added local-first storage and support for multiple languages.'],
    links: [['App Store', 'https://apps.apple.com/us/app/afterlight-ai/id6769384491'], ['Afterlight website', 'https://afterlight.inseed.dev/']],
    shots: [['p/afterlight-entry', 'A saved entry with its image, voice transcript and AI insight'], ['p/afterlight-write', 'New entry, with write and record tabs'], ['p/afterlight-threads', 'Entries in date order, filtered by feeling'], ['p/afterlight-constellation', 'Topic network, linking feelings and subjects across entries'], ['p/afterlight-timeline', 'Nine entries tagged "Self" on a timeline'], ['p/afterlight-logbook', 'Logbook with a weekly summary'], ['s/afterlight', 'Afterlight website']],
  },
  {
    id: 'newtree-social', name: 'NewTree Social', demo: 'app', size: [904, 1924], r: '10%/4.7%',
    line: 'An app for finding local events and reserving a place.',
    problem: 'The app serves two groups. Members need to find events nearby and book them, while venues and hosts need to publish events and fill the seats.',
    facts: [['Role', 'Team Lead'], ['Company', 'Inseed.dev'], ['Built with', 'React Native']],
    did: ['Led the product, built in React Native.', 'Led work on the member side: event map, local feed, reservations and profiles.', 'Led work on the host side: event creation and pages for venues.'],
    links: [['App Store', 'https://apps.apple.com/us/app/newtree-social/id6776629723'], ['NewTree website', 'https://www.newtreehq.com']],
    shots: [['p/newtree-map', 'Events within 50 miles, on a map of Tampa Bay'], ['p/newtree-home', 'Local feed'], ['p/newtree-event', 'Event page for a meetup in Sarasota'], ['p/newtree-rsvp', 'Confirmed RSVP, with capacity and places left'], ['p/newtree-plans', 'My Events, with recent and past tabs'], ['p/newtree-profile', 'Member profile with interests and upcoming RSVPs'], ['p/newtree-host', 'Venue profile with its upcoming events'], ['p/newtree-location', 'Setting a search location on the map']],
  },
  {
    id: 'artizan', name: 'Artizan', demo: 'app', size: [896, 1928], r: '9%/4.2%',
    line: 'Artist prices, auctions and collection records in one app.',
    problem: 'Art market data is spread across auction houses, marketplaces and art portals. Artizan collects it so that a collector can follow an artist’s prices and keep records of the works they own.',
    facts: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Inseed.dev'], ['Built with', 'React Native, Node.js, data pipelines, image recognition']],
    did: ['Led the mobile app and the Node.js services behind it.', 'Built the pipelines that gather data from marketplaces, exhibitions, auctions and art portals.', 'Built artist recognition from an uploaded photo.', 'Added price trends, recommendations, nearby auctions and alerts for followed artists.'],
    links: [['App Store', 'https://apps.apple.com/us/app/artizanai/id6451500125']],
    shots: [['p/art-watchlist', 'Artist watchlist with prices and percentage change'], ['p/art-auctions', 'Auction listings from Bonhams and Bruun Rasmussen'], ['p/art-events', 'Exhibitions and fairs, listed with distance'], ['p/art-news', 'Art news feed'], ['p/art-scan', 'Adding an artwork from a photo, step 1 of 5'], ['p/art-valuation', 'Collection inventory with prices and insured values'], ['p/art-sales', 'Sale form with buyer details and price'], ['p/art-cover', 'Launch screen']],
  },
  {
    id: 'vogue-hong-kong', name: 'Vogue Hong&nbsp;Kong', demo: 'figure', short: '890 GB media migration',
    line: 'Moving 890 GB of media from AWS to DigitalOcean.',
    problem: 'The magazine’s website and its media library were in production on AWS. Both had to move to DigitalOcean, including 890 GB of files.',
    facts: [['Role', 'Team Lead, Full-Stack Engineer'], ['Company', 'Milologic'], ['Built with', 'AWS S3, DigitalOcean, Docker, WordPress']],
    did: ['Planned and ran the migration.', 'Copied the media in staged syncs and checked the backups.', 'Set up WordPress in Docker on the new servers.'],
    links: [['Vogue Hong Kong website', 'https://www.voguehk.com/zh/']], shots: [],
  },
  {
    id: 'metalbox-ai', name: 'Metalbox AI', demo: 'web', short: 'Many AI models, one subscription',
    line: 'Many AI models in one workspace, on one subscription.',
    problem: 'Using several AI models usually means a separate app and a separate bill for each. Metalbox AI puts them behind one chat.',
    facts: [['Role', 'Sole developer'], ['Company', 'Personal project'], ['Built with', 'Next.js, React, TypeScript, Tailwind CSS, Node.js, Python']],
    did: ['Built the interface, the APIs and sign-in.', 'Connected several language models to a single chat.', 'Set up the infrastructure and deployment, and I still run it.'],
    links: [['Metalbox AI', 'https://metalboxai.com/']],
    shots: [['s/metalbox-2', 'Model routing, which picks a model for each question'], ['s/metalbox-3', 'Creative Studio, for images, transcription and documents'], ['s/metalbox-4', 'List of available models']],
  },
  {
    id: 'careerai', name: 'CareerAI', demo: 'web', short: 'Resume and cover letter builder',
    line: 'A resume and cover letter builder that uses AI to write the draft.',
    problem: 'Applicants are expected to tailor a resume and cover letter to each job. CareerAI drafts both from the job they are applying for.',
    facts: [['Role', 'Senior Software Engineer'], ['Company', 'Maven Solutions, 2022 to 2024'], ['Built with', 'React, TypeScript, Redux Toolkit, Node.js, Express, MySQL, OpenAI, AWS']],
    did: ['Worked on both the React app and the Express API.', 'Used OpenAI to write resumes and cover letters for a specific job.', 'Built export to PDF and Word.', 'Wrote the MySQL models and queries.'],
    links: [['CareerAI', 'https://www.careerai.io/']],
    shots: [['s/careerai-2', 'Resume matcher, scoring a resume against a job description'], ['s/careerai-3', 'Cover letter editor with tone settings']],
  },
  {
    id: 'learnt', name: 'Learnt', demo: 'web', short: 'Backend for a workplace training app',
    line: 'A workplace training platform. I worked on the backend for its mobile app.',
    problem: 'Learnt is used by companies to train their staff. Its mobile app needed backend services of its own.',
    facts: [['Role', 'Senior Backend Developer'], ['Company', 'EB Pearls, Apr 2021 to Jan 2022'], ['Built with', 'Node.js, Firestore, Google Cloud Functions']],
    did: ['Built Node.js microservices for the mobile app.', 'Worked with Firestore for data and Google Cloud Functions for serverless code.'],
    note: 'My work was behind the mobile app. The recording and screens show the public Learnt website as it is today.',
    links: [['Learnt website', 'https://learntbusiness.com.au/']],
    shots: [['s/learnt-1', 'Progress tracking, as described on the Learnt website'], ['s/learnt-2', 'The learning and communication platform']],
  },
  {
    id: 'anydone', name: 'Anydone', demo: 'web', short: 'Virtual assistant in a team workspace',
    line: 'An AI workspace with chat, video calls and tasks. I worked on its virtual assistant.',
    problem: 'Anydone kept a team’s messages, calls and tasks in one workspace. The virtual assistant had to work inside it.',
    facts: [['Role', 'React Developer'], ['Company', 'Treeleaf.ai, Nov 2020 to Apr 2021'], ['Built with', 'React']],
    did: ['Worked on the virtual assistant’s interface in React.'],
    note: 'Anydone is now a company with several AI products. The recording and screens show its current website.',
    links: [['Anydone website', 'https://www.anydone.com/']],
    shots: [['s/anydone-1', 'Current products: Flowcess, Ch8 HQ and Anydone Projects'], ['s/anydone-2', 'About Anydone']],
  },
  {
    id: 'hamro-service', name: 'Hamro Service', demo: 'web', short: 'Local marketplace for Nepal',
    line: 'A marketplace for groceries, food and household goods from local shops in Nepal.',
    problem: 'Buying from several neighbourhood shops normally takes several orders. Hamro Service puts them in one basket and offers cash on delivery.',
    facts: [['Available on', 'Web and Android'], ['Built with', 'TypeScript, React, Node.js']],
    didTitle: 'What it does',
    did: ['Sells from bakeries, grocers, restaurants and household stores through one site.', 'Gives each vendor a page, with search and categories across all of them.', 'Runs as a website and an Android app.'],
    links: [['Hamro Service', 'https://www.hamroservice.com.np/']],
    shots: [['s/hamro-2', 'Products from different vendors, priced in rupees'], ['s/hamro-3', 'Collections and popular picks'], ['s/hamro-4', 'Vendor directory']],
  },
];
works.forEach((w, i) => { w.ground = i % 2 ? 'black' : 'white'; w.plain = w.name.replace('&nbsp;', ' '); });
const role = w => (w.facts.find(f => f[0] === 'Role') || ['', ''])[1];

const jobs = [
  ['Now', 'Audit Ai', '', ''],
  ['From Jan 2025', 'Inseed.dev', 'Team Lead and Full-Stack Engineer, remote (US)', 'Led Epiphra, Afterlight, NewTree Social and Artizan.'],
  ['Dec 2024 to Jan 2025', 'Milologic', 'Team Lead and Full-Stack Engineer, remote (Singapore)', 'Migrated Vogue Hong Kong to DigitalOcean. Worked on multi-tenant SaaS platforms with custom domains and Keycloak sign-in.'],
  ['Jan 2022 to Oct 2024', 'Maven Solutions', 'Senior Software Engineer, remote (US)', 'Built CareerAI’s resume and cover letter tools with React, Express, MySQL and OpenAI.'],
  ['Apr 2021 to Jan 2022', 'EB Pearls', 'Senior Backend Developer, Lalitpur', 'Built Node.js microservices for the Learnt mobile app, with Firestore and Google Cloud Functions.'],
  ['Nov 2020 to Apr 2021', 'Treeleaf.ai', 'React Developer, Kathmandu', 'Worked on the virtual assistant in Anydone, an AI workspace.'],
  ['Sep 2019 to Aug 2020', 'Hash Technologies', 'Full-Stack Developer, Biratnagar', 'Built a web app with online donations for Hami Nepal, a youth organisation. Mentored junior developers.'],
  ['Mar 2018 to Sep 2019', 'Corpola Tech', 'React Developer', 'Built Gymhub, a React Native app with Firebase push notifications.'],
  ['Sep 2017 to Mar 2018', 'BlendWit International', 'React Developer Intern, Kathmandu', 'Worked in JavaScript and React.'],
];

const skills = [
  ['Mobile', 'React Native, Expo, Firebase, push notifications, app store releases'],
  ['AI', 'OpenAI, Google Gemini, voice assistants, prompt design, memory, guardrails'],
  ['Web', 'React, Next.js, TypeScript, Redux, Tailwind CSS, Material UI, Shopify'],
  ['Backend', 'Node.js, Express, Python, FastAPI, Flask, Kafka'],
  ['Databases', 'PostgreSQL, MySQL, MongoDB, Firestore, Redis, Supabase'],
  ['Cloud', 'AWS, Google Cloud, Azure, DigitalOcean, Vercel, Docker, Kubernetes, CI/CD'],
];

/* The light, as each product would draw it. Centre is the lamp, radius 20. */
const marks = {
  'epiphra': '<circle class="red" r="20"/><circle class="line near" r="20" cx="24"/>',
  'afterlight': '<circle class="red" r="20"/><circle class="ground ecl" r="18.5"/>',
  'newtree-social': '<path class="red" d="M0 40C-6 24-20 14-20 0a20 20 0 1 1 40 0c0 14-14 24-20 40Z"/>' + [[-26, 44], [-14, 60], [8, 64], [26, 52], [28, 34]].map(([x, y]) => `<circle class="ink guest" cx="${x}" cy="${y}" r="3.4" style="--x:${x * 1.5}px;--y:${y * 1.3}px"/>`).join(''),
  'artizan': '<rect class="line" x="-30" y="-30" width="60" height="60"/><circle class="red" r="20"/>',
  'vogue-hong-kong': '<rect class="red haul" x="-1400" y="-2" width="1400" height="4"/><circle class="red" r="20"/>',
  'metalbox-ai': [-45, -27, -9, 9, 27, 45].map(y => `<path class="line draw" pathLength="1" d="M-300 ${y}C-150 ${y}-110 0-20 0"/>`).join('') + '<circle class="red" r="20"/>',
  'learnt': '<circle class="line faint" r="34"/><circle class="arc" r="34" pathLength="1"/><circle class="red" r="14"/>',
  'anydone': '<path class="line" d="M-104 0h84M20 0h-1M-104 0a12 12 0 0 0-12 12v52a12 12 0 0 0 12 12h16l14 18 14-18H-12A12 12 0 0 0 0 64V20"/><circle class="red" r="20"/>',
  'hamro-service': '<path class="line" d="M-270-58Q-120-34 0-46Q60-52 130-62"/>' + [[-210, -51], [-140, -44], [-70, -42]].map(([x, y]) => `<path class="line" d="M${x} ${y}v22"/><circle class="line bulb" cx="${x}" cy="${y + 35}" r="13"/>`).join('') + '<path class="line" d="M0-46v28"/><circle class="red" r="20"/>',
};
const mark = w => marks[w.id] ? `<svg class="mark m-${w.id}" viewBox="-20 -20 40 40" aria-hidden="true">${marks[w.id]}</svg>` : '';

const SIZE = { 's/': [2880, 1800], 'p/afterlight': [706, 1453, '14%/6.8%'], 'p/epiphra': [1080, 2230], 'p/newtree': [904, 1924, '10%/4.7%'], 'p/art': [1242, 2688] };
const img = (src, alt) => {
  const [w, h, r] = SIZE[Object.keys(SIZE).find(k => src.startsWith(k))];
  const web = src[0] === 's';
  return `<img src="/img/${src}.webp" srcset="/img/${src}-sm.webp ${web ? 1200 : 520}w, /img/${src}.webp ${w}w" sizes="${web ? '(max-width:700px) 100vw, 92vw' : '(max-width:700px) 44vw, 22vw'}" width="${w}" height="${h}" alt="${alt}" loading="lazy"${r ? ` style="border-radius:${r}"` : ''}>`;
};
const demo = (w, eager) => w.demo === 'app'
  ? `<video class="phone" width="${w.size[0]}" height="${w.size[1]}" style="border-radius:${w.r}" poster="/video/${w.id}.webp" muted loop playsinline preload="none" aria-label="${w.plain} app, moving through its real screens"><source src="/video/${w.id}.mp4" type="video/mp4"></video>`
  : `<video class="wide" width="1920" height="1200" poster="/video/${w.id}.webp" muted loop playsinline preload="none" aria-label="Recording of the ${w.plain} website"><source src="/video/${w.id}-sm.mp4" type="video/mp4" media="(max-width:700px)"><source src="/video/${w.id}.mp4" type="video/mp4"></video>`;

const rows = list => `<ul class="rows">${list.map(w => `<li><a href="/work/${w.id}/"><strong>${w.name}</strong><span>${w.short || w.line}</span></a><div class="peek${w.demo === 'app' ? ' tall' : ''}" aria-hidden="true">${w.demo === 'figure' ? '<b>890 GB</b>' : `<img src="/video/${w.id}.webp" alt="" loading="lazy"${w.r ? ` style="border-radius:${w.r}"` : ''}>`}</div></li>`).join('')}</ul>`;

const ending = `<section class="ending">
  <div class="stage"><i class="lamp" aria-hidden="true"></i>
  <div class="flood"><h2 class="statement">Tell me what you need built and when it has to ship.</h2><a class="mail" href="mailto:${MAIL}">${MAIL}</a></div></div>
</section>`;

const page = ({ path, title, desc, body, ground = 'black', cls = '' }) => {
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
<meta property="og:image" content="${SITE}/img/share.jpg?v=3">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${{ black: '#000000', white: '#ffffff', red: '#ec1010' }[ground]}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Condensed&family=Special+Gothic&display=swap">
<link rel="stylesheet" href="/style.css">
<script src="/site.js" defer></script>
</head>
<body class="${ground}${cls ? ' ' + cls : ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><a class="logo" href="/">Gaurav Shrestha</a><nav aria-label="Main"><a href="/work/"${at('/work/')}>Work</a><a href="/about/"${at('/about/')}>About</a><a href="/contact/"${at('/contact/')}>Contact</a></nav></header>
<main id="main">
${body}
</main>
<footer><nav aria-label="Footer"><a href="/work/">Work</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="https://www.linkedin.com/in/gauravshresthh">LinkedIn</a><a href="https://github.com/gauravshresthh">GitHub</a></nav><span>Kathmandu, Nepal</span></footer>
</body>
</html>
`;
  const file = path.endsWith('.html') ? '.' + path : `.${path}index.html`;
  mkdirSync(file.slice(0, file.lastIndexOf('/')) || '.', { recursive: true });
  writeFileSync(file, html);
};

/* Home: one pinned stage. The lamp never moves; the scenes change around it. */
page({
  path: '/', cls: 'home', title: 'Gaurav Shrestha, software engineer and team lead',
  desc: 'Software engineer and team lead in Kathmandu, Nepal. Mobile apps, AI products and backends, including Epiphra, Afterlight, NewTree Social and Artizan.',
  body: `<section class="film"><div class="stage">
  <div class="scene street"><img class="portrait" src="/img/portrait.webp" width="1174" height="1196" alt="Gaurav Shrestha in a dark coat on a snowy street at dusk" fetchpriority="high">
    <div class="credit"><h1 class="name" aria-label="Gaurav Shrestha"><span class="l1">Gaur<span class="av">a</span>v</span><span class="l2">Shrestha</span></h1>
    <p>Software engineer and team lead. I build mobile apps with AI in them, and the backends they run on.</p></div></div>
  <div class="scene spoken"><p class="statement">I have built software since 2017. At Inseed.dev I led four mobile apps. I now work at Audit Ai.</p></div>
  ${works.slice(0, 4).map((w, i) => `<article class="scene world ${w.ground}" style="--n:${i}">${demo(w)}<div class="slate"><h2 class="title">${w.name}</h2><p>${w.line}</p><p class="role">${role(w)}</p><a class="go" href="/work/${w.id}/">See ${w.plain}</a></div></article>`).join('\n  ')}
  <i class="lamp" aria-hidden="true"></i>
</div></section>
<section class="more black"><h2 class="heading">More projects</h2>${rows(works.slice(4))}<a class="go" href="/work/">All ten projects</a></section>
<section class="place white"><h2 class="title">Kathmandu, Nepal</h2><div><p>I live in Kathmandu and have worked remotely since 2022, for Maven Solutions and Inseed.dev in the US and Milologic in Singapore.</p><a class="go" href="/about/">Experience and skills</a></div></section>
${ending}`,
});

/* Work */
page({
  path: '/work/', cls: 'index', title: 'Work by Gaurav Shrestha', desc: 'Ten projects by Gaurav Shrestha, with his role on each and what he built.',
  body: `<section class="more"><h1 class="title">Work</h1><p class="intro">Ten projects, starting with the four apps I led at Inseed.dev.</p>${rows(works)}</section>`,
});

/* Projects */
works.forEach((w, i) => {
  const next = works[(i + 1) % works.length];
  page({
    path: `/work/${w.id}/`, ground: w.ground, cls: `project d-${w.demo}`, title: `${w.plain}, by Gaurav Shrestha`, desc: w.line,
    body: `<section class="world head">${mark(w)}${w.demo === 'app' ? demo(w, true) : ''}<div class="slate"><h1 class="title${w.demo === 'app' ? '' : ' big'}${w.id === 'careerai' ? ' career' : ''}">${w.name}</h1><p>${w.line}</p></div></section>
${w.demo === 'web' ? `<section class="demo">${demo(w)}</section>\n` : w.demo === 'figure' ? '<section class="figure"><p>890 GB</p><p class="caption">Media moved from AWS to DigitalOcean</p></section>\n' : ''}<section class="problem"><p class="statement">${w.problem}</p></section>
<section class="record"><div><h2 class="heading">${w.didTitle || 'What I did'}</h2><ul>${w.did.map(d => `<li>${d}</li>`).join('')}</ul>${w.note ? `<p class="caption">${w.note}</p>` : ''}</div>
<div><dl>${w.facts.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><p class="links">${w.links.map(([t, u]) => `<a class="go" href="${u}">${t}</a>`).join('')}</p></div></section>
${w.shots.length ? `<section class="shots"><h2 class="heading">Screens</h2><ul>${w.shots.map(([s, a]) => `<li${s[0] === 's' ? ' class="full"' : ''}><figure>${img(s, a.replace(/"/g, '&quot;'))}<figcaption class="caption">${a}</figcaption></figure></li>`).join('')}</ul></section>\n` : ''}<a class="next ${next.ground}" href="/work/${next.id}/"><span>Next project</span><strong class="title">${next.name}</strong></a>`,
  });
});

/* About */
page({
  path: '/about/', cls: 'about', title: 'About Gaurav Shrestha', desc: 'Gaurav Shrestha’s experience, skills and education. React intern in 2017, later team lead on four mobile apps at Inseed.dev.',
  body: `<section class="lead"><h1 class="title">About</h1><p class="statement">I started as a React intern in Kathmandu in 2017. I moved into backend work at EB Pearls, worked across the full stack at Maven Solutions, and went on to lead teams at Milologic and Inseed.dev.</p></section>
<section class="years"><h2 class="heading">Experience</h2><ol>${jobs.map(([t, c, r, d], i) => `<li${i ? '' : ' class="now"'}><h3>${c}</h3><p class="when">${t}</p>${r || d ? `<div>${r && `<p class="role">${r}</p>`}${d && `<p>${d}</p>`}</div>` : ''}</li>`).join('')}</ol></section>
<section class="kit white"><div><h2 class="heading">Skills</h2><dl>${skills.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>
<div><h2 class="heading">Education</h2><dl><dt>2025</dt><dd>Master’s in Computer Science and IT, Tribhuvan University</dd><dt>2019</dt><dd>Bachelor’s in Computer Science and IT, Samriddhi College</dd></dl></div></section>
${ending}`,
});

/* Contact: the light has arrived */
page({
  path: '/contact/', ground: 'red', cls: 'contact', title: 'Contact Gaurav Shrestha', desc: 'Email Gaurav Shrestha about a mobile app, AI product or backend.',
  body: `<section class="lead"><h1 class="title">Email me</h1><div><a class="mail" href="mailto:${MAIL}">${MAIL}</a><p>Say what the product does and what state it is in. If there is a deadline, include it.</p></div></section>`,
});

page({ path: '/404.html', title: 'Page not found', desc: 'There is no page at this address.', body: '<section class="lead"><h1 class="title">Page not found</h1><div><p>There is no page at this address. It may have moved.</p><a class="go" href="/">Home</a> <a class="go" href="/work/">Work</a></div></section>' });
