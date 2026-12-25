export type ServiceSlug =
  | 'website-web-application-development'
  | 'ui-ux-design'
  | 'custom-software-development'
  | 'crm-erp-development'
  | 'ai-automation-solutions'
  | 'digital-product-development';

export interface ServiceSolution {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  href: string;
  navLabel: string;
  shortTitle: string;
  title: string;
  homeSummary: string;
  homeLinkLabel: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroIntro: string;
  heroCtaLabel: string;
  overviewIntro: string;
  overviewBody: string[];
  challengesTitle: string;
  challenges: string[];
  solutionsTitle: string;
  solutions: ServiceSolution[];
  capabilitiesTitle: string;
  capabilities: string[];
  approachTitle: string;
  approachParagraphs: string[];
  approachLink?: { label: string; href: string };
  technologyNoteTitle: string;
  technologyNoteParagraphs: string[];
  industriesTitle: string;
  industries: { sector: string; detail: string }[];
  benefitsTitle: string;
  benefits: string[];
  whyTitle: string;
  whyPoints: { title: string; detail: string }[];
  extraSection?: { title: string; body: string };
  overviewPageSummary: {
    intro: string;
    challenges: string[];
    capabilities: string[];
    benefits: string;
    ctaLabel: string;
  };
  faqs: ServiceFaq[];
  finalCtaTitle: string;
  finalCtaBody: string;
  relatedServiceSlugs: ServiceSlug[];
  visualKind:
    | 'web'
    | 'uiux'
    | 'custom'
    | 'crm-erp'
    | 'ai'
    | 'product';
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'website-web-application-development',
    href: '/services/website-web-application-development',
    navLabel: 'Website & Web Application Development',
    shortTitle: 'Web & Web Apps',
    title: 'Website & Web Application Development',
    homeSummary:
      'Fast, responsive and secure websites and web applications, from refined business sites to customer portals, dashboards and e-commerce platforms.',
    homeLinkLabel: 'Explore web development',
    seoTitle: 'Website & Web Application Development | BloomStack',
    metaDescription:
      'Custom website and web application development: responsive, secure, fast and built around your business goals. Discuss your project with BloomStack.',
    h1: 'Website and web application development services',
    heroIntro:
      'Fast, secure and responsive websites and web applications, engineered around the way your business sells, serves and operates.',
    heroCtaLabel: 'Start Your Web Project',
    overviewIntro: 'Web development built around what your business needs it to do',
    overviewBody: [
      'A website is often the first conversation a customer has with your business. A web application is often the system your team relies on every day. Both deserve the same standard of engineering: clear architecture, considered design and code that remains dependable as you grow.',
      'BloomStack develops custom websites and web applications for businesses that need more than a template. We shape each build around your audience, your operations and your goals, and we engineer it to load quickly, work on every screen size and stay easy to extend.',
    ],
    challengesTitle: 'Challenges we help solve',
    challenges: [
      'A website that looks dated, loads slowly or loses visitors on mobile',
      'A platform that struggles under growing traffic or cannot support new features',
      'Important processes that still depend on spreadsheets, email threads and manual follow-up',
      'An online store with friction at checkout or a catalog that is hard to manage',
      'Security, performance and maintenance concerns that no one has time to own',
    ],
    solutionsTitle: 'Our solutions',
    solutions: [
      {
        title: 'Business websites',
        description:
          'Custom-designed websites that present your brand with clarity and turn interest into enquiries. Each one is built with fast loading, semantic structure and search-friendly foundations from the first line of code.',
      },
      {
        title: 'Custom web applications',
        description:
          'Customer portals, internal tools, dashboards, booking systems and workflow platforms, built to match how your teams actually work.',
      },
      {
        title: 'E-commerce websites',
        description:
          'Online stores with intuitive catalogs, smooth checkout flows, payment gateway integration and back-office tools that make daily management simple.',
      },
      {
        title: 'Performance, security and maintenance',
        description:
          'Audits and improvements for existing websites and applications, plus ongoing care to keep them fast, secure and current.',
      },
    ],
    capabilitiesTitle: 'Features and capabilities',
    capabilities: [
      'Responsive layouts that adapt to phones, tablets and desktops',
      'Frontend development for interactive, accessible interfaces',
      'Backend development, databases and APIs',
      'User accounts, authentication and role-based access',
      'Content management so your team can update the site without developers',
      'Integration with payment, booking, email, analytics and CRM tools',
      'Search-ready foundations: clean markup, metadata, structured data and fast performance',
      'Accessibility-minded design and development',
      'Scalable hosting and deployment setup',
    ],
    approachTitle: 'Our development approach',
    approachParagraphs: [
      'We start by defining what the website or application must achieve and who it serves. That shapes the content structure, features and technical architecture.',
      'From there, we design key screens and flows, then build in components: reusable pieces that keep the interface consistent and the code maintainable. Features are tested on real devices and browsers as they develop, not only at the end.',
      'Before launch, we check performance, accessibility, security and search metadata. After launch, we monitor how the product performs and plan improvements.',
    ],
    approachLink: { label: 'See our full process', href: '/process' },
    technologyNoteTitle: 'Technologies we work with',
    technologyNoteParagraphs: [
      'We select a frontend framework, typed language, backend runtime, database, and hosting architecture according to the goals, traffic expectations, and long-term maintenance needs of each project.',
      'We choose each tool for the project, not the other way around.',
    ],
    industriesTitle: 'Industries and use cases',
    industries: [
      { sector: 'Professional services', detail: 'Lead-generating websites with clear service pages and enquiry flows' },
      { sector: 'Retail and e-commerce', detail: 'Catalogs, carts, checkout and order management' },
      { sector: 'Education', detail: 'Admission portals, course information and student dashboards' },
      { sector: 'Real estate', detail: 'Property listings, search filters and enquiry management' },
      { sector: 'Healthcare', detail: 'Appointment request portals and information websites, with privacy designed in' },
      { sector: 'Manufacturing and distribution', detail: 'Dealer portals, product catalogs and order tracking' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'A stronger first impression that reflects the quality of your business',
      'A faster, smoother experience for visitors on any device',
      'Less manual work for your team through connected, automated workflows',
      'A codebase that can grow with your business instead of being rebuilt',
      'A site structure that search engines can read and understand',
    ],
    whyTitle: 'Why choose BloomStack for web development',
    whyPoints: [
      {
        title: 'Design and development in one conversation.',
        detail: 'Because interface design and engineering are planned together, what is designed is what gets built.',
      },
      {
        title: 'Maintainable by design.',
        detail: 'We write code so that future developers, whether ours or yours, can understand and extend it.',
      },
      {
        title: 'Honest recommendations.',
        detail: 'If a simpler solution will serve you better than a custom build, we will tell you.',
      },
    ],
    overviewPageSummary: {
      intro:
        'Responsive, secure and scalable websites and web applications, from business sites that earn enquiries to customer portals and e-commerce platforms.',
      challenges: [
        'Websites that are slow, dated or difficult to use on mobile',
        'Platforms that cannot grow with traffic or new features',
        'Processes that depend on manual work and disconnected tools',
      ],
      capabilities: [
        'Custom business websites and web applications',
        'Frontend and backend development',
        'E-commerce development and payment integration',
        'Performance optimization and secure architecture',
      ],
      benefits:
        'A stronger digital presence, a faster experience for visitors and a platform that your team can manage and extend.',
      ctaLabel: 'Explore web development',
    },
    faqs: [
      {
        question: 'What is the difference between a website and a web application?',
        answer:
          'A website mainly presents information, such as your services, content or products. A web application lets users perform tasks, such as logging in, managing data or processing orders. Many projects combine both, and we can advise which approach fits your goals.',
      },
      {
        question: 'Will my website work well on mobile devices and load quickly?',
        answer:
          'Yes. Every site is built mobile-first and responsive, and we optimize images, code and hosting so pages load efficiently. We test on real devices before launch.',
      },
      {
        question: 'Can you redesign my existing website without harming its search visibility?',
        answer:
          'That is a core part of a careful redesign. We review your current pages, plan URL structure and redirects, and carry over the content and metadata that matter, so the transition does not discard what is already working. No one can guarantee search results, but we reduce avoidable risk.',
      },
      {
        question: 'Do you develop e-commerce websites?',
        answer:
          'Yes. We build online stores with product catalogs, carts, secure checkout, payment gateway integration and admin tools for managing products and orders.',
      },
    ],
    finalCtaTitle: 'Ready to build your website or web application?',
    finalCtaBody:
      'Tell us about your audience, your goals and any systems you already use. We will help you shape a plan and estimate.',
    relatedServiceSlugs: ['ui-ux-design', 'custom-software-development', 'digital-product-development'],
    visualKind: 'web',
  },
  {
    slug: 'ui-ux-design',
    href: '/services/ui-ux-design',
    navLabel: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    title: 'UI/UX Design',
    homeSummary:
      'Research-led interface and experience design that makes complex products clear, consistent and easy to use.',
    homeLinkLabel: 'Explore UI/UX design',
    seoTitle: 'UI/UX Design Services for Web & Mobile | BloomStack',
    metaDescription:
      'User-centered UI/UX design for websites, web apps and mobile products: research, wireframes, prototypes and design systems from BloomStack.',
    h1: 'UI/UX design services for web and mobile products',
    heroIntro: 'Research-led design that makes complex products feel clear, consistent and easy to use.',
    heroCtaLabel: 'Start Your Design Project',
    overviewIntro: 'Design that people understand at first glance',
    overviewBody: [
      'A product can have excellent technology and still fail because people cannot figure out how to use it. User experience design is about removing that friction: understanding what people are trying to do, and shaping every step so that doing it feels natural.',
      "BloomStack's UI/UX design practice covers the full path from research to polished interface. We design websites, web applications and mobile app interfaces that are clear to navigate, consistent in appearance and accessible to a wide range of users.",
    ],
    challengesTitle: 'Problems good design solves',
    challenges: [
      'Users abandon sign-up, checkout or onboarding before completing it',
      'Support teams answer the same "how do I…" questions again and again',
      'Different screens look and behave differently, which erodes trust',
      'Developers wait for design decisions or interpret them differently',
      'Accessibility has been treated as an afterthought',
    ],
    solutionsTitle: 'Our design services',
    solutions: [
      {
        title: 'UX research and discovery',
        description:
          'Stakeholder workshops, user interviews, competitor review and journey mapping to understand who your users are and what they need. Research gives design decisions a reason beyond personal taste.',
      },
      {
        title: 'Information architecture and wireframing',
        description:
          'We organize content and functionality into logical structures, then sketch screen layouts as low-fidelity wireframes. This lets you evaluate flow and structure before investing in visual detail.',
      },
      {
        title: 'Prototyping and interaction design',
        description:
          'Clickable prototypes let stakeholders and test users experience the product before it is built. We define transitions, feedback and behavior so that development has a clear reference.',
      },
      {
        title: 'Visual and interface design',
        description:
          'Typography, color, spacing and components, refined into an interface that reflects your brand and supports the task at hand.',
      },
      {
        title: 'Design systems',
        description:
          'A shared library of components, patterns and guidelines that keeps products consistent and speeds up future design and development.',
      },
      {
        title: 'UX audits and redesigns',
        description:
          'A structured review of an existing product that identifies usability problems and prioritizes improvements.',
      },
    ],
    capabilitiesTitle: 'What our UI/UX work includes',
    capabilities: [
      'User personas and journey maps',
      'Sitemaps and user flows',
      'Low-fidelity wireframes and high-fidelity mockups',
      'Interactive prototypes for usability testing',
      'Responsive layouts for desktop, tablet and mobile',
      'Component libraries and design documentation',
      'Accessibility-aware color, contrast, typography and navigation decisions',
      'Developer-ready design handoff',
    ],
    approachTitle: 'Our design approach',
    approachParagraphs: [
      'We begin by clarifying who the product is for and what success looks like. Research then informs structure, and structure informs interface. At each stage we review work with you, test assumptions where possible and refine before moving on.',
      'Accessibility is considered throughout. We design with recognized accessibility guidelines, such as WCAG, in mind, covering contrast, readable text, keyboard navigation and clear labeling.',
      'When design is complete, we hand off specifications and assets in a form developers can build from directly, and we remain available to review the built result against the design.',
    ],
    technologyNoteTitle: 'Tools and methods',
    technologyNoteParagraphs: [
      'Our design workflow relies on collaborative interface and prototyping tooling along with established methods including user flows, heuristic evaluation and usability testing.',
    ],
    industriesTitle: 'Where UI/UX design makes the biggest difference',
    industries: [
      { sector: 'SaaS and business platforms', detail: 'Clear dashboards, onboarding flows and settings for complex features' },
      { sector: 'E-commerce', detail: 'Product discovery, cart and checkout flows with minimal friction' },
      { sector: 'Healthcare and education', detail: 'Straightforward interfaces for people with varied digital confidence' },
      { sector: 'Finance', detail: 'Trustworthy presentation of data, forms and approvals' },
      { sector: 'Mobile applications', detail: 'Compact, touch-friendly experiences with focused navigation' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'Higher usability, so people can complete tasks without help',
      'Visual consistency that strengthens your brand',
      'Fewer costly changes during and after development',
      'Faster development through clear specifications and reusable components',
      'Inclusive products that serve more of your audience',
    ],
    whyTitle: 'Why choose BloomStack for UI/UX design',
    whyPoints: [
      {
        title: 'Designers who work alongside engineers.',
        detail: 'Our designs consider technical feasibility from the start, which keeps what is imagined close to what is delivered.',
      },
      {
        title: 'Evidence before opinion.',
        detail: 'We ground decisions in research, testing and your business goals.',
      },
      {
        title: 'Systems, not just screens.',
        detail: 'We build reusable foundations so that your product stays consistent as it grows.',
      },
    ],
    overviewPageSummary: {
      intro:
        'User-centered design for websites, web applications and mobile apps, grounded in research and tested through prototypes.',
      challenges: [
        'Products that users find confusing or abandon midway',
        'Inconsistent interfaces that slow design and development',
        'Accessibility gaps that exclude users',
      ],
      capabilities: [
        'UX research and user journey mapping',
        'Wireframing, prototyping and interaction design',
        'Visual and interface design',
        'Design systems for consistency at scale',
      ],
      benefits:
        'Products that are easier to use, easier to build and easier to maintain, with fewer costly changes after development.',
      ctaLabel: 'Explore UI/UX design',
    },
    faqs: [
      {
        question: 'What is the difference between UI and UX design?',
        answer:
          'UX design focuses on how a product works and feels: the flow, structure and ease of completing tasks. UI design focuses on how it looks and responds: layout, typography, color and interactive elements. Strong products need both.',
      },
      {
        question: 'Can you redesign an existing product?',
        answer:
          'Yes. We usually begin with a UX audit to find what works, what confuses users and where the biggest improvements are. Then we redesign in priorities, so that value arrives early.',
      },
      {
        question: 'What is a design system, and does my product need one?',
        answer:
          'A design system is a shared set of components, rules and patterns. If your product has many screens, multiple designers or developers, or plans to grow, a design system saves time and keeps the experience consistent.',
      },
      {
        question: 'Do you test designs with real users?',
        answer:
          'We recommend it and can plan lightweight usability testing around prototypes. The scope depends on your project, timeline and access to users.',
      },
    ],
    finalCtaTitle: "Let's design something people enjoy using",
    finalCtaBody:
      'Share your product idea or the usability problems you are facing. We will suggest where design can have the most impact.',
    relatedServiceSlugs: ['website-web-application-development', 'digital-product-development', 'crm-erp-development'],
    visualKind: 'uiux',
  },
  {
    slug: 'custom-software-development',
    href: '/services/custom-software-development',
    navLabel: 'Custom Software Development',
    shortTitle: 'Custom Software',
    title: 'Custom Software Development',
    homeSummary:
      'Bespoke software shaped around your operations, integrated with the tools you already rely on and designed to scale.',
    homeLinkLabel: 'Explore custom software',
    seoTitle: 'Custom Software Development Services | BloomStack',
    metaDescription:
      'Bespoke business software built around your operations: integration, modernization and scalable applications engineered by BloomStack.',
    h1: 'Custom software development services',
    heroIntro:
      'Software engineered for the way your organization actually works, for the moments when off-the-shelf tools stop fitting.',
    heroCtaLabel: 'Start Your Software Project',
    overviewIntro: 'When standard software is no longer enough',
    overviewBody: [
      'Most organizations begin with off-the-shelf software, and for many needs that is the right choice. Over time, though, some teams find themselves bending their processes around the tool instead of the other way around: exporting data between systems, repeating the same entry in three places, or relying on workarounds that only one person understands.',
      'Custom software development removes those constraints. BloomStack builds business software that reflects your workflows, connects with your existing systems and can be extended as your needs change.',
    ],
    challengesTitle: 'Business challenges we address',
    challenges: [
      'Generic tools that cannot support a specialized process',
      'Data stuck in separate systems that do not communicate',
      'Heavy reliance on spreadsheets for critical operations',
      'Legacy applications that are slow, fragile or expensive to maintain',
      'Growth that exposes the limits of current technology',
    ],
    solutionsTitle: 'Our solutions',
    solutions: [
      {
        title: 'Business application development',
        description:
          'Purpose-built applications for operations, scheduling, approvals, field work, logistics and other core activities, designed around your users and processes.',
      },
      {
        title: 'Enterprise software development',
        description:
          'Internal platforms for larger organizations, with attention to permissions, auditability, reliability and the integration demands of complex environments.',
      },
      {
        title: 'Software integration',
        description:
          'Connecting your applications, databases and third-party services through well-designed APIs, so that information moves automatically and consistently.',
      },
      {
        title: 'Software modernization',
        description:
          'Planned upgrades of aging systems, from targeted refactoring to staged migration to modern architecture, with an emphasis on continuity of operations.',
      },
    ],
    capabilitiesTitle: 'Capabilities',
    capabilities: [
      'Requirements analysis and solution architecture',
      'Backend services, databases and APIs',
      'Role-based access and secure authentication',
      'Workflow engines for approvals and multi-step processes',
      'Reporting, dashboards and data export',
      'Third-party integrations: payments, messaging, accounting, logistics and more',
      'Automated testing and continuous delivery practices',
      'Documentation and knowledge transfer',
    ],
    approachTitle: 'How we approach custom software',
    approachParagraphs: [
      'Custom software succeeds when the problem is understood before code is written. We begin with workshops and process mapping, identifying what the software must do, what it can leave out and which parts matter most.',
      'We then define an architecture that fits your scale and constraints, and we build in stages. Each stage delivers something usable, so you can see progress, give feedback and adjust priorities.',
      'Quality assurance, security review and documentation run alongside development. At handover, your team receives the software and the knowledge needed to operate it.',
    ],
    technologyNoteTitle: 'Technologies',
    technologyNoteParagraphs: [
      'We select backend frameworks, databases, background processing, web interfaces and cloud infrastructure according to your performance, security and team needs, favoring well-supported technologies that remain maintainable over time.',
    ],
    industriesTitle: 'Industries and use cases',
    industries: [
      { sector: 'Manufacturing and distribution', detail: 'Production tracking, inventory control and dispatch tools' },
      { sector: 'Healthcare', detail: 'Internal scheduling, records workflows and reporting tools, designed with privacy requirements in mind' },
      { sector: 'Finance', detail: 'Approval workflows, client onboarding and reconciliation support' },
      { sector: 'Real estate', detail: 'Property management, tenant communication and lead tracking' },
      { sector: 'Education', detail: 'Administration, timetabling and communication platforms' },
      { sector: 'Enterprises', detail: 'Cross-department internal tools and integration layers' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'Software that fits your processes, not generic ones',
      'Less duplicate entry and fewer manual errors',
      'One connected view across previously separate systems',
      'A platform you control and can evolve at your own pace',
      'Lower long-term friction than continuing to patch workarounds',
    ],
    whyTitle: 'Why choose BloomStack for custom software',
    whyPoints: [
      {
        title: 'We question the scope.',
        detail: 'The best custom software is focused. We help you separate essential features from nice-to-haves so budget goes where it matters.',
      },
      {
        title: 'We build for handover.',
        detail: "Clear code, documentation and tests mean you are not dependent on a single developer's memory.",
      },
      {
        title: 'We are practical about build versus buy.',
        detail: 'If an existing product solves your problem, we will say so. Custom development should be a deliberate decision.',
      },
    ],
    overviewPageSummary: {
      intro:
        'Software engineered for the way your organization actually works, when off-the-shelf tools no longer fit.',
      challenges: [
        'Teams working around the limits of generic software',
        'Disconnected systems that require manual re-entry',
        'Legacy applications that are hard to change or support',
      ],
      capabilities: [
        'Business application and internal tool development',
        'Software integration and API development',
        'Modernization of legacy systems',
        'Scalable, secure architecture',
      ],
      benefits:
        'Software that matches your processes, connects your systems and can be extended as the business evolves.',
      ctaLabel: 'Explore custom software',
    },
    faqs: [
      {
        question: 'How do I know whether I need custom software or an off-the-shelf product?',
        answer:
          'If a standard product covers most of your needs with small adjustments, it is usually the more economical choice. Custom software makes sense when your process is a source of competitive advantage, when workarounds are costing time and accuracy, or when you need to connect systems that no product connects well. We can help you assess both paths.',
      },
      {
        question: 'Can you modernize software without disrupting our operations?',
        answer:
          'Yes. Modernization is typically planned in phases, so critical functions keep running while components are improved or replaced. The right sequence depends on your system and the risks involved.',
      },
      {
        question: 'Can you integrate with the tools we already use?',
        answer:
          'In most cases, yes. We review the available APIs and data formats of your current tools and design integrations that are reliable and maintainable. Some older systems need extra work, and we will assess this early.',
      },
    ],
    finalCtaTitle: 'Tell us how your business actually runs',
    finalCtaBody:
      'Describe the process that slows you down or the system you wish existed. We will help you work out what to build and in what order.',
    relatedServiceSlugs: ['crm-erp-development', 'ai-automation-solutions', 'website-web-application-development'],
    visualKind: 'custom',
  },
  {
    slug: 'crm-erp-development',
    href: '/services/crm-erp-development',
    navLabel: 'CRM & ERP Development',
    shortTitle: 'CRM & ERP',
    title: 'CRM & ERP Development',
    homeSummary:
      'Customer and business management systems that centralize your data, structure your workflows and give every team a single source of truth.',
    homeLinkLabel: 'Explore CRM and ERP development',
    seoTitle: 'CRM & ERP Development Services | BloomStack',
    metaDescription:
      'Custom CRM and ERP development that centralizes your data, structures workflows and improves operational efficiency. Talk to BloomStack.',
    h1: 'CRM and ERP development services',
    heroIntro:
      'Customer and business management systems that centralize your data, structure your workflows and give every team a single source of truth.',
    heroCtaLabel: 'Start Your CRM or ERP Project',
    overviewIntro: 'One system of record for the whole business',
    overviewBody: [
      'As organizations grow, information tends to spread. Customer conversations sit in inboxes, orders live in spreadsheets, approvals travel by message, and reports are assembled by hand. Each tool made sense on its own, but together they make it hard to know what is happening.',
      'BloomStack develops custom CRM (customer relationship management) and ERP (enterprise resource planning) systems that bring this information together. The result is a platform where your teams work from the same data and follow clear, repeatable workflows.',
    ],
    challengesTitle: 'Challenges we help solve',
    challenges: [
      'Customer histories, leads and follow-ups scattered across tools and people',
      'Slow, manual approvals and hand-offs between departments',
      'Inventory, billing and operations data that never quite match',
      'Reports that take days to compile and are out of date on arrival',
      'Off-the-shelf systems that require expensive customization or awkward workarounds',
    ],
    solutionsTitle: 'Our solutions',
    solutions: [
      {
        title: 'Custom CRM development',
        description:
          'A CRM shaped around your sales and customer process: lead capture, pipeline stages, contact and account management, task reminders, communication history and reporting. We design the fields, stages and rules to reflect how your team genuinely sells and supports customers.',
      },
      {
        title: 'Custom ERP development',
        description:
          'Modules that manage the core of your operations, which may include inventory, purchasing, order processing, invoicing, production, human resources or project tracking. We build only the modules you need and design them to work together.',
      },
      {
        title: 'Workflow management systems',
        description:
          'Digital workflows for approvals, requests and multi-step processes, with clear ownership, status visibility and audit trails.',
      },
      {
        title: 'Integration and data migration',
        description:
          'Connecting your CRM or ERP to accounting software, e-commerce platforms, email and messaging tools, and carefully migrating existing records into the new system.',
      },
    ],
    capabilitiesTitle: 'Features and capabilities',
    capabilities: [
      'Contact, account and lead management',
      'Sales pipeline views and activity tracking',
      'Customer support and service request management',
      'Inventory, order and invoice management',
      'Configurable roles, permissions and approval rules',
      'Automated notifications, reminders and task assignment',
      'Dashboards and reports tailored to each team',
      'Import and export tools for existing data',
      'Integration with email, accounting, payments and other business tools',
    ],
    approachTitle: 'Our development approach',
    approachParagraphs: [
      'We start by mapping your current processes, including the informal ones, because the real workflow is rarely the documented one. We then decide which processes to preserve, which to simplify and which to automate.',
      'Delivery is phased. A common pattern is to launch the most valuable module first, gather feedback from real users, then expand. This reduces risk and helps teams adopt the system gradually.',
      'Data migration, user training materials and permission design are planned from the beginning, because adoption determines whether a system succeeds.',
    ],
    technologyNoteTitle: 'Technologies',
    technologyNoteParagraphs: [
      'CRM and ERP platforms are typically built as secure web applications with a relational data layer, an API layer for integrations, role-based access control and reporting tools. We choose the architecture according to your data volume, integration needs and security requirements.',
    ],
    industriesTitle: 'Industries and use cases',
    industries: [
      { sector: 'Manufacturing', detail: 'Inventory, production planning and supplier management' },
      { sector: 'Real estate', detail: 'Lead tracking, property pipelines and client communication' },
      { sector: 'Education', detail: 'Enquiry and admission management, fees and communication' },
      { sector: 'E-commerce and distribution', detail: 'Order management, stock levels and fulfillment workflows' },
      { sector: 'Professional services', detail: 'Client relationships, projects, time and billing' },
      { sector: 'Enterprises', detail: 'Department-specific systems with shared data' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'A single, current view of customers, orders and operations',
      'Less manual handling, with fewer errors and delays',
      'Clearer accountability through defined workflows',
      'Better reporting for planning and decision-making',
      'A system that follows your process, not one you must adapt to',
    ],
    whyTitle: 'Why choose BloomStack for CRM and ERP',
    whyPoints: [
      {
        title: 'Process first, software second.',
        detail: 'We begin with how your people work, since a system that ignores real habits is rarely adopted.',
      },
      {
        title: 'Interface design matters.',
        detail: 'Business software often fails on usability. Our UI/UX team designs these systems so that daily tasks are fast and clear.',
      },
      {
        title: 'Phased and practical.',
        detail: 'We plan delivery so your business gains value early and avoids a long wait for a single large release.',
      },
    ],
    overviewPageSummary: {
      intro:
        'Custom customer relationship management and enterprise resource planning systems that unify data and structure workflows.',
      challenges: [
        'Customer information scattered across tools and teams',
        'Manual approvals, hand-offs and reporting',
        'Off-the-shelf systems that need heavy workarounds',
      ],
      capabilities: [
        'Custom CRM development for sales, service and customer management',
        'ERP modules for inventory, finance, operations and more',
        'Workflow management and business process automation',
        'Reporting dashboards and data integration',
      ],
      benefits:
        'A single source of truth, smoother operations and clearer insight into customers and performance.',
      ctaLabel: 'Explore CRM and ERP development',
    },
    faqs: [
      {
        question: 'Why build a custom CRM instead of using an off-the-shelf product?',
        answer:
          'Standard CRMs work well for many businesses. A custom CRM is worth considering when your sales or service process is distinctive, when you need deep integration with internal systems, or when licensing and customization costs of a standard product have grown significantly.',
      },
      {
        question: 'Do ERP systems need to include every business function?',
        answer:
          'No. A well-planned ERP starts with the functions that cause the most friction, such as inventory or invoicing, and adds modules over time. Starting focused is usually faster and easier for teams to adopt.',
      },
      {
        question: 'Can you connect the system to our accounting or e-commerce tools?',
        answer:
          'Typically, yes. We review the integration options of your existing tools and design a connection that keeps data consistent in both directions where appropriate.',
      },
      {
        question: 'How do you handle existing data?',
        answer:
          'We assess the quality and structure of your current records, clean and map them where needed, and migrate them in a controlled way, with checks to confirm accuracy before the old system is retired.',
      },
    ],
    finalCtaTitle: 'Give your teams one place to work from',
    finalCtaBody:
      'Tell us which processes or data are causing the most friction. We will help you decide whether a CRM, ERP or focused workflow system is the right first step.',
    relatedServiceSlugs: ['custom-software-development', 'ai-automation-solutions', 'ui-ux-design'],
    visualKind: 'crm-erp',
  },
  {
    slug: 'ai-automation-solutions',
    href: '/services/ai-automation-solutions',
    navLabel: 'AI & Automation Solutions',
    shortTitle: 'AI & Automation',
    title: 'AI & Automation Solutions',
    homeSummary:
      'Practical AI and workflow automation, from intelligent chatbots to document processing, applied where it genuinely saves time and effort.',
    homeLinkLabel: 'Explore AI and automation',
    seoTitle: 'AI Development & Automation Services | BloomStack',
    metaDescription:
      'Practical AI and automation: chatbots, intelligent workflows and AI integration, applied where they genuinely help. Explore BloomStack\'s approach.',
    h1: 'AI development and automation services',
    heroIntro:
      'Practical AI and workflow automation, applied where they genuinely save time, and designed with human oversight where it matters.',
    heroCtaLabel: 'Start Your AI Project',
    overviewIntro: 'AI that starts with a real problem',
    overviewBody: [
      'Artificial intelligence is capable of remarkable things, and it is also surrounded by exaggeration. At BloomStack, we approach AI the way we approach any technology: by asking what job needs doing and whether this is the right tool for it.',
      'Often the answer is a focused automation that removes a repetitive task. Sometimes it is a chatbot that handles common questions, or a system that reads documents and extracts what matters. Occasionally the answer is that a simpler, non-AI solution is better. We will tell you which.',
    ],
    challengesTitle: 'Where AI and automation can help',
    challenges: [
      'Skilled people spending hours on repetitive, rules-based tasks',
      'Customers waiting for answers to questions that are already documented',
      'Information locked in PDFs, emails and forms that someone must read and re-type',
      'Processes that stall because a hand-off was missed',
      'Teams that need quicker access to company knowledge',
    ],
    solutionsTitle: 'Our solutions',
    solutions: [
      {
        title: 'AI chatbot and assistant development',
        description:
          'Conversational assistants for customer support, lead qualification or internal help desks. They are trained on your approved content, designed to hand off to a person when needed and built with guardrails against off-topic or unreliable answers.',
      },
      {
        title: 'Intelligent workflow automation',
        description:
          'Automation that moves work through your processes: routing requests, triggering notifications, updating records and flagging exceptions for human review.',
      },
      {
        title: 'Document and data processing',
        description:
          'Extracting, classifying and summarizing information from invoices, forms, contracts and correspondence, then passing it into your systems for review.',
      },
      {
        title: 'AI integration into existing products',
        description:
          'Adding capabilities such as intelligent search, summarization or recommendations to a website, application, CRM or ERP system you already have.',
      },
      {
        title: 'Custom AI solutions',
        description:
          'Solutions designed around a specific, well-defined use case, when ready-made tools do not fit.',
      },
    ],
    capabilitiesTitle: 'Capabilities',
    capabilities: [
      'Use-case discovery and feasibility assessment',
      'Integration with language model and machine learning services',
      'Retrieval from your own documents and knowledge bases',
      'Workflow orchestration and system integration',
      'Human-in-the-loop review and approval steps',
      'Evaluation against realistic test cases',
      'Usage monitoring and ongoing refinement',
      'Privacy-conscious design and data handling',
    ],
    approachTitle: 'Our approach: small, measurable and responsible',
    approachParagraphs: [
      'We start with a single, well-defined use case rather than a broad ambition. We define what a good result looks like, gather representative examples and test against them before anything reaches your customers or staff.',
      'Where AI outputs influence decisions or customer communication, we design review steps so that people stay in control. We also discuss data privacy early, including what information is sent to which service and how it is protected.',
      'After launch, we review how the system performs in real use and refine it. AI systems need monitoring, because inputs and expectations change.',
    ],
    extraSection: {
      title: 'An honest view of limits',
      body: 'AI is not suited to every problem. Language models can produce confident but incorrect answers, and results vary with the quality of source information. We do not promise perfect accuracy or specific savings. We define success criteria with you, test against them and be transparent about what the system can and cannot reliably do.',
    },
    technologyNoteTitle: 'Technologies',
    technologyNoteParagraphs: [
      'AI and automation systems combine backend services, language model integrations, document retrieval, workflow tooling and your existing business systems. We select between hosted models and alternative options based on your accuracy, cost and privacy needs.',
    ],
    industriesTitle: 'Use cases by industry',
    industries: [
      { sector: 'E-commerce', detail: 'Product question assistants, order status automation, review summarization' },
      { sector: 'Education', detail: 'Enquiry assistants, content tagging, administrative workflow automation' },
      { sector: 'Finance', detail: 'Document extraction, internal knowledge search, case routing with human review' },
      { sector: 'Real estate', detail: 'Enquiry qualification, listing description drafting, document handling' },
      { sector: 'Healthcare administration', detail: 'Appointment and enquiry handling, with strict privacy review' },
      { sector: 'Enterprises', detail: 'Internal knowledge assistants, report generation, ticket triage' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'Less time spent on repetitive tasks',
      'Faster responses to customers and colleagues',
      'More consistent execution of routine processes',
      'Easier access to knowledge that already exists in your organization',
      'A clear starting point for broader automation, built on proven results',
    ],
    whyTitle: 'Why choose BloomStack for AI and automation',
    whyPoints: [
      {
        title: 'Grounded in software engineering.',
        detail: 'AI features are only as good as the systems around them. We build the integrations, interfaces and safeguards with the same rigor as any production software.',
      },
      {
        title: 'Realistic expectations.',
        detail: 'We would rather scope a modest automation that works than promise a transformation that does not.',
      },
      {
        title: 'People stay in control.',
        detail: 'We design review and override steps into the workflow wherever accuracy matters.',
      },
    ],
    overviewPageSummary: {
      intro:
        'Practical AI and automation, from chatbots to document processing and intelligent workflows, applied where they genuinely help.',
      challenges: [
        'Repetitive manual tasks that consume skilled time',
        'Customer questions that could be answered faster',
        'Information buried in documents and inboxes',
      ],
      capabilities: [
        'AI chatbot and assistant development',
        'Intelligent workflow and business process automation',
        'AI integration into existing products and systems',
        'Custom AI solutions built around defined use cases',
      ],
      benefits:
        'Reduced repetitive work, faster responses and more consistent processes, with human oversight where it matters.',
      ctaLabel: 'Explore AI and automation',
    },
    faqs: [
      {
        question: 'What can AI realistically do for my business?',
        answer:
          'AI works best on well-defined tasks: answering common questions from approved content, extracting data from documents, classifying requests, summarizing text and speeding up routine communication. A feasibility conversation will show where it could help you and where it would not.',
      },
      {
        question: 'Is my business data safe when AI is involved?',
        answer:
          'Data handling is a design decision, and we address it at the start. We review what information would be processed, which services would see it, and what protections and agreements are appropriate. Some projects call for restricting or anonymizing sensitive data.',
      },
      {
        question: 'Do we need a large amount of data to start?',
        answer:
          'Not always. Many useful applications, such as assistants that answer from your documents, work with the content you already have. Some custom machine learning work does need more data, and we will tell you if that applies.',
      },
      {
        question: 'How will we know whether the automation is working?',
        answer:
          'We agree on measures before building, such as the share of enquiries resolved without escalation or the time taken to process a document. We test against realistic examples and review performance after launch.',
      },
    ],
    finalCtaTitle: 'Find the right place to start with AI',
    finalCtaBody:
      'Describe a task that consumes too much time or a process that could be faster. We will help you assess whether AI or automation is the right answer and what a sensible first project would be.',
    relatedServiceSlugs: ['custom-software-development', 'crm-erp-development', 'digital-product-development'],
    visualKind: 'ai',
  },
  {
    slug: 'digital-product-development',
    href: '/services/digital-product-development',
    navLabel: 'Digital Product Development',
    shortTitle: 'Digital Products',
    title: 'Digital Product Development',
    homeSummary:
      'Product strategy, design and engineering for MVPs, SaaS platforms and web-based products, from first concept through launch and beyond.',
    homeLinkLabel: 'Explore product development',
    seoTitle: 'Digital Product Development Services | BloomStack',
    metaDescription:
      'From concept to launch: product strategy, MVP and SaaS development, design and engineering for digital products built to grow. Start with BloomStack.',
    h1: 'Digital product development services',
    heroIntro:
      'Strategy, design and engineering for MVPs, SaaS platforms and web-based products, from the first concept through launch and beyond.',
    heroCtaLabel: 'Start Your Product',
    overviewIntro: 'Turning an idea into a product people can use',
    overviewBody: [
      'Every product begins as an idea, and most ideas contain assumptions that have not yet been tested. The distance between concept and launched product is where most of the risk sits: building the wrong thing, building too much, or building something that cannot grow.',
      'BloomStack works with founders, product teams and established businesses to close that distance. We help you define what to build first, design it properly, engineer it to scale and bring it to market, then improve it based on how people actually use it.',
    ],
    challengesTitle: 'Challenges we help with',
    challenges: [
      'An idea that needs shaping into a clear, buildable scope',
      'Uncertainty about which features matter most for a first release',
      'A limited budget that must stretch to a working, credible product',
      'The risk of an early technical decision that becomes expensive later',
      'A product that launched but cannot keep up with users or new requirements',
    ],
    solutionsTitle: 'Our solutions',
    solutions: [
      {
        title: 'Product discovery and strategy',
        description:
          'Workshops to clarify the problem, the audience, the value proposition and the competitive landscape. The outcome is a prioritized roadmap and a defined scope for a first release.',
      },
      {
        title: 'MVP development',
        description:
          'A minimum viable product contains the smallest set of features that lets you test your idea with real users. We help you choose that set carefully, then design and build it to a standard that can be built upon.',
      },
      {
        title: 'SaaS product development',
        description:
          'Subscription-based platforms with user accounts, role management, billing integration, administration tools and analytics, engineered with multi-user growth in mind.',
      },
      {
        title: 'Digital platforms and transformation',
        description:
          'Web-based products and platforms that move existing services or processes online, from customer portals to marketplace-style platforms.',
      },
      {
        title: 'Launch and iteration support',
        description:
          'Release planning, production monitoring and structured improvement cycles after launch.',
      },
    ],
    capabilitiesTitle: 'Capabilities',
    capabilities: [
      'Product strategy, roadmapping and prioritization',
      'UX research, design and prototyping',
      'Frontend, backend and API engineering',
      'Authentication, user management and permissions',
      'Subscription billing and payment integration',
      'Admin panels and internal tooling',
      'Analytics and feedback instrumentation',
      'Cloud infrastructure, deployment and monitoring',
      'Security and performance planning',
    ],
    approachTitle: 'How we take a product from plan to launch',
    approachParagraphs: [
      'We begin with discovery, where we test the idea against questions about users, value and feasibility. This often changes the plan for the better.',
      'Design follows, with prototypes that you can put in front of potential users before engineering begins. Development then proceeds in focused stages, each delivering working functionality for review.',
      'Testing, security checks and launch preparation come next. After release, we help you interpret real usage and decide what to build next. Products improve through contact with users, and we plan for that cycle from the start.',
    ],
    approachLink: { label: 'See our full process', href: '/process' },
    technologyNoteTitle: 'Technologies',
    technologyNoteParagraphs: [
      'Digital products combine a modern web frontend, a scalable backend and API, a database matched to the data model, cloud infrastructure, and services for payments, email and analytics. We recommend technology that lets you launch quickly now without closing doors later.',
    ],
    industriesTitle: 'Industries and use cases',
    industries: [
      { sector: 'Startups', detail: 'Validating an idea with a lean, well-built MVP' },
      { sector: 'Education', detail: 'Learning and course delivery platforms' },
      { sector: 'Healthcare', detail: 'Patient engagement and service tools, built with privacy requirements in mind' },
      { sector: 'Finance', detail: 'Client-facing portals and tools' },
      { sector: 'Real estate', detail: 'Listing, booking and marketplace-style platforms' },
      { sector: 'Enterprises', detail: 'New digital offerings and internal innovation projects' },
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'A defined scope that protects your budget and timeline',
      'Earlier learning from real users, before large investment',
      'A product foundation designed to scale',
      'One team accountable from strategy through launch',
      'A clear roadmap for what comes after version one',
    ],
    whyTitle: 'Why choose BloomStack for product development',
    whyPoints: [
      {
        title: 'Strategy, design and engineering together.',
        detail: 'One team means fewer gaps between what is imagined, designed and built.',
      },
      {
        title: 'We help you build less, better.',
        detail: 'A smaller, sharper first release is often the smartest start, and we will help you scope it.',
      },
      {
        title: 'Built for what comes next.',
        detail: 'We make architecture decisions with the second and third release in mind.',
      },
    ],
    overviewPageSummary: {
      intro:
        'End-to-end product development, from strategy and design to engineering and launch, for MVPs, SaaS platforms and web-based products.',
      challenges: [
        'An idea that has not yet been tested or scoped',
        'Uncertainty about what to build first',
        'Products that launch but struggle to evolve',
      ],
      capabilities: [
        'Product strategy and roadmap planning',
        'MVP design and development',
        'SaaS platform engineering',
        'Launch support and iterative improvement',
      ],
      benefits: 'A clear path from concept to market, with a product foundation designed to grow.',
      ctaLabel: 'Explore product development',
    },
    faqs: [
      {
        question: 'What is an MVP, and how do you decide what goes into it?',
        answer:
          'An MVP is the smallest working version of a product that lets you learn from real users. We decide its scope by identifying the core problem, the users who feel it most and the features essential to solving it, and by deferring everything else.',
      },
      {
        question: 'Can you help if I only have an idea and no detailed plan?',
        answer:
          'Yes. Discovery exists for exactly this situation. We help you define users, scope and priorities, so that development starts from a plan and not guesswork.',
      },
      {
        question: 'What should I consider when building a SaaS product?',
        answer:
          'Early decisions about account structure, permissions, billing, data security and scalability are costly to change later. We discuss these at the start, so the architecture supports your intended business model.',
      },
    ],
    finalCtaTitle: 'Have a product idea worth building?',
    finalCtaBody:
      'Share the idea, the audience and where you are today. We will help you shape a realistic path to launch.',
    relatedServiceSlugs: ['ui-ux-design', 'website-web-application-development', 'ai-automation-solutions'],
    visualKind: 'product',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
