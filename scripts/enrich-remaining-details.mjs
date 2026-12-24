import fs from 'node:fs';

const groups = [
{
 parent:'Websites & Web Apps', url:'../websites-web-apps.html', slug:'websites-web-apps',
 items:[
 ['business-and-company-websites','Business and company websites','A professional website that explains what your business does and helps visitors take the next step.','Present your business clearly online.','We plan business websites around your services, audience and goals. The result can provide a clear introduction to your organization, useful information for visitors and straightforward ways to make contact.',['Custom homepage and service pages','About, contact and business information','Responsive layouts for different screens','Contact forms and enquiry pathways'],['Give potential customers a clear picture of your business.','Make your services and contact details easier to find.','Build a professional foundation for your online presence.'],['Discuss your business, audience and goals.','Plan the pages, content and navigation.','Design and develop the agreed website.','Test on different devices and prepare delivery.']],
 ['landing-pages-and-portfolios','Landing pages and portfolios','Focused pages and portfolios that present an offer, creative work or professional experience.','Make your message and work stand out.','A landing page can guide visitors toward one clear action, while a portfolio can organize projects and experience into an accessible presentation. We shape the page around its intended audience and purpose.',['Campaign and product landing pages','Project galleries and portfolio layouts','Clear calls to action and enquiry links','Responsive visual presentation'],['Communicate one main message more clearly.','Present selected work in an organized way.','Give visitors a direct route to enquire or respond.'],['Define the page objective and audience.','Organize the message, content and visual direction.','Build the page and connect its interactions.','Review responsiveness, links and final content.']],
 ['e-commerce-experiences','E-commerce experiences','A structured online shopping experience for presenting products and receiving customer orders.','Create a more convenient online storefront.','An e-commerce website can bring product information, shopping journeys and order enquiries together. Payment, inventory and delivery features depend on the selected services and agreed scope.',['Product and category pages','Shopping cart and checkout flow','Order enquiry or payment-service integration','Store management interface where required'],['Make products easier for customers to browse.','Organize product information and order journeys.','Establish a foundation for online sales operations.'],['Review products, customers and sales requirements.','Plan the storefront and checkout experience.','Develop agreed store features and integrations.','Test shopping journeys and prepare launch arrangements.']],
 ['web-application-interfaces','Web application interfaces','Interactive browser-based interfaces for tools, platforms and business applications.','Turn application requirements into usable web experiences.','Web application interfaces help users work with information and complete tasks through a browser. We plan screens and interactions around the application workflow and its intended users.',['User dashboards and workspace screens','Forms, tables and interactive components','Navigation and account interfaces','Connections to agreed application services'],['Make application workflows easier to understand.','Give users a consistent interface for common tasks.','Support access through modern web browsers.'],['Map user roles and key workflows.','Plan screens, navigation and interaction states.','Build the interface and connect required services.','Test usability, responsive behavior and functionality.']],
 ['responsive-layouts','Responsive layouts','Layouts that adapt to mobile phones, tablets and desktop screens.','Deliver a consistent experience across screen sizes.','Responsive layout work considers how content, navigation and controls behave across different screen widths. It can be part of a new website or an improvement to an existing one.',['Mobile-first page structures','Flexible grids and content sections','Responsive navigation and controls','Screen-size and browser testing'],['Make content easier to use on mobile devices.','Reduce awkward layouts on different screens.','Support a more consistent browsing experience.'],['Review the current design and target devices.','Define responsive layout behavior.','Implement and refine the page styles.','Test key pages at different screen sizes.']],
 ['website-updates-and-improvements','Website updates and improvements','Practical improvements to an existing website as your content, services and needs change.','Improve the website you already have.','An existing website may need refreshed content, clearer navigation, updated sections or technical refinements. We review the agreed areas and prioritize changes based on your requirements.',['Content and page updates','Navigation and layout refinements','New sections and website features','Technical and responsive improvements'],['Keep website information current.','Address usability issues affecting visitors.','Extend useful pages without rebuilding everything.'],['Review the website and requested changes.','Agree priorities and implementation scope.','Apply the updates and refinements.','Test affected pages and existing links.']]
]},
{
 parent:'AI & Automation',url:'../ai-automation.html',slug:'ai-automation',
 items:[
 ['ai-powered-business-assistants','AI-powered business assistants','AI-assisted tools that can help users find information, answer questions and complete defined tasks.','Make useful information easier to access.','A business assistant can be designed around selected information sources and workflows. Its capabilities depend on the chosen model, integrations, data quality and safeguards.',['Question-and-answer experiences','Knowledge-source connections','Task guidance and structured responses','Human review and escalation options'],['Help users find relevant information more conveniently.','Support repetitive information requests.','Create a focused interface for selected tasks.'],['Identify the intended users and use cases.','Select suitable information sources and AI services.','Build the assistant and agreed safeguards.','Test responses, edge cases and review workflows.']],
 ['workflow-automation','Workflow automation','Connected digital workflows that reduce repetitive steps between business activities.','Connect routine tasks into clearer workflows.','Workflow automation can move information between agreed systems, trigger defined actions and notify the right people. Human approval can remain part of important decisions.',['Form and event-based workflow triggers','Task routing and notifications','Data transfer between connected tools','Approval and exception-handling steps'],['Reduce repeated manual administration.','Make process steps easier to track.','Improve consistency across defined workflows.'],['Map the current process and its bottlenecks.','Identify suitable automation opportunities.','Build and connect the agreed workflow.','Test normal cases, exceptions and approvals.']],
 ['ai-integrations-and-api-connections','AI integrations and API connections','Connect AI services with applications and data sources through suitable interfaces.','Bring AI capabilities into existing tools.','AI integrations can connect selected model services to websites, applications or internal workflows. We consider access controls, provider requirements, data handling and the intended user experience.',['AI model API connections','Application and service integrations','Request validation and response handling','Usage controls and error management'],['Connect selected AI capabilities to existing workflows.','Reduce manual movement of information.','Keep integrations organized for future changes.'],['Review the application and integration goals.','Choose suitable providers and connection methods.','Implement the agreed API connections.','Test access, errors, data handling and responses.']],
 ['document-and-information-processing','Document and information processing','Tools that help extract, organize and review information from supported documents.','Make document-heavy work more manageable.','Document processing workflows can use extraction and AI-assisted classification to organize information. Results should be validated, especially when documents contain important or sensitive details.',['Document upload and input handling','Text extraction and structured fields','Classification and information summaries','Review and correction workflows'],['Reduce repetitive document handling.','Make selected information easier to organize.','Support more consistent review processes.'],['Identify document types and required fields.','Choose suitable extraction and processing methods.','Build the processing and review workflow.','Test varied documents and validate outputs.']],
 ['customer-support-automation','Customer support automation','Support tools that help organize enquiries and assist with common customer questions.','Support customers with clearer response workflows.','Support automation can guide customers to relevant information, collect enquiry details and route requests. Complex or sensitive issues should have a clear path to human support.',['Frequently asked question experiences','Enquiry collection and categorization','Support ticket or CRM connections','Human handover and escalation paths'],['Help customers access common information.','Organize incoming enquiries.','Give support teams useful context before responding.'],['Review common questions and support processes.','Prepare approved information and response boundaries.','Build the support experience and integrations.','Test answers, handovers and unusual requests.']],
 ['intelligent-digital-tools','Intelligent digital tools','Purpose-built digital tools that combine application logic with selected AI-assisted capabilities.','Build focused tools for specific tasks.','An intelligent digital tool can combine forms, data, automation and AI features to support a defined use case. We establish where automated assistance is useful and where users should remain in control.',['Task-specific digital interfaces','AI-assisted analysis or content workflows','Data input and result management','User controls and review steps'],['Bring related task steps into one interface.','Support selected analysis or content activities.','Create a solution around a clearly defined use case.'],['Define the problem and intended outcome.','Plan the interface, data and AI components.','Develop the tool and agreed integrations.','Test results, user controls and limitations.']]
]},
{
 parent:'Mobile Applications',url:'../mobile-applications.html',slug:'mobile-applications',
 items:[
 ['business-mobile-applications','Business mobile applications','Mobile application concepts for teams and organizations that need selected services on phones.','Put useful business workflows within reach.','A business mobile app can provide access to selected information and tasks while staff are away from a desktop. Platform, device and backend requirements are agreed during planning.',['Business dashboards and activity views','Mobile forms and task workflows','Account-based user experiences','Connections to agreed backend services'],['Make selected business tasks accessible on mobile.','Give teams a focused application experience.','Support workflows beyond the office environment.'],['Define users, devices and business tasks.','Plan screens, features and technical requirements.','Develop the app and required connections.','Test supported devices and key workflows.']],
 ['customer-facing-app-experiences','Customer-facing app experiences','Mobile experiences that help customers access services and interact with a business.','Make your services accessible through an app.','A customer-facing app can organize selected services, account activities and customer interactions in one mobile experience. Features are planned around customer needs and business operations.',['Customer onboarding and account screens','Service browsing and information pages','Requests, forms and notifications','Customer activity and status views'],['Give customers a convenient access point.','Organize common service interactions.','Support a more consistent mobile journey.'],['Understand customer needs and use cases.','Map the app screens and user journeys.','Build the agreed features and integrations.','Test customer flows and prepare delivery.']],
 ['app-interface-and-user-experience-design','App interface and user experience design','Planning and designing mobile screens, navigation and interactions before implementation.','Make app journeys clear and intuitive.','Mobile interface design focuses on how users understand and move through an application. We consider screen layouts, navigation, accessibility and the tasks users need to complete.',['Screen layouts and interface components','Navigation and user journey maps','Interactive prototypes where appropriate','Visual consistency and accessibility considerations'],['Clarify how users move through the app.','Identify usability issues before development.','Create a consistent visual direction.'],['Identify users and their main tasks.','Map journeys and organize screen content.','Develop and review interface concepts.','Refine approved designs for implementation.']],
 ['backend-and-api-integration','Backend and API integration','Connect mobile applications to server-side services, databases and suitable external APIs.','Connect the app to the services behind it.','Backend integration supports features such as account data, synchronization and application operations. The design depends on the existing infrastructure, security needs and chosen platforms.',['API communication and data exchange','Account and session connections','Server-side application workflows','Error handling and data synchronization'],['Connect app screens to relevant information.','Support consistent data across application components.','Create a foundation for additional app features.'],['Review backend services and API requirements.','Define data flows and access permissions.','Implement the app-to-service connections.','Test reliability, errors and access controls.']],
 ['account-and-user-management-features','Account and user management features','Mobile account features for registration, sign-in and managing user information.','Give users a structured account experience.','Account functionality can help users access personal information and selected app features. Security requirements and identity verification methods depend on the project.',['Registration and sign-in screens','Profile and account settings','Password recovery or verification flows','Role and permission handling where needed'],['Give users a clear way to manage accounts.','Organize access to personalized features.','Support appropriate permission boundaries.'],['Define account types and access requirements.','Plan account screens and authentication flows.','Implement the agreed account features.','Test access, recovery and permission scenarios.']],
 ['app-testing-and-improvement','App testing and improvement','Review and refine a mobile app to improve its reliability, usability and behavior.','Improve the app through structured testing.','Testing can help identify issues across supported devices and workflows. Improvements are prioritized according to their impact and the agreed project scope.',['Functional and workflow testing','Device and screen-size checks','Bug investigation and fixes','Usability and performance review'],['Find issues before wider release.','Improve important user journeys.','Make app behavior more consistent across supported devices.'],['Review the app and define test coverage.','Run checks across agreed devices and workflows.','Prioritize and implement improvements.','Retest fixes and document remaining issues.']]
]},
{
 parent:'Branding & Design',url:'../branding-design.html',slug:'branding-design',
 items:[
 ['logo-concepts-and-design','Logo concepts and design','A distinctive logo direction developed to represent a business, product or organization.','Create a recognizable visual starting point.','Logo design begins with understanding the brand, its audience and the impression it wants to communicate. Concepts are refined through feedback and agreed design requirements.',['Initial creative direction and concepts','Typography and symbol exploration','Selected logo refinements','Digital logo file variations'],['Give the brand a consistent visual identifier.','Support recognition across communication materials.','Establish a starting point for wider brand design.'],['Discuss the brand, audience and preferences.','Explore visual directions and concepts.','Refine the selected direction through feedback.','Prepare agreed logo files for use.']],
 ['brand-identity-direction','Brand identity direction','A coordinated visual identity that helps a business communicate consistently.','Give your brand a coherent visual language.','Brand identity direction brings together visual elements such as color, typography and graphic style. The system is shaped around the brand personality and the contexts in which it will appear.',['Color palette and typography direction','Visual style and graphic elements','Brand layout and composition principles','Sample applications across selected materials'],['Create a more consistent brand appearance.','Make future design decisions easier to guide.','Align visual communication with brand positioning.'],['Understand the brand and its audience.','Explore and agree a visual direction.','Develop the selected identity elements.','Present the system and practical usage examples.']],
 ['business-graphics-and-promotional-designs','Business graphics and promotional designs','Visual materials for communicating business information, products and campaigns.','Present your message with purposeful design.','Promotional graphics can support announcements, offers, presentations and business communication. Each design is planned around its audience, message and intended format.',['Promotional and campaign graphics','Business presentation visuals','Flyers and digital information materials','Adaptations for agreed formats'],['Make business messages easier to understand visually.','Keep promotional materials aligned with the brand.','Prepare reusable design assets for communication.'],['Confirm the message, audience and format.','Agree the visual direction and content.','Create and refine the design.','Deliver approved files in agreed formats.']],
 ['social-media-design-assets','Social media design assets','A coordinated set of visual assets for communicating across social platforms.','Keep your social presence visually consistent.','Social media design assets can include post layouts, story graphics and campaign visuals. Formats and dimensions are selected for the platforms included in the project.',['Reusable post and story templates','Campaign and announcement graphics','Profile and cover design assets','Platform-specific layout adaptations'],['Create a recognizable social visual style.','Make recurring content easier to prepare.','Present announcements more consistently.'],['Review the brand and social channels.','Plan formats and visual content themes.','Design the agreed asset set.','Review layouts and deliver platform-ready files.']],
 ['digital-marketing-visuals','Digital marketing visuals','Creative visual assets for online campaigns, promotions and digital communication.','Give digital campaigns a clear visual direction.','Digital marketing visuals help present a campaign message across selected online channels. The work focuses on visual clarity, brand alignment and the required placements.',['Digital advertising creative concepts','Campaign banners and promotional graphics','Email and website campaign visuals','Creative variations for selected placements'],['Communicate campaign messages more clearly.','Maintain visual consistency across channels.','Prepare creative assets for agreed placements.'],['Understand campaign goals and target audience.','Plan messages, formats and visual direction.','Create the campaign design variations.','Review and prepare final assets for use.']],
 ['brand-consistency-guidelines','Brand consistency guidelines','Practical guidance for applying visual brand elements across everyday materials.','Help keep every brand touchpoint aligned.','Brand guidelines document agreed visual rules so teams can apply the identity more consistently. The scope can cover logo use, colors, typography and selected examples.',['Logo placement and sizing guidance','Color and typography references','Graphic and layout principles','Examples of approved brand applications'],['Reduce inconsistent visual treatments.','Help teams use brand assets correctly.','Make future design work easier to align.'],['Review existing brand assets and usage.','Agree the rules and required examples.','Prepare the guideline document.','Review and deliver the approved reference.']]
]},
{
 parent:'Digital Solutions',url:'../digital-solutions.html',slug:'digital-solutions',
 items:[
 ['digital-transformation-planning','Digital transformation planning','A structured review of where digital tools may improve business activities and services.','Plan practical steps toward more connected operations.','Digital transformation planning starts with current processes, business priorities and technology constraints. Recommendations are shaped around realistic needs rather than technology for its own sake.',['Review of existing processes and tools','Opportunity and priority mapping','High-level solution recommendations','Phased implementation considerations'],['Clarify where digital changes may add value.','Prioritize improvements in manageable stages.','Align technology planning with business objectives.'],['Understand the organization and its goals.','Review existing workflows and technology.','Identify opportunities and practical priorities.','Present recommendations and possible next steps.']],
 ['third-party-service-integrations','Third-party service integrations','Connect selected external platforms and services to your website or application.','Help your digital tools work together.','Integrations can connect payment, communication, analytics or other external services where suitable APIs and provider access are available. Scope depends on the selected platforms.',['Third-party API connections','Payment or communication service integration','Data exchange and synchronization','Connection monitoring and error handling'],['Reduce repeated manual transfers between tools.','Connect useful external services to existing workflows.','Support a more connected digital setup.'],['Identify the services and required data flows.','Review provider documentation and access.','Build and configure the agreed connections.','Test successful, failed and recovery scenarios.']],
 ['business-process-improvement','Business process improvement','Review and refine selected workflows to make business activities clearer and more manageable.','Improve how everyday work gets done.','Process improvement examines how work currently moves between people, information and tools. Changes may involve simpler steps, clearer responsibilities or appropriate digital support.',['Current workflow review and mapping','Process bottleneck identification','Improved workflow recommendations','Digital support and automation opportunities'],['Make process issues easier to identify.','Clarify responsibilities and handovers.','Create a practical basis for improvement.'],['Understand the current process and its users.','Map steps, dependencies and pain points.','Propose and agree practical improvements.','Support implementation planning and review.']],
 ['digital-product-planning','Digital product planning','Define the purpose, users and initial requirements for a digital product before development.','Turn an early idea into a clearer product plan.','Digital product planning helps organize an idea into user needs, core features and a realistic first scope. It can support decisions about what to build first and what can wait.',['Product goals and audience definition','User journeys and core use cases','Feature prioritization and scope','Initial technical considerations'],['Clarify the problem the product should solve.','Focus early work on essential features.','Create a clearer starting point for development.'],['Discuss the idea, audience and objectives.','Identify user needs and core journeys.','Prioritize features and define initial scope.','Document assumptions and recommended next steps.']],
 ['technology-consulting','Technology consulting','Practical guidance for evaluating technology options and planning digital projects.','Make technology decisions with clearer context.','Technology consulting can help assess requirements, compare suitable approaches and identify considerations before a project begins. Recommendations depend on the available information and constraints.',['Requirements and technology reviews','Platform and tool comparisons','Architecture and integration considerations','Project risks and planning guidance'],['Understand technical options before committing.','Identify important dependencies and constraints.','Make project planning more informed.'],['Understand the business objective and context.','Review current systems and requirements.','Evaluate suitable approaches and trade-offs.','Present findings and practical recommendations.']],
 ['custom-digital-experiences','Custom digital experiences','Purpose-built digital interfaces and interactions shaped around a specific audience or use case.','Create an experience that fits your users.','A custom digital experience can combine interface design, application features and connected services. The solution is planned around the intended journey rather than a generic template.',['Custom interactive website or application views','Audience-specific user journeys','Personalized content or account features','Connections to agreed digital services'],['Make important user journeys more relevant.','Bring related digital interactions together.','Create an experience aligned with project goals.'],['Define the audience and desired experience.','Map the journey and required capabilities.','Design and develop the agreed solution.','Test interactions and refine the experience.']]
]}
];

const esc = value => String(value).replace(/[&<>"']/g, c => ({
 '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
})[c]);

let total = 0;

for (const group of groups) {
 for (const [slug,title,subtitle,intro,unused,features,benefits,process] of group.items) {
  const file = `services/details/${group.slug}-${slug}.html`;
  if (!fs.existsSync(file)) throw new Error(`Missing page: ${file}`);

  const message = encodeURIComponent(
   `Hello D.LOVE, I am interested in ${title} under ${group.parent}. I would like to discuss my project requirements.`
  );
  const safeTitle = esc(title);
  const safeIntro = esc(intro);
  const safeSubtitle = esc(subtitle);

  const cards = features.map((v,i)=>`
          <div class="service-detail-item">
            <span>${String(i+1).padStart(2,'0')}</span>
            <h3>${esc(v)}</h3>
          </div>`).join('');

  const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#06112c">
  <meta name="description" content="${safeTitle}: ${safeIntro}">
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
      <a href="${group.url}">${esc(group.parent)}</a>
      <a href="../../index.html#contact" class="nav-cta">Let's Talk ↗</a>
    </nav>
  </header>
  <main>
    <section class="service-hero section">
      <a class="service-back" href="${group.url}">← Back to ${esc(group.parent)}</a>
      <div class="section-label">D.LOVE / ${esc(group.parent)}</div>
      <div class="service-hero-icon">✦</div>
      <h1>${safeTitle}</h1>
      <h2>${safeSubtitle}</h2>
      <p>${safeIntro}</p>
      <div class="service-actions">
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${message}" target="_blank" rel="noopener noreferrer">Discuss This Project ↗</a>
        <a class="button button-secondary" href="${group.url}">Explore Related Services</a>
      </div>
    </section>
    <section class="service-details section">
      <div class="section-label">POSSIBLE PROJECT FEATURES</div>
      <h2>Planned around <span class="gradient-text">your requirements.</span></h2>
      <div class="service-deliverables">${cards}
      </div>
    </section>
    <section class="service-process section">
      <div class="section-label">BUSINESS VALUE</div>
      <h2>What this can help <span class="gradient-text">you achieve.</span></h2>
      <ul class="service-benefits">
        ${benefits.map(v=>`<li>${esc(v)}</li>`).join('')}
      </ul>
    </section>
    <section class="service-process section">
      <div class="section-label">OUR APPROACH</div>
      <h2>From requirements <span class="gradient-text">to delivery.</span></h2>
      <div class="service-steps">
        ${process.map((v,i)=>`<div class="service-step"><span>${String(i+1).padStart(2,'0')}</span><h3>${esc(v)}</h3></div>`).join('')}
      </div>
      <p class="service-section-copy">Features, project scope, timeline and delivery arrangements are agreed before work begins.</p>
    </section>
    <section class="service-cta section">
      <div class="contact-panel">
        <div class="section-label">HAVE A PROJECT IN MIND?</div>
        <h2>Let's turn your idea<br>into <span class="gradient-text">something real.</span></h2>
        <p>Tell us what you want to build. We'll discuss your requirements and suitable next steps.</p>
        <a class="button button-primary" href="https://wa.me/2347042095015?text=${message}" target="_blank" rel="noopener noreferrer">Start a Conversation ↗</a>
        <a class="button button-secondary" href="mailto:holuwap2@gmail.com?subject=${encodeURIComponent(title+' Enquiry')}">Email D.LOVE</a>
      </div>
    </section>
  </main>
  <footer class="footer">
    <a class="brand" href="../../index.html#home"><span class="brand-mark">D.</span><span>D.LOVE<span class="brand-dot">.</span></span></a>
    <p>Turning Ideas Into Digital Reality.</p>
    <a href="${group.url}">Back to ${esc(group.parent)} ↗</a>
  </footer>
  <script src="../../assets/js/main.js"></script>
</body>
</html>`;

  fs.writeFileSync(file,page);
  total++;
  console.log(`Upgraded: ${title}`);
 }
}

if (total !== 30) throw new Error(`Expected 30 pages, upgraded ${total}`);
console.log(`Successfully upgraded ${total} detail pages.`);
