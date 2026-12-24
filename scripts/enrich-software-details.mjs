import fs from 'node:fs';

const parent = 'Software Development';
const parentUrl = '../software-development.html';

const items = [
  {
    slug: 'software-development-custom-business-software',
    title: 'Custom business software',
    intro: 'Purpose-built software can bring important business activities into one organized system. Instead of forcing your team to work around unsuitable tools, the solution can be planned around your actual processes.',
    subtitle: 'Software designed around the way your business operates.',
    features: [
      'Business-specific workflows and features',
      'User accounts and role-based access',
      'Centralized information and records',
      'Reporting and operational dashboards'
    ],
    benefits: [
      'Reduce repetitive manual work.',
      'Keep important business information organized.',
      'Create workflows that match your operations.'
    ],
    process: [
      'Understand your business processes.',
      'Define the features and user requirements.',
      'Design and develop the agreed software.',
      'Test the system and prepare deployment.'
    ]
  },
  {
    slug: 'software-development-management-and-administration-systems',
    title: 'Management and administration systems',
    intro: 'Management systems help organizations coordinate people, records, activities and internal operations. We can plan a centralized platform around the administrative work your organization needs to manage.',
    subtitle: 'Bring everyday administration into a clearer system.',
    features: [
      'Staff and user management',
      'Administrative records and data management',
      'Task, activity and workflow tracking',
      'Management reports and dashboards'
    ],
    benefits: [
      'Improve visibility into daily operations.',
      'Make administrative information easier to find.',
      'Support more consistent internal processes.'
    ],
    process: [
      'Map existing administrative workflows.',
      'Agree user roles and system requirements.',
      'Build and configure the required modules.',
      'Test permissions, workflows and reports.'
    ]
  },
  {
    slug: 'software-development-customer-portals-and-dashboards',
    title: 'Customer portals and dashboards',
    intro: 'A customer portal gives customers a dedicated place to access relevant information and interact with your business. A dashboard can also give your team a clearer view of activity and service operations.',
    subtitle: 'Give customers and teams a more useful digital workspace.',
    features: [
      'Customer registration and secure sign-in',
      'Personalized account areas',
      'Information and activity dashboards',
      'Forms, requests and account interactions'
    ],
    benefits: [
      'Make important customer information easier to access.',
      'Provide a more organized service experience.',
      'Give teams a clearer view of customer activity.'
    ],
    process: [
      'Identify customer and staff user journeys.',
      'Plan portal features and access permissions.',
      'Design and develop the interface and backend.',
      'Test account access and user workflows.'
    ]
  },
  {
    slug: 'software-development-database-driven-applications',
    title: 'Database-driven applications',
    intro: 'Database-driven applications organize information so that users and business systems can store, retrieve and manage records. We plan the data structure and application features around the information your project needs.',
    subtitle: 'Turn business information into an organized application.',
    features: [
      'Structured data models and records',
      'Create, search, update and archive operations',
      'Data validation and access controls',
      'Application interfaces connected to stored data'
    ],
    benefits: [
      'Keep records structured and accessible.',
      'Reduce inconsistent information across workflows.',
      'Support applications that depend on reliable data.'
    ],
    process: [
      'Identify the information the application must manage.',
      'Plan the database structure and relationships.',
      'Build the application and data connections.',
      'Test data handling, access and performance.'
    ]
  },
  {
    slug: 'software-development-api-development-and-integrations',
    title: 'API development and integrations',
    intro: 'APIs allow different applications and services to exchange information. We can develop application interfaces or connect suitable third-party services so your systems can work together.',
    subtitle: 'Connect applications, services and business workflows.',
    features: [
      'Custom API design and development',
      'Third-party platform integrations',
      'Data exchange between connected systems',
      'Authentication, validation and error handling'
    ],
    benefits: [
      'Reduce unnecessary manual data transfers.',
      'Connect tools that support your business workflows.',
      'Create a foundation for future integrations.'
    ],
    process: [
      'Identify the systems that need to communicate.',
      'Review API documentation and access requirements.',
      'Develop and connect the agreed integrations.',
      'Test data exchange, security and error handling.'
    ]
  },
  {
    slug: 'software-development-existing-software-improvements',
    title: 'Existing software improvements',
    intro: 'Existing software can be reviewed and improved as business needs change. We can assess agreed parts of an application and work on usability, features, maintainability or performance where appropriate.',
    subtitle: 'Improve the software you already depend on.',
    features: [
      'Existing application assessment',
      'Interface and usability improvements',
      'Feature updates and workflow refinements',
      'Bug investigation and performance review'
    ],
    benefits: [
      'Address problems affecting everyday use.',
      'Make important workflows easier to complete.',
      'Extend useful software without automatically replacing it.'
    ],
    process: [
      'Review the existing application and its limitations.',
      'Prioritize the improvements and requirements.',
      'Implement the agreed changes.',
      'Test updates and check existing functionality.'
    ]
  }
];

const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;',
  '"': '&quot;', "'": '&#39;'
})[c]);

for (const item of items) {
  const file = `services/details/${item.slug}.html`;

  if (!fs.existsSync(file)) {
    throw new Error(`Missing existing page: ${file}`);
  }

  const title = esc(item.title);
  const intro = esc(item.intro);
  const subtitle = esc(item.subtitle);
  const message = encodeURIComponent(
    `Hello D.LOVE, I am interested in ${item.title} under Software Development. I would like to discuss my project requirements.`
  );

  const cards = (values, heading) => `
      <section class="service-details section">
        <div class="section-label">${heading}</div>
        <div class="service-deliverables">
          ${values.map((value, i) => `
          <div class="service-detail-item">
            <span>${String(i + 1).padStart(2, '0')}</span>
            <h3>${esc(value)}</h3>
          </div>`).join('')}
        </div>
      </section>`;

  const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#06112c">
  <meta name="description" content="${title}: ${intro}">
  <title>${title} | D.LOVE</title>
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
      <a href="${parentUrl}">Software Development</a>
      <a href="../../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>
  <main>
    <section class="service-hero section">
      <a class="service-back" href="${parentUrl}">← Back to Software Development</a>
      <div class="section-label">D.LOVE / SOFTWARE DEVELOPMENT</div>
      <div class="service-hero-icon">⌘</div>
      <h1>${title}</h1>
      <h2>${subtitle}</h2>
      <p>${intro}</p>
      <div class="service-actions">
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${message}" target="_blank" rel="noopener noreferrer">Discuss This Project ↗</a>
        <a class="button button-secondary" href="${parentUrl}">Explore Related Services</a>
      </div>
    </section>
    ${cards(item.features, 'POSSIBLE PROJECT FEATURES')}
    <section class="service-process section">
      <div class="section-label">BUSINESS VALUE</div>
      <h2>What this can help <span class="gradient-text">you achieve.</span></h2>
      <ul class="service-benefits">
        ${item.benefits.map(value => `<li>${esc(value)}</li>`).join('')}
      </ul>
    </section>
    <section class="service-process section">
      <div class="section-label">OUR APPROACH</div>
      <h2>From requirements <span class="gradient-text">to delivery.</span></h2>
      <div class="service-steps">
        ${item.process.map((value, i) => `
        <div class="service-step">
          <span>${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(value)}</h3>
        </div>`).join('')}
      </div>
      <p class="service-section-copy">Features, project scope, timeline and delivery arrangements are agreed before work begins.</p>
    </section>
    <section class="service-cta section">
      <div class="contact-panel">
        <div class="section-label">HAVE A PROJECT IN MIND?</div>
        <h2>Let's turn your idea<br>into <span class="gradient-text">something real.</span></h2>
        <p>Tell us what you want to build. We'll discuss your requirements and suitable next steps.</p>
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${message}" target="_blank" rel="noopener noreferrer">Start a Conversation ↗</a>
        <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(item.title + ' Enquiry')}">Email D.LOVE</a>
      </div>
    </section>
  </main>
  <footer class="footer">
    <a class="brand" href="../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <p>Turning Ideas Into Digital Reality.</p>
    <a href="${parentUrl}">Back to Software Development ↗</a>
  </footer>
  <script src="../../assets/js/main.js"></script>
</body>
</html>`;

  fs.writeFileSync(file, page);
  console.log(`Upgraded: ${item.title}`);
}

console.log(`Successfully upgraded ${items.length} Software Development detail pages.`);
