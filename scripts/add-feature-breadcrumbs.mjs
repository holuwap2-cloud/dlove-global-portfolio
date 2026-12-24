import fs from 'node:fs';
import path from 'node:path';

const featureDir = 'services/details/features';
const cssFile = 'assets/css/services.css';

const services = [
  { slug: 'software-development', title: 'Software Development' },
  { slug: 'websites-web-apps', title: 'Websites & Web Apps' },
  { slug: 'ai-automation', title: 'AI & Automation' },
  { slug: 'mobile-applications', title: 'Mobile Applications' },
  { slug: 'branding-design', title: 'Branding & Design' },
  { slug: 'digital-solutions', title: 'Digital Solutions' }
];

const files = fs.readdirSync(featureDir)
  .filter(file => file.endsWith('.html'));

if (files.length !== 144) {
  throw new Error(`Expected 144 feature pages, found ${files.length}.`);
}

let updated = 0;
const errors = [];

for (const file of files) {
  const fullPath = path.join(featureDir, file);
  let html = fs.readFileSync(fullPath, 'utf8');

  try {
    const parentMatch = html.match(
      /class="service-back" href="\.\.\/([^"]+\.html)"/
    );

    const headingMatch = html.match(/<h1>([\s\S]*?)<\/h1>/);
    const heroMatch = html.match(/<section class="service-hero section">/);

    if (!parentMatch || !headingMatch || !heroMatch) {
      throw new Error('Missing parent link, heading or hero section.');
    }

    if (html.includes('class="service-breadcrumb"')) {
      throw new Error('Breadcrumb already exists; refusing to duplicate it.');
    }

    const parentFile = parentMatch[1];
    const service = services.find(item =>
      parentFile.startsWith(item.slug + '-')
    );

    if (!service) {
      throw new Error(`Could not identify main service for ${parentFile}`);
    }

    const parentPage = fs.readFileSync(
      path.join('services/details', parentFile),
      'utf8'
    );

    const parentHeading = parentPage.match(/<h1>([\s\S]*?)<\/h1>/);

    if (!parentHeading) {
      throw new Error(`Parent page has no H1: ${parentFile}`);
    }

    const featureTitle = headingMatch[1].trim();
    const parentTitle = parentHeading[1].trim();

    const breadcrumb = `
      <nav class="service-breadcrumb" aria-label="Breadcrumb">
        <a href="../../../index.html#home">Home</a>
        <span class="breadcrumb-separator" aria-hidden="true">/</span>
        <a href="../../../services/${service.slug}.html">${service.title}</a>
        <span class="breadcrumb-separator" aria-hidden="true">/</span>
        <a href="../${parentFile}">${parentTitle}</a>
        <span class="breadcrumb-separator" aria-hidden="true">/</span>
        <span aria-current="page">${featureTitle}</span>
      </nav>
`;

    html = html.replace(
      heroMatch[0],
      heroMatch[0] + breadcrumb
    );

    fs.writeFileSync(fullPath, html);
    updated++;
  } catch (error) {
    errors.push(`${file}: ${error.message}`);
  }
}

const css = `
/* D.LOVE FEATURE PAGE BREADCRUMBS */
.service-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
  margin: 0 0 26px;
  color: var(--muted);
  font-size: 0.85rem;
  line-height: 1.7;
}

.service-breadcrumb a {
  color: var(--cyan);
  text-decoration: none;
  transition: color 0.2s ease;
}

.service-breadcrumb a:hover,
.service-breadcrumb a:focus-visible {
  color: var(--white);
  text-decoration: underline;
}

.service-breadcrumb a:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 4px;
}

.service-breadcrumb [aria-current="page"] {
  color: var(--white);
}

.service-breadcrumb .breadcrumb-separator {
  opacity: 0.65;
}

@media (max-width: 600px) {
  .service-breadcrumb {
    gap: 6px;
    font-size: 0.76rem;
    margin-bottom: 22px;
  }
}
`;

let existingCss = fs.readFileSync(cssFile, 'utf8');

if (!existingCss.includes('D.LOVE FEATURE PAGE BREADCRUMBS')) {
  fs.writeFileSync(cssFile, existingCss + '\n' + css);
}

console.log(`Feature pages updated: ${updated}`);
console.log(`Errors: ${errors.length}`);

for (const error of errors) {
  console.error(error);
}

if (updated !== 144 || errors.length) {
  process.exitCode = 1;
} else {
  console.log('SUCCESS: Breadcrumbs added to all 144 feature pages.');
}
