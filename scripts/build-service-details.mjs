import fs from 'node:fs';
import path from 'node:path';

const services = [
  'software-development',
  'websites-web-apps',
  'ai-automation',
  'mobile-applications',
  'branding-design',
  'digital-solutions'
];

const output = path.join('services', 'details');
fs.mkdirSync(output, { recursive: true });

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;',
  '"': '&quot;', "'": '&#39;'
})[char]);

const slugify = value => value.toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

let total = 0;

for (const service of services) {
  const file = path.join('services', `${service}.html`);
  let html = fs.readFileSync(file, 'utf8');

  const heading = html.match(/<h1>(.*?)<\/h1>/i);
  const parentTitle = heading?.[1] || service;
  const itemPattern = /<div class="service-detail-item"><span>(\d+)<\/span><h3>(.*?)<\/h3><\/div>/g;

  let count = 0;

  html = html.replace(itemPattern, (_, number, rawTitle) => {
    const title = rawTitle.replace(/<[^>]*>/g, '').trim();
    const slug = `${service}-${slugify(title)}`;
    const safeTitle = escapeHtml(title);

    count++;
    total++;

    const detailPage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#06112c">
  <meta name="description" content="${safeTitle} by D.LOVE. Explore this ${escapeHtml(parentTitle)} solution and discuss your project.">
  <title>${safeTitle} | D.LOVE</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../assets/css/style.css">
  <link rel="stylesheet" href="../../assets/css/services.css">
</head>
<body class="service-page">
  <header class="header">
    <a class="brand" href="../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <nav class="nav service-nav">
      <a href="../../index.html#home">Home</a>
      <a href="../${service}.html">Back to ${escapeHtml(parentTitle)}</a>
      <a href="../../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>
  <main>
    <section class="service-hero section">
      <a class="service-back" href="../${service}.html">← Back to ${escapeHtml(parentTitle)}</a>
      <div class="section-label">D.LOVE / ${escapeHtml(parentTitle)}</div>
      <div class="service-hero-icon">✦</div>
      <h1>${safeTitle}</h1>
      <h2>A solution shaped around your business goals.</h2>
      <p>We discuss your requirements for ${safeTitle.toLowerCase()}, understand the problem you want to solve, and plan an appropriate solution around your users, operations and objectives.</p>
      <div class="service-actions">
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${encodeURIComponent(`Hello D.LOVE, I am interested in ${title} under ${parentTitle}. I would like to discuss my project.`)}" target="_blank" rel="noopener noreferrer">Discuss This Service ↗</a>
        <a class="button button-secondary" href="../${service}.html">Explore Related Services</a>
      </div>
    </section>
    <section class="service-details section">
      <div class="section-label">WHAT THIS CAN INCLUDE</div>
      <h2>Planned around <span class="gradient-text">your requirements.</span></h2>
      <p class="service-section-copy">Depending on the agreed project scope, this service may include:</p>
      <div class="service-deliverables">
        <div class="service-detail-item"><span>01</span><h3>Requirements and project planning</h3></div>
        <div class="service-detail-item"><span>02</span><h3>Solution design and development</h3></div>
        <div class="service-detail-item"><span>03</span><h3>Testing, refinement and delivery</h3></div>
      </div>
    </section>
    <section class="service-process section">
      <div class="section-label">THE NEXT STEP</div>
      <h2>Let's discuss <span class="gradient-text">your idea.</span></h2>
      <p class="service-section-copy">Tell us what you need, who the solution is for, and what you want it to achieve. We can then discuss the scope, timeline and next steps before work begins.</p>
    </section>
    <section class="service-cta section">
      <div class="contact-panel">
        <div class="section-label">READY TO GET STARTED?</div>
        <h2>Let's build something<br><span class="gradient-text">meaningful.</span></h2>
        <p>Contact D.LOVE to discuss your ${safeTitle.toLowerCase()} project.</p>
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${encodeURIComponent(`Hello D.LOVE, I want to discuss a ${title} project.`)}" target="_blank" rel="noopener noreferrer">Start a Conversation ↗</a>
        <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(`${title} Enquiry`)}">Email D.LOVE</a>
      </div>
    </section>
  </main>
  <footer class="footer">
    <a class="brand" href="../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <p>Turning Ideas Into Digital Reality.</p>
    <a href="../${service}.html">Back to ${escapeHtml(parentTitle)} ↗</a>
  </footer>
  <script src="../../assets/js/main.js"></script>
</body>
</html>`;

    fs.writeFileSync(path.join(output, `${slug}.html`), detailPage);

    return `<a class="service-detail-item" href="details/${slug}.html" aria-label="Explore ${safeTitle}">
          <span>${number}</span><h3>${safeTitle}</h3>
        </a>`;
  });

  if (count !== 6) {
    throw new Error(`${service}: expected 6 items, found ${count}`);
  }

  fs.writeFileSync(file, html);
  console.log(`${parentTitle}: ${count} clickable items created`);
}

console.log(`Total detail pages created: ${total}`);
