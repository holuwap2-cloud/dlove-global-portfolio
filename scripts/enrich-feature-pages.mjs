import fs from 'node:fs';
import path from 'node:path';

const dir = 'services/details/features';
const files = fs.readdirSync(dir).filter(file => file.endsWith('.html'));

if (files.length !== 144) {
  throw new Error(`Expected 144 pages, found ${files.length}`);
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;',
  '"': '&quot;', "'": '&#39;'
})[c]);

const profiles = [
  {
    keys: /api|integration|connection|third.party|response|request|payment gateway/i,
    intro: 'Connect the systems, services and data your solution depends on through carefully planned integrations.',
    overview: 'This feature can establish reliable communication between applications, external services and internal business systems.',
    items: ['API endpoint and connection planning', 'Data exchange and response handling', 'Authentication, error handling and testing'],
    benefits: ['Reduce repetitive transfers between disconnected systems.', 'Keep information flowing between approved applications.', 'Make integrations easier to monitor and maintain.'],
    steps: ['Identify the systems and integration requirements.', 'Define API access, data formats and permissions.', 'Build and test the integration.', 'Verify responses, errors and security controls.']
  },
  {
    keys: /ai model|artificial intelligence|machine learning|intelligent|prediction|recommendation/i,
    intro: 'Bring intelligent capabilities into a digital product through a clearly defined and carefully integrated AI feature.',
    overview: 'The feature can connect an AI capability to a real user task, with attention to useful outputs, appropriate safeguards and reliable application behaviour.',
    items: ['AI use-case and model selection planning', 'Input, output and user interaction design', 'Integration, evaluation and refinement'],
    benefits: ['Support tasks that involve language, information or pattern analysis.', 'Reduce selected manual steps where automation is appropriate.', 'Keep AI functionality connected to a measurable user need.'],
    steps: ['Define the task and expected AI output.', 'Choose an appropriate model and integration approach.', 'Build the user flow and safeguards.', 'Evaluate results and refine the experience.']
  },
  {
    keys: /assistant|chatbot|customer support|conversation|messaging|live chat/i,
    intro: 'Create a helpful digital interaction that gives users a clear way to ask questions, find information or request support.',
    overview: 'This feature can provide a structured conversation experience connected to approved business information and support workflows.',
    items: ['Conversation flows and response planning', 'Knowledge sources and escalation rules', 'Interface, integration and interaction testing'],
    benefits: ['Make common information easier for customers to access.', 'Provide a consistent starting point for support requests.', 'Route complex questions to the appropriate human team.'],
    steps: ['Identify common questions and user needs.', 'Prepare approved answers and escalation paths.', 'Develop and connect the interaction experience.', 'Test conversations and improve response quality.']
  },
  {
    keys: /automation|workflow|process|approval|notification|scheduling|task management/i,
    intro: 'Make a repeatable business process easier to manage by connecting its steps, rules and notifications.',
    overview: 'This feature can coordinate selected tasks and actions so that a defined workflow moves through the right stages.',
    items: ['Workflow mapping and trigger definition', 'Rules, permissions and notification setup', 'Automation testing and exception handling'],
    benefits: ['Reduce avoidable manual hand-offs.', 'Make process stages and responsibilities clearer.', 'Improve consistency across repeatable tasks.'],
    steps: ['Map the existing process and its pain points.', 'Agree on triggers, rules and user permissions.', 'Implement the workflow and notifications.', 'Test normal cases and exceptional situations.']
  },
  {
    keys: /e-commerce|ecommerce|shopping|cart|checkout|product catalogue|inventory|storefront/i,
    intro: 'Build a smoother online buying experience that helps customers discover products and complete orders.',
    overview: 'This feature can support the product discovery, shopping and order journey with clear interactions and appropriate business rules.',
    items: ['Product and catalogue presentation', 'Cart, checkout and order flow planning', 'Payment, order status and usability testing'],
    benefits: ['Make product information easier to browse.', 'Create a clearer path from selection to checkout.', 'Support a more organised online sales process.'],
    steps: ['Define products, customers and order requirements.', 'Design catalogue and purchasing interactions.', 'Connect required payment and order services.', 'Test the complete customer purchase journey.']
  },
  {
    keys: /mobile|android|ios|app interface|app testing|push notification/i,
    intro: 'Shape a mobile experience around the needs of people using your product on phones and tablets.',
    overview: 'This feature can become part of a mobile application designed for practical use, clear navigation and dependable interaction.',
    items: ['Mobile user journeys and screen planning', 'Device, platform and API requirements', 'Interface implementation and device testing'],
    benefits: ['Make important actions convenient on mobile devices.', 'Create a consistent experience across supported screens.', 'Identify usability issues through device testing.'],
    steps: ['Define the mobile users and their main tasks.', 'Plan screens, navigation and technical requirements.', 'Develop and connect the feature.', 'Test on supported devices and refine the experience.']
  },
  {
    keys: /database|data management|data processing|records|reporting|analytics|information processing/i,
    intro: 'Organise important business information so it can be stored, accessed and used in a controlled way.',
    overview: 'This feature can provide structured handling of records and information, with attention to data quality, access and useful outputs.',
    items: ['Data structure and field requirements', 'Storage, retrieval and validation rules', 'Reporting, access and data integrity testing'],
    benefits: ['Make business information easier to organise.', 'Reduce inconsistencies in record handling.', 'Support clearer reporting and operational decisions.'],
    steps: ['Identify the information and how it is used.', 'Design the data structure and access rules.', 'Implement storage and processing functions.', 'Test accuracy, permissions and recovery cases.']
  },
  {
    keys: /dashboard|portal|account|user management|administration|management system/i,
    intro: 'Give authorised users a clear workspace for managing information, activity and the tasks relevant to their roles.',
    overview: 'This feature can bring important records, controls and operational information into an organised interface.',
    items: ['User roles and permission planning', 'Dashboard layout and information hierarchy', 'Account flows, controls and access testing'],
    benefits: ['Make key information easier to review.', 'Separate access according to user responsibilities.', 'Give teams a more organised way to manage activities.'],
    steps: ['Identify user roles and their responsibilities.', 'Plan the interface and permission structure.', 'Develop the management experience.', 'Test access levels and common user tasks.']
  },
  {
    keys: /security|authentication|login|password|verification|privacy|access control/i,
    intro: 'Protect important parts of the application with access rules and security controls appropriate to the project.',
    overview: 'This feature can help verify users, control access and protect sensitive application operations.',
    items: ['Identity and access requirements', 'Permission and validation rules', 'Security testing and failure handling'],
    benefits: ['Restrict protected actions to authorised users.', 'Make account access rules more consistent.', 'Identify weaknesses through planned testing.'],
    steps: ['Review the data and actions that need protection.', 'Define identity checks and access permissions.', 'Implement the required security controls.', 'Test permitted, denied and recovery scenarios.']
  },
  {
    keys: /design|branding|logo|visual|graphic|social media|identity|user experience|interface/i,
    intro: 'Create a considered visual experience that communicates clearly and supports the identity of the product or business.',
    overview: 'This feature can establish visual elements and interaction patterns that help the product feel coherent and easy to understand.',
    items: ['Visual direction and audience requirements', 'Layout, typography and component design', 'Design review and consistency refinement'],
    benefits: ['Create a more recognisable visual presentation.', 'Improve clarity across digital touchpoints.', 'Support consistency as the product grows.'],
    steps: ['Understand the audience and brand direction.', 'Develop the visual and interface concepts.', 'Refine layouts and reusable elements.', 'Review consistency across required screens.']
  },
  {
    keys: /website|web page|landing page|responsive|browser|web application|portfolio/i,
    intro: 'Build a useful web experience that presents information clearly and works across supported screen sizes.',
    overview: 'This feature can contribute to a responsive website or web application with accessible navigation and purposeful content structure.',
    items: ['Page structure and content requirements', 'Responsive layout and interaction design', 'Browser compatibility and performance checks'],
    benefits: ['Help visitors find relevant information.', 'Provide a consistent experience across devices.', 'Make important actions easier to discover.'],
    steps: ['Define the page purpose and visitor journey.', 'Plan the content structure and responsive layout.', 'Develop the interface and interactions.', 'Test across screen sizes and browsers.']
  },
  {
    keys: /consulting|planning|strategy|transformation|business process|technology|digital product/i,
    intro: 'Turn a business requirement into a practical digital plan with clear priorities and an achievable scope.',
    overview: 'This feature can help establish what needs to be built, how it fits the wider operation and what should happen first.',
    items: ['Business needs and current-state review', 'Scope, priorities and solution planning', 'Delivery roadmap and implementation considerations'],
    benefits: ['Clarify the problem before development begins.', 'Prioritise work around business objectives.', 'Create a more informed path to implementation.'],
    steps: ['Understand the business context and goals.', 'Review constraints and possible approaches.', 'Agree on scope and delivery priorities.', 'Document the recommended next steps.']
  }
];

const fallback = {
  intro: 'Develop a focused digital capability that addresses a specific user need within the wider solution.',
  overview: 'This feature can be planned around the intended users, business rules, technical environment and the wider product experience.',
  items: ['Feature requirements and scope definition', 'User interactions and technical design', 'Implementation, quality checks and refinement'],
  benefits: ['Address a clearly identified user or business need.', 'Fit into the wider product and its workflows.', 'Allow structured testing and future improvement.'],
  steps: ['Understand the intended users and requirements.', 'Agree on functionality and delivery scope.', 'Design and implement the feature.', 'Test the result and refine where necessary.']
};

function profileFor(title) {
  return profiles.find(profile => profile.keys.test(title)) || fallback;
}

function listItems(items, className) {
  return items.map((item, index) =>
    `<div class="${className}"><span>${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(item)}</h3></div>`
  ).join('\n        ');
}

function replaceOne(source, pattern, replacement, label) {
  const next = source.replace(pattern, replacement);
  if (next === source) throw new Error(`Could not update ${label}`);
  return next;
}

function replaceDivContainer(source, className, replacement, label) {
  const openingPattern = new RegExp(`<div\\s+class="${className}"[^>]*>`);
  const opening = openingPattern.exec(source);

  if (!opening) throw new Error(`Could not find ${label}`);

  const tags = /<\/?div\b[^>]*>/g;
  tags.lastIndex = opening.index;

  let depth = 0;
  let match;

  while ((match = tags.exec(source))) {
    if (match[0].startsWith('</')) {
      depth--;
    } else {
      depth++;
    }

    if (depth === 0) {
      return source.slice(0, opening.index) +
        replacement +
        source.slice(tags.lastIndex);
    }
  }

  throw new Error(`Could not find closing container for ${label}`);
}

let updated = 0;
const errors = [];
const staged = [];

for (const file of files) {
  const fullPath = path.join(dir, file);

  try {
    let html = fs.readFileSync(fullPath, 'utf8');
    const title = html.match(/<h1>([\s\S]*?)<\/h1>/)?.[1]?.trim();

    if (!title || !html.includes('aria-label="Breadcrumb"')) {
      throw new Error('Missing title or existing breadcrumb');
    }

    const safeTitle = escapeHtml(title);
    const profile = profileFor(title);

    html = replaceOne(
      html,
      /(<section class="service-hero section">[\s\S]*?<h1>[\s\S]*?<\/h1>\s*)<h2>[\s\S]*?<\/h2>/,
      `$1<h2>${safeTitle}: a practical feature for your digital solution.</h2>`,
      'hero heading'
    );

    html = replaceOne(
      html,
      /(<section class="service-hero section">[\s\S]*?<h1>[\s\S]*?<\/h1>[\s\S]*?<h2>[\s\S]*?<\/h2>\s*)<p>[\s\S]*?<\/p>/,
      `$1<p>${escapeHtml(profile.intro)}</p>`,
      'hero description'
    );

    html = replaceOne(
      html,
      /(<section class="service-details section">[\s\S]*?<h2>)[\s\S]*?(<\/h2>)/,
      `$1How ${safeTitle} can work in your solution$2`,
      'overview heading'
    );

    html = replaceOne(
      html,
      /(<section class="service-details section">[\s\S]*?<p class="service-section-copy">)[\s\S]*?(<\/p>)/,
      `$1${escapeHtml(profile.overview)}$2`,
      'overview description'
    );

    html = replaceDivContainer(
      html,
      'service-deliverables',
      `<div class="service-deliverables">\n        ${listItems(profile.items, 'service-detail-item')}\n      </div>`,
      'feature capabilities'
    );

    html = replaceOne(
      html,
      /(<div class="section-label">POTENTIAL BUSINESS VALUE<\/div>[\s\S]*?<ul class="service-benefits">)[\s\S]*?(<\/ul>)/,
      `$1\n        ${profile.benefits.map(item => `<li>${escapeHtml(item)}</li>`).join('\n        ')}\n      $2`,
      'business benefits'
    );

    html = replaceDivContainer(
      html,
      'service-steps',
      `<div class="service-steps">\n        ${listItems(profile.steps, 'service-step')}\n      </div>`,
      'delivery steps'
    );

    html = replaceOne(
      html,
      /(<section class="service-cta section">[\s\S]*?<h2>[\s\S]*?<\/h2>\s*)<p>[\s\S]*?<\/p>/,
      `$1<p>Tell us how you want ${safeTitle} to work, who will use it and what outcome your project needs.</p>`,
      'enquiry description'
    );

    if (
      !html.includes('aria-label="Breadcrumb"') ||
      !html.includes('Discuss This Feature') ||
      !html.includes('mailto:holuwap2@gmail.com') ||
      !html.includes('service-benefits')
    ) {
      throw new Error('A required existing page element was not preserved');
    }

    staged.push([fullPath, html]);
    updated++;
  } catch (error) {
    errors.push(`${file}: ${error.message}`);
  }
}

if (updated === 144 && errors.length === 0) {
  for (const [fullPath, html] of staged) {
    fs.writeFileSync(fullPath, html);
  }
  console.log('All 144 pages passed preparation before being saved.');
}

console.log(`Feature pages updated: ${updated}`);
console.log(`Errors: ${errors.length}`);
errors.forEach(error => console.error(error));

if (updated !== 144 || errors.length) {
  process.exitCode = 1;
} else {
  console.log('SUCCESS: All 144 feature pages have upgraded content.');
}
