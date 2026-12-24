import fs from 'node:fs';
import path from 'node:path';

const sourceDir = 'services/details';
const outputDir = path.join(sourceDir, 'features');

const files = fs.readdirSync(sourceDir)
  .filter(file => file.endsWith('.html'))
  .sort();

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[char]);

const slugify = value => value.toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

if (files.length !== 36) {
  throw new Error(`Expected 36 parent pages, found ${files.length}`);
}

if (fs.existsSync(outputDir) && fs.readdirSync(outputDir).length > 0) {
  throw new Error('Feature output directory is not empty. Stopping to protect existing files.');
}

fs.mkdirSync(outputDir, { recursive: true });

let total = 0;
const errors = [];

for (const file of files) {
  const parentPath = path.join(sourceDir, file);
  let html = fs.readFileSync(parentPath, 'utf8');

  const parentTitle = html.match(/<h1>([\s\S]*?)<\/h1>/i)?.[1]
    ?.replace(/<[^>]*>/g, '').trim();

  const sectionLabel = html.match(
    /<section class="service-details section">[\s\S]*?<div class="section-label">([\s\S]*?)<\/div>/i
  )?.[1]?.replace(/<[^>]*>/g, '').trim() || 'PROJECT FEATURES';

  if (!parentTitle) {
    errors.push(`${file}: missing parent heading`);
    continue;
  }

  const pattern = /<div class="service-detail-item">\s*<span>(\d+)<\/span>\s*<h3>([\s\S]*?)<\/h3>\s*<\/div>/g;

  const matches = [...html.matchAll(pattern)];

  if (matches.length !== 4) {
    errors.push(`${file}: expected 4 features, found ${matches.length}`);
    continue;
  }

  const parentSlug = path.basename(file, '.html');
  const parentTitleSafe = escapeHtml(parentTitle);

  html = html.replace(pattern, (_, number, rawTitle) => {
    const title = rawTitle.replace(/<[^>]*>/g, '').trim();
    const slug = `${parentSlug}-${slugify(title)}`;
    const safeTitle = escapeHtml(title);
    const outputFile = `${slug}.html`;

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#06112c">
  <meta name="description" content="${safeTitle}: Explore this project feature from D.LOVE and discuss how it can support your business requirements.">
  <title>${safeTitle} | D.LOVE</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../../assets/css/style.css">
  <link rel="stylesheet" href="../../../assets/css/services.css">
</head>
<body class="service-page">
  <header class="header">
    <a class="brand" href="../../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <nav class="nav service-nav">
      <a href="../../../index.html#home">Home</a>
      <a href="../${file}">${parentTitleSafe}</a>
      <a href="../../../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>

  <main>
    <section class="service-hero section">
      <a class="service-back" href="../${file}">← Back to ${parentTitleSafe}</a>
      <div class="section-label">D.LOVE / ${escapeHtml(sectionLabel)}</div>
      <div class="service-hero-icon">✦</div>
      <h1>${safeTitle}</h1>
      <h2>A project feature planned around your business requirements.</h2>
      <p>${safeTitle} can form part of a wider ${parentTitleSafe.toLowerCase()} solution. We can discuss how it should work, who will use it, and how it can support your objectives.</p>
      <div class="service-actions">
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${encodeURIComponent(`Hello D.LOVE, I am interested in ${title} as part of ${parentTitle}. I would like to discuss my project requirements.`)}" target="_blank" rel="noopener noreferrer">Discuss This Feature ↗</a>
        <a class="button button-secondary" href="../${file}">Explore Parent Service</a>
      </div>
    </section>

    <section class="service-details section">
      <div class="section-label">FEATURE OVERVIEW</div>
      <h2>Designed around <span class="gradient-text">your needs.</span></h2>
      <p class="service-section-copy">The implementation of ${safeTitle.toLowerCase()} will depend on your users, workflows, technical requirements and agreed project scope.</p>
      <div class="service-deliverables">
        <div class="service-detail-item"><span>01</span><h3>Requirements and functionality planning</h3></div>
        <div class="service-detail-item"><span>02</span><h3>User experience and solution design</h3></div>
        <div class="service-detail-item"><span>03</span><h3>Development, testing and refinement</h3></div>
      </div>
    </section>

    <section class="service-process section">
      <div class="section-label">POTENTIAL BUSINESS VALUE</div>
      <h2>Focused on useful <span class="gradient-text">outcomes.</span></h2>
      <ul class="service-benefits">
        <li>Address a clearly defined business or user requirement.</li>
        <li>Fit into the wider solution and its intended workflows.</li>
        <li>Provide room for testing, feedback and improvement.</li>
      </ul>
    </section>

    <section class="service-process section">
      <div class="section-label">HOW WE APPROACH IT</div>
      <h2>From idea <span class="gradient-text">to implementation.</span></h2>
      <div class="service-steps">
        <div class="service-step"><span>01</span><h3>Understand the requirement.</h3></div>
        <div class="service-step"><span>02</span><h3>Agree on the feature scope.</h3></div>
        <div class="service-step"><span>03</span><h3>Design and develop the solution.</h3></div>
        <div class="service-step"><span>04</span><h3>Test and prepare delivery.</h3></div>
      </div>
      <p class="service-section-copy">The final functionality, timeline and delivery arrangements are agreed before development begins.</p>
    </section>

    <section class="service-cta section">
      <div class="contact-panel">
        <div class="section-label">HAVE THIS FEATURE IN MIND?</div>
        <h2>Let's bring your<br><span class="gradient-text">idea to life.</span></h2>
        <p>Tell us what you need and how you want this feature to work.</p>
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${encodeURIComponent(`Hello D.LOVE, I want to discuss ${title} for my project.`)}" target="_blank" rel="noopener noreferrer">Start a Conversation ↗</a>
        <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(`${title} Enquiry`)}">Email D.LOVE</a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <a class="brand" href="../../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <p>Turning Ideas Into Digital Reality.</p>
    <a href="../${file}">Back to ${parentTitleSafe} ↗</a>
  </footer>
  <script src="../../../assets/js/main.js"></script>
</body>
</html>`;

    fs.writeFileSync(path.join(outputDir, outputFile), page);
    total++;

    return `<a class="service-detail-item" href="features/${outputFile}" aria-label="Explore ${safeTitle}">
      <span>${number}</span>
      <h3>${safeTitle}</h3>
    </a>`;
  });

  fs.writeFileSync(parentPath, html);
  console.log(`${parentTitle}: 4 feature links created`);
}

if (errors.length) {
  console.error('\nERRORS:\n' + errors.join('\n'));
  process.exit(1);
}

if (total !== 144) {
  throw new Error(`Expected 144 feature pages, created ${total}`);
}

console.log(`\nSUCCESS: ${total} feature pages created.`);
console.log(`Parent pages updated: ${files.length}`);
