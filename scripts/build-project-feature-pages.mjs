import fs from 'node:fs';
import path from 'node:path';

const projects = [
  {
    file: 'intelligent-ai-platform.html',
    title: 'Intelligent AI Platform',
    slug: 'intelligent-ai-platform',
    features: [
      ['AI Model Discovery and Catalogue Exploration', 'Explore and organize information about available AI models, providers and supported capabilities.', 'A structured discovery experience helps users understand model options and identify suitable tools for different tasks.'],
      ['Organized Access to AI Capabilities', 'Bring different AI capabilities into a clear and organized environment.', 'A capability-focused structure makes it easier to navigate AI tools and understand their intended uses.'],
      ['Creative and Productivity Workflows', 'Create organized workflows for creative tasks, productivity and intelligent digital work.', 'Connected workflows can help users manage tasks more efficiently and bring different capabilities together.']
    ]
  },
  {
    file: 'global-esim-experience.html',
    title: 'Global eSIM Experience',
    slug: 'global-esim-experience',
    features: [
      ['Destination-Focused eSIM Package Discovery', 'Help customers explore eSIM availability and package options by destination.', 'Clear destination discovery makes it easier to understand connectivity options before travelling.'],
      ['Package Information and Coverage Presentation', 'Present package information, supported destinations, data allowances and validity details clearly.', 'Well-organized package information helps customers compare available options and make informed choices.'],
      ['Streamlined Digital Purchase Experience', 'Design a straightforward digital journey for selecting and purchasing supported eSIM packages.', 'A clear purchase journey can reduce confusion and help customers move from discovery to checkout.']
    ]
  },
  {
    file: 'dlove-agency-website.html',
    title: 'D.LOVE Agency Website',
    slug: 'dlove-agency-website',
    features: [
      ['Dedicated Pages Explaining Agency Services', 'Give each agency service a dedicated page with clear explanations, deliverables and enquiry pathways.', 'Dedicated service pages help visitors understand the agency offering and find the services relevant to their needs.'],
      ['Structured Project and Feature Showcase', 'Present selected projects and their individual capabilities through organized project pages.', 'A structured showcase gives visitors a clearer view of project direction, features and development progress.'],
      ['Contact and Project-Enquiry Pathways', 'Make it easy for prospective clients to contact the agency and submit project enquiries.', 'Clear contact pathways help interested visitors take the next step toward discussing a project.']
    ]
  }
];

const outDir = 'projects/details';
fs.mkdirSync(outDir, { recursive: true });

function slugify(value) {
  return value.toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

let created = 0;

for (const project of projects) {
  const parentPath = path.join('projects', project.file);
  let parent = fs.readFileSync(parentPath, 'utf8');

  const cards = project.features.map((feature, index) => {
    const [title] = feature;
    const slug = `${project.slug}-${slugify(title)}`;
    const filename = `${slug}.html`;

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(feature[1])}">
  <title>${escapeHtml(title)} | ${escapeHtml(project.title)} | D.LOVE</title>
  <link rel="stylesheet" href="../../assets/css/style.css">
  <link rel="stylesheet" href="../../assets/css/services.css">
</head>
<body class="service-page">
  <header class="service-nav">
    <a class="brand" href="../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <nav>
      <a href="../../index.html#home">Home</a>
      <a href="../../index.html#services">Services</a>
      <a href="../${project.file}">Project</a>
      <a href="../../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>

  <main class="service-main">
    <section class="service-hero section">
      <nav class="service-breadcrumb" aria-label="Breadcrumb">
        <a href="../../index.html">Home</a>
        <span class="breadcrumb-separator">/</span>
        <a href="../${project.file}">${escapeHtml(project.title)}</a>
        <span class="breadcrumb-separator">/</span>
        <span aria-current="page">${escapeHtml(title)}</span>
      </nav>
      <div class="section-label">PROJECT FEATURE ${String(index + 1).padStart(2, '0')}</div>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(feature[1])}</p>
      <div class="service-hero-actions">
        <a class="button button-primary" href="../../index.html#contact">Discuss a Similar Project ↗</a>
        <a class="button button-secondary" href="../${project.file}">Back to Project</a>
      </div>
    </section>

    <section class="service-process section">
      <div class="section-label">FEATURE OVERVIEW</div>
      <h2>Understanding this <span class="gradient-text">capability.</span></h2>
      <p class="service-section-copy">${escapeHtml(feature[1])}</p>
    </section>

    <section class="service-details section">
      <div class="section-label">PURPOSE AND VALUE</div>
      <h2>Why this feature <span class="gradient-text">matters.</span></h2>
      <div class="service-deliverables">
        <div class="service-detail-item"><span>01</span><h3>${escapeHtml(feature[2])}</h3></div>
        <div class="service-detail-item"><span>02</span><h3>Designed to fit into the wider ${escapeHtml(project.title)} experience.</h3></div>
        <div class="service-detail-item"><span>03</span><h3>Planned with usability, clarity and future development in mind.</h3></div>
      </div>
    </section>

    <section class="service-process section">
      <div class="section-label">DEVELOPMENT APPROACH</div>
      <h2>From planning <span class="gradient-text">to implementation.</span></h2>
      <div class="service-steps">
        <div class="service-step"><span>01</span><h3>Define requirements and intended user needs.</h3></div>
        <div class="service-step"><span>02</span><h3>Plan the structure and user experience.</h3></div>
        <div class="service-step"><span>03</span><h3>Develop and integrate the feature.</h3></div>
        <div class="service-step"><span>04</span><h3>Test functionality, usability and reliability.</h3></div>
      </div>
    </section>

    <section class="service-process section">
      <div class="project-disclaimer">
        <strong>PROJECT STATUS: IN DEVELOPMENT</strong>
        <p>This page describes a planned project capability. It does not claim that the feature is fully implemented or publicly available.</p>
      </div>
    </section>

    <section class="service-cta section">
      <h2>Let's build something <span class="gradient-text">meaningful together.</span></h2>
      <a class="button button-primary" href="https://wa.me/2347042095015?text=Hello%20D.LOVE%2C%20I%20would%20like%20to%20discuss%20${encodeURIComponent(title)}." target="_blank" rel="noopener noreferrer">Discuss on WhatsApp ↗</a>
      <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(title)}">Email D.LOVE</a>
    </section>
  </main>

  <footer class="service-footer">
    <a href="../${project.file}">Back to ${escapeHtml(project.title)} ↗</a>
    <a href="../../index.html">D.LOVE Home</a>
  </footer>
  <script src="../../assets/js/main.js"></script>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, filename), page);
    created++;

    return `<a class="service-detail-item" href="details/${filename}"><span>${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(title)}</h3><span class="service-arrow">Explore feature ↗</span></a>`;
  });

  const replacement = `<div class="service-deliverables">\n        ${cards.join('\n        ')}\n      </div>`;
  const pattern = /<div class="service-deliverables">[\s\S]*?<\/div>/;

  if (!pattern.test(parent)) {
    throw new Error(`Could not locate capability cards in ${parentPath}`);
  }

  parent = parent.replace(pattern, replacement);
  fs.writeFileSync(parentPath, parent);
}

console.log(`Created ${created} project feature pages.`);
console.log('Connected all nine feature links to their parent project pages.');
