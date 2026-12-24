import fs from 'node:fs';

const projects = [
  {
    slug: 'intelligent-ai-platform',
    title: 'Intelligent AI Platform',
    category: 'AI TECHNOLOGY',
    status: 'IN DEVELOPMENT',
    icon: '✳',
    headline: 'Building an intelligent platform for modern AI workflows.',
    intro: 'A developing AI technology platform focused on bringing model discovery, intelligent capabilities and creative workflows into one organized environment.',
    purpose: 'The project aims to make it easier to explore AI capabilities, understand available models and organize different kinds of AI-powered work.',
    capabilities: [
      'AI model discovery and catalogue exploration.',
      'Organized access to different AI capabilities.',
      'Creative and productivity-focused workflows.'
    ],
    approach: [
      'Define the platform architecture and requirements.',
      'Develop the model catalogue and discovery experience.',
      'Build and integrate selected AI capabilities.',
      'Test reliability, usability and deployment readiness.'
    ],
    note: 'This platform is in development. The capabilities described represent its direction and planned scope, not a claim that every feature is already available.'
  },
  {
    slug: 'global-esim-experience',
    title: 'Global eSIM Experience',
    category: 'WEB · DIGITAL COMMERCE',
    status: 'IN DEVELOPMENT',
    icon: '◈',
    headline: 'A digital storefront concept for international connectivity.',
    intro: 'A developing eSIM marketplace concept designed to help travellers and international users explore digital connectivity packages for destinations around the world.',
    purpose: 'The goal is to create a straightforward experience for discovering destination coverage, comparing available packages and understanding the eSIM purchasing journey.',
    capabilities: [
      'Destination-focused eSIM package discovery.',
      'Package information and coverage presentation.',
      'A streamlined digital purchase experience.'
    ],
    approach: [
      'Organize destination and package information.',
      'Design the storefront and browsing experience.',
      'Integrate supported eSIM service capabilities.',
      'Test the customer journey and prepare launch.'
    ],
    note: 'The marketplace is in development. Package availability, supported destinations and purchasing functionality depend on service-provider integration and launch readiness.'
  },
  {
    slug: 'dlove-agency-website',
    title: 'D.LOVE Agency Website',
    category: 'WEB DESIGN · DEVELOPMENT',
    status: 'IN DEVELOPMENT',
    icon: 'D.',
    headline: 'A global digital presence for technology and creative services.',
    intro: 'The official D.LOVE agency website is being developed to present services, explain capabilities, showcase project work and make it easier for businesses worldwide to start a conversation.',
    purpose: 'The website is designed to give prospective clients a clear understanding of the agency, its services and how to make a project enquiry.',
    capabilities: [
      'Dedicated pages explaining agency services.',
      'A structured project and feature showcase.',
      'Contact and project-enquiry pathways.'
    ],
    approach: [
      'Define the agency brand and website structure.',
      'Create responsive page layouts and navigation.',
      'Develop service pages and project information.',
      'Validate links, content and mobile presentation.'
    ],
    note: 'The website is being developed. Its project descriptions and service information should not be interpreted as a claim that every listed service or project is already completed.'
  }
];

const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

for (const p of projects) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#06112c">
  <meta name="description" content="${esc(p.intro)}">
  <title>${esc(p.title)} | D.LOVE Projects</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css">
  <link rel="stylesheet" href="../assets/css/services.css">
</head>
<body class="service-page project-page">
  <header class="header">
    <a class="brand" href="../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <nav class="nav service-nav">
      <a href="../index.html#home">Home</a>
      <a href="../index.html#services">Services</a>
      <a href="../index.html#work">Our Work</a>
      <a href="../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>
  <main>
    <section class="service-hero section">
      <nav class="service-breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html#home">Home</a><span class="breadcrumb-separator">/</span>
        <a href="../index.html#work">Our Work</a><span class="breadcrumb-separator">/</span>
        <span aria-current="page">${esc(p.title)}</span>
      </nav>
      <div class="section-label">D.LOVE / SELECTED PROJECT</div>
      <div class="service-hero-icon">${p.icon}</div>
      <p class="project-status-label">${esc(p.category)} · ${esc(p.status)}</p>
      <h1>${esc(p.title)}</h1>
      <h2>${esc(p.headline)}</h2>
      <p>${esc(p.intro)}</p>
      <div class="service-actions">
        <a class="button button-primary" href="../index.html#contact">Discuss a Similar Project ↗</a>
        <a class="button button-secondary" href="../index.html#work">Back to Our Work</a>
      </div>
    </section>

    <section class="service-process section">
      <div class="section-label">PROJECT OVERVIEW</div>
      <h2>The idea behind <span class="gradient-text">the project.</span></h2>
      <p class="service-section-copy">${esc(p.purpose)}</p>
    </section>

    <section class="service-details section">
      <div class="section-label">PLANNED CAPABILITIES</div>
      <h2>What the project <span class="gradient-text">aims to deliver.</span></h2>
      <div class="service-deliverables">
        ${p.capabilities.map((item, i) => `<div class="service-detail-item"><span>0${i + 1}</span><h3>${esc(item)}</h3></div>`).join('\n        ')}
      </div>
    </section>

    <section class="service-process section">
      <div class="section-label">DEVELOPMENT APPROACH</div>
      <h2>From concept <span class="gradient-text">to delivery.</span></h2>
      <div class="service-steps">
        ${p.approach.map((item, i) => `<div class="service-step"><span>0${i + 1}</span><h3>${esc(item)}</h3></div>`).join('\n        ')}
      </div>
    </section>

    <section class="service-process section">
      <div class="project-disclaimer">
        <strong>Development status: ${esc(p.status)}</strong>
        <p>${esc(p.note)}</p>
      </div>
    </section>

    <section class="service-cta section">
      <div class="contact-panel">
        <div class="section-label">HAVE A SIMILAR IDEA?</div>
        <h2>Let's build something<br><span class="gradient-text">meaningful together.</span></h2>
        <p>Tell us about your goals, requirements and the digital experience you want to create.</p>
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${encodeURIComponent(`Hello D.LOVE, I viewed your ${p.title} project and would like to discuss a similar project.`)}" target="_blank" rel="noopener noreferrer">Discuss on WhatsApp ↗</a>
        <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(`Project enquiry - ${p.title}`)}">Email D.LOVE</a>
      </div>
    </section>
  </main>
  <footer class="footer">
    <a class="brand" href="../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <p>Turning Ideas Into Digital Reality.</p>
    <a href="../index.html#work">Back to Our Work ↗</a>
  </footer>
  <script src="../assets/js/main.js"></script>
</body>
</html>`;
  fs.writeFileSync(`projects/${p.slug}.html`, html);
}

const homepage = 'index.html';
let html = fs.readFileSync(homepage, 'utf8');
const start = html.indexOf('    <section class="work section" id="work">');
const end = html.indexOf('    </section>', html.indexOf('<p class="work-note">', start));

if (start < 0 || end < 0) throw new Error('Could not safely locate homepage project section.');

const section = `    <section class="work section" id="work">
      <div class="section-heading">
        <div><div class="section-label">03 / SELECTED WORK</div><h2>Ideas in <span class="gradient-text">progress.</span></h2></div>
        <p>A growing collection of technology and creative projects.</p>
      </div>
      <div class="work-grid">
        <a class="project-card project-large" href="projects/intelligent-ai-platform.html">
          <div class="project-art art-ai"><span class="art-symbol">D<span>.</span></span><span class="art-orbit"></span><span class="art-caption">INTELLIGENCE / ENGINEERING</span></div>
          <div class="project-info"><div><span class="project-type">AI TECHNOLOGY · IN DEVELOPMENT</span><h3>Intelligent AI Platform</h3></div><span class="project-index">01</span></div>
          <p>A developing AI platform focused on model discovery, intelligent capabilities and creative workflows.</p>
          <span class="project-link">Explore project details ↗</span>
        </a>
        <a class="project-card" href="projects/global-esim-experience.html">
          <div class="project-art art-web"><span class="window-dots">● ● ●</span><span class="web-shape">WEB<span>+</span></span><span class="art-caption">DESIGN / DEVELOPMENT</span></div>
          <div class="project-info"><div><span class="project-type">WEB · IN DEVELOPMENT</span><h3>Global eSIM Experience</h3></div><span class="project-index">02</span></div>
          <p>A developing digital storefront concept for global connectivity and eSIM packages.</p>
          <span class="project-link">Explore project details ↗</span>
        </a>
        <a class="project-card" href="projects/dlove-agency-website.html">
          <div class="project-art art-agency">
            <span class="agency-glow"></span>
            <span class="agency-mark">D<span>.</span>LOVE</span>
            <span class="art-caption">GLOBAL TECHNOLOGY / CREATIVE AGENCY</span>
          </div>
          <div class="project-info">
            <div><span class="project-type">WEB DESIGN · IN DEVELOPMENT</span><h3>D.LOVE Agency Website</h3></div>
            <span class="project-index">03</span>
          </div>
          <p>The official agency website, designed to present digital services and connect with clients worldwide.</p>
          <span class="project-link">Explore project details ↗</span>
        </a>
      </div>
      <p class="work-note">Project descriptions reflect development work and concepts. Completion status is stated transparently.</p>
    </section>`;

html = html.slice(0, start) + section + html.slice(end + '    </section>'.length);
fs.writeFileSync(homepage, html);

const cssPath = 'assets/css/style.css';
let css = fs.readFileSync(cssPath, 'utf8');
if (!css.includes('/* D.LOVE PROJECT SHOWCASE LINKS */')) {
  css += `

/* D.LOVE PROJECT SHOWCASE LINKS */
.project-card {
  display: block;
  color: inherit;
  text-decoration: none;
}
.project-card:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 5px;
}
.project-link {
  display: inline-block;
  margin-top: 15px;
  color: var(--cyan);
  font-size: 12px;
  font-weight: 700;
}
.project-status-label {
  display: inline-block;
  margin: 0 0 16px;
  padding: 8px 12px;
  border: 1px solid #087cf588;
  border-radius: 4px;
  color: var(--cyan);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}
.project-disclaimer {
  padding: 24px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--cyan);
  border-radius: 8px;
  background: #0a1835;
}
.project-disclaimer strong {
  color: var(--cyan);
}
.project-disclaimer p {
  margin-top: 12px;
  color: var(--muted);
  line-height: 1.8;
}
`;
  fs.writeFileSync(cssPath, css);
}

console.log('Created 3 project case-study pages.');
console.log('Updated homepage project cards.');
console.log('Added project showcase styling.');
