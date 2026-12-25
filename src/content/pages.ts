export interface ProcessStage {
  number: string;
  title: string;
  shortSummary: string;
  purpose: string;
  whatHappens: string;
  whatYouReceive: string;
  whatWeNeed: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery and planning',
    shortSummary: 'We learn your goals, users and constraints, then define scope and priorities.',
    purpose: 'Understand your business, users and goals so that we build the right thing.',
    whatHappens:
      'We hold workshops and conversations about your objectives, audience, existing systems and constraints. We review any current software or content, identify risks and agree on priorities.',
    whatYouReceive: 'A defined scope, a prioritized feature list, a proposed approach and a plan with milestones.',
    whatWeNeed:
      'Access to the people who understand the business problem, any existing documents or systems and clarity on your goals and limits.',
  },
  {
    number: '02',
    title: 'Strategy and UI/UX design',
    shortSummary: 'We shape the structure, journeys and interface before development begins.',
    purpose: 'Decide how the product will work and look before engineering begins.',
    whatHappens:
      'We map user journeys, structure content and functionality, create wireframes and build clickable prototypes. We then develop the visual design and component library.',
    whatYouReceive: 'Wireframes, prototypes, a visual design and, where appropriate, a design system.',
    whatWeNeed: 'Timely feedback on designs and input from real users where possible.',
  },
  {
    number: '03',
    title: 'Development',
    shortSummary: 'We build in focused stages, with visibility at every step.',
    purpose: 'Turn the approved design and plan into working software.',
    whatHappens:
      'Our engineers build the frontend, backend, database and integrations in focused stages. Each stage produces something you can review. We keep code organized, documented and ready for testing.',
    whatYouReceive: 'Working builds for review, progress updates and a record of decisions made.',
    whatWeNeed:
      'Quick answers to questions, access to systems for integration and decisions on priorities when trade-offs arise.',
  },
  {
    number: '04',
    title: 'Testing and quality assurance',
    shortSummary: 'We verify function, usability, performance and security.',
    purpose: 'Confirm that the product works, performs and is secure before real users depend on it.',
    whatHappens:
      'We test functionality, usability, responsiveness across devices and browsers, performance and security. Issues are logged, fixed and retested.',
    whatYouReceive: 'A tested release candidate and a summary of what was verified.',
    whatWeNeed: 'Review of the product against your acceptance criteria, ideally with a few representative users.',
  },
  {
    number: '05',
    title: 'Deployment and launch',
    shortSummary: 'We release carefully and confirm everything works in the live environment.',
    purpose: 'Release the product smoothly and make sure everything works in the live environment.',
    whatHappens:
      'We prepare the production environment, migrate data where required, deploy the release and check key functions after go-live. We also confirm monitoring and backups.',
    whatYouReceive: 'A live product, access to relevant documentation and a handover briefing.',
    whatWeNeed:
      'Final approval, content and account details for production services, and a launch communication plan if customers will be affected.',
  },
  {
    number: '06',
    title: 'Support and maintenance',
    shortSummary: 'We keep your software secure, stable and ready to evolve.',
    purpose: 'Keep your software secure, stable and ready to evolve.',
    whatHappens:
      'We monitor performance, apply security updates, fix issues and plan improvements based on real usage and feedback.',
    whatYouReceive: 'Ongoing care and a roadmap for enhancements tailored to what we agree.',
    whatWeNeed: 'Feedback from users and a clear channel for requests.',
  },
];

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  usedFor: string;
  selectionCriteria: string[];
  confirmedTools: string[]; // Populated only after founders confirm actual stack
}

export const TECHNOLOGY_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend and interface development',
    description:
      'Modern interfaces are built from reusable components that load quickly, adapt to any screen and respond smoothly to user actions.',
    usedFor: 'Websites, web applications, dashboards, customer portals',
    selectionCriteria: [
      'Accessible semantic markup and keyboard-friendly interactions',
      'Predictable component architecture with strong type safety',
      'Fast initial rendering, image optimization and search readiness',
    ],
    confirmedTools: [],
  },
  {
    id: 'backend',
    title: 'Backend and APIs',
    description: 'The backend holds your business logic, handles security and connects to other systems.',
    usedFor: 'Business applications, integrations, SaaS platforms, automation services',
    selectionCriteria: [
      'Clean API contracts that are easy to document and integrate',
      'Clear separation between domain logic, validation and transport layers',
      'Dependable ecosystems with long-term security maintenance',
    ],
    confirmedTools: [],
  },
  {
    id: 'databases',
    title: 'Databases and data storage',
    description: 'The right database depends on the shape of your data and how it will be queried.',
    usedFor: 'Transactional systems, content-driven platforms, reporting, high-speed lookups',
    selectionCriteria: [
      'Strong data integrity for business-critical workflows and records',
      'Schema and indexing aligned to real reporting and query patterns',
      'Clear backup, migration and recovery procedures',
    ],
    confirmedTools: [],
  },
  {
    id: 'cloud',
    title: 'Cloud, deployment and DevOps',
    description: 'Reliable software depends on reliable delivery and hosting.',
    usedFor: 'Hosting, automated deployment, performance monitoring',
    selectionCriteria: [
      'Reproducible builds and automated checks before release',
      'HTTPS by default and least-privilege secret management',
      'Right-sized hosting cost without premature infrastructure complexity',
    ],
    confirmedTools: [],
  },
  {
    id: 'ai',
    title: 'AI and automation',
    description: 'AI components are integrated carefully, with evaluation and human review where needed.',
    usedFor: 'Chatbots, document processing, intelligent workflows, AI features inside products',
    selectionCriteria: [
      'Explicit evaluation against realistic examples before launch',
      'Privacy review of what information crosses external model boundaries',
      'Human-in-the-loop review and fallback paths wherever accuracy matters',
    ],
    confirmedTools: [],
  },
  {
    id: 'design',
    title: 'Design and collaboration',
    description: 'Design and engineering share tools, so that handoff is smooth.',
    usedFor: 'UX research outputs, prototypes, design systems',
    selectionCriteria: [
      'Shared component tokens bridging interface design and frontend code',
      'Interactive prototypes for early validation before engineering investment',
      'Clear documentation of responsive states, edge cases and accessibility',
    ],
    confirmedTools: [],
  },
  {
    id: 'quality',
    title: 'Quality and security',
    description: 'Testing and security practices run alongside development.',
    usedFor: 'Reliable releases and reduced risk',
    selectionCriteria: [
      'Automated and manual testing across core user journeys and devices',
      'Code review, dependency checks and secure configuration reviews',
      'Least-privilege access control and strict input validation',
    ],
    confirmedTools: [],
  },
];

export const HOME_WHY_POINTS = [
  {
    title: 'Business goals come first',
    description:
      'We begin with the outcome you need, whether that is smoother operations, a better customer experience or a product ready for its first users. Technology is chosen to serve that outcome, never the other way around.',
  },
  {
    title: 'Design and engineering work as one team',
    description:
      'Designers and engineers collaborate from the first workshop. That means fewer surprises during development and products that feel coherent from the screen to the database.',
  },
  {
    title: 'Foundations that can carry growth',
    description:
      'Clean architecture, maintainable code and thoughtful integrations allow your software to take on new users, features and requirements without starting over.',
  },
  {
    title: 'Candid, clear communication',
    description:
      'You will know what we are building, why we are building it and what it takes. If a feature will not earn its cost, we will say so early.',
  },
  {
    title: 'AI that earns its place',
    description:
      'We apply AI and automation where they genuinely help, and we are upfront about what they can and cannot do.',
  },
];

export const HOME_EXPERTISE = [
  'Frontend and backend engineering for web platforms and business applications',
  'Interface, interaction and product design',
  'System integrations and API development',
  'Business process automation and workflow design',
  'Software modernization for aging or fragmented systems',
  'Performance, security and reliability engineering',
];

export const HOME_OUTCOMES = [
  {
    title: 'Less manual effort',
    description:
      'Repetitive tasks move out of spreadsheets and inboxes and into systems that handle them consistently, which gives your team time for work that needs human judgment.',
  },
  {
    title: 'Clearer visibility',
    description:
      'When data lives in one place, decisions rest on current information instead of scattered reports.',
  },
  {
    title: 'Better customer experiences',
    description:
      'Faster, simpler and more reliable digital experiences make it easier for customers to find you, trust you and do business with you.',
  },
  {
    title: 'Room to grow',
    description:
      'Software designed with growth in mind adapts to new demand, new teams and new ideas without costly rebuilds.',
  },
];

export const HOME_FAQS = [
  {
    question: 'What does BloomStack do?',
    answer:
      'BloomStack is a software development company. We design and build websites, web applications, custom software, CRM and ERP platforms, AI and automation solutions, and digital products, covering strategy, design, engineering, testing, launch and support.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'We work with startups, growing businesses and larger organizations that need software built around specific goals and workflows.',
  },
  {
    question: 'Do you build custom software, or adapt templates?',
    answer:
      'Our focus is custom work shaped around your requirements. Where an existing platform or framework is the sensible foundation, we will recommend it and explain why, because the best solution is the one that fits your needs and budget.',
  },
  {
    question: 'How do I start a project?',
    answer:
      'Use the project estimate form to tell us what you want to achieve. We review your request, ask clarifying questions where needed and discuss the best next step with you.',
  },
  {
    question: 'Can you improve a website or system we already have?',
    answer:
      'Yes. We can redesign, extend, integrate or modernize existing websites and software, and we begin by understanding what works today so that nothing valuable is lost.',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Clarity before complexity',
    description:
      'The best solutions are usually the simplest ones that fully solve the problem. We work to make products, plans and conversations easier to understand, not harder.',
  },
  {
    title: 'Craft in the details',
    description:
      'Spacing, naming, error messages, edge cases: the small decisions are what separate software people tolerate from software they trust.',
  },
  {
    title: 'Candid collaboration',
    description:
      'We share what we know, flag risks early and explain our recommendations in plain language. Good decisions depend on honest information.',
  },
  {
    title: 'Curiosity with discipline',
    description:
      'We enjoy learning new tools and techniques, and we adopt them only when they serve the project in front of us.',
  },
  {
    title: 'Responsible innovation',
    description:
      'Powerful technology, AI in particular, carries responsibilities around privacy, accuracy and fairness. We take those seriously and design with them in mind.',
  },
  {
    title: 'Built to last',
    description:
      'We write software to be understood, maintained and extended by the next team, not only to pass today\'s review.',
  },
];

export const ABOUT_DIFFERENTIATORS = [
  {
    title: 'Design and engineering share one table.',
    description:
      'Many projects suffer when design and development are treated as separate phases. At BloomStack, the people responsible for how a product feels and the people responsible for how it works plan the product together from the beginning.',
  },
  {
    title: 'We start with the business problem.',
    description:
      'Before recommending a technology or a feature list, we want to understand how your business earns, operates and serves its customers. That context shapes every later decision.',
  },
  {
    title: 'We treat AI as a tool, not a headline.',
    description:
      'AI and automation can create real value when they are applied to the right problem. We help you identify those problems, and we tell you plainly when a simpler solution will do.',
  },
  {
    title: 'We design for the second year, not only the first release.',
    description:
      'Launch is a milestone, not a finish line. We plan architecture, documentation and handover so your software stays maintainable as your needs change.',
  },
];

export const INSIGHT_TOPICS = [
  {
    slug: 'web-development',
    name: 'Web Development',
    description: 'Building fast, secure and maintainable websites and web applications',
  },
  {
    slug: 'software-engineering',
    name: 'Software Engineering',
    description: 'Architecture, quality and the practice of building software that lasts',
  },
  {
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    description: 'Usability, research, design systems and accessible interfaces',
  },
  {
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    description: 'What AI can and cannot do for real businesses',
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    description: 'Finding and automating the processes worth automating',
  },
  {
    slug: 'crm-erp',
    name: 'CRM & ERP',
    description: 'Choosing, building and adopting business management systems',
  },
  {
    slug: 'digital-product-development',
    name: 'Digital Product Development',
    description: 'From idea to MVP to launch and growth',
  },
];

export const PROCESS_FAQS = [
  {
    question: 'How long does a project take?',
    answer:
      'Timelines depend on scope, complexity and how quickly decisions and feedback are provided. After discovery, we give you a phased timeline with milestones. We avoid offering fixed durations before we understand the project.',
  },
  {
    question: 'Will I be involved during development?',
    answer:
      'Yes. You will review progress at agreed points, give feedback and make priority decisions. Your involvement is one of the strongest predictors of a successful project.',
  },
  {
    question: 'What if requirements change during the project?',
    answer:
      'Change is normal. We discuss the effect of any change on scope, schedule and cost, and agree how to handle it before work proceeds.',
  },
];

export const FAQ_GROUPS = [
  {
    id: 'working-with-us',
    title: 'Working with BloomStack',
    items: [
      {
        question: 'Can you work alongside our in-house team or other vendors?',
        answer:
          'Yes. We can take responsibility for a whole project or contribute a defined part, such as design, a specific module, an integration or a technical review. We aim to fit around your existing team and tools.',
      },
      {
        question: 'How will we communicate during the project?',
        answer:
          'We agree on a communication rhythm at the start, including who your main contact is, how often you will receive updates and how decisions are recorded.',
      },
      {
        question: 'What do you need from us to get started?',
        answer:
          'A clear idea of your goal, the people who can answer questions about your business and users, and access to any existing systems or content that the project touches. A finished brief is not required.',
      },
    ],
  },
  {
    id: 'planning-and-cost',
    title: 'Planning and cost',
    items: [
      {
        question: 'How much does a project cost?',
        answer:
          'The cost depends on what is being built: the number of features, the complexity of the logic, the integrations involved, the depth of design and the timeline. We do not quote prices without understanding scope. After you share your project, we provide an estimate that explains its assumptions.',
      },
      {
        question: 'How do I prepare a good project brief?',
        answer:
          'Describe the problem, the people who will use the solution, what success would look like and anything the project must connect to. Add examples you like and constraints you know about. Our project enquiry form is structured to help you do this.',
      },
      {
        question: 'Can we start small?',
        answer:
          'Yes. Starting with a focused first phase is often wise, whether that is discovery, a prototype or a single module. It lets you see results and adjust before committing further.',
      },
    ],
  },
  {
    id: 'delivery-and-support',
    title: 'Delivery and support',
    items: [
      {
        question: 'Will we receive documentation and training?',
        answer:
          'We provide documentation appropriate to the project, and we plan a handover so that your team understands how the product works. The scope of training is agreed per project.',
      },
      {
        question: 'Can we make changes after launch?',
        answer:
          'Yes. Most products evolve after launch. Changes can be handled as planned improvements or ongoing support, depending on what we agree.',
      },
      {
        question: 'How do you approach security?',
        answer:
          'Security is considered from the start: secure authentication, access control, safe handling of data, dependency management and review before release. The depth of measures depends on the sensitivity of the product and any regulatory requirements, which we discuss at the beginning.',
      },
    ],
  },
  {
    id: 'about-services',
    title: 'About our services',
    items: [
      {
        question: 'Website & web application development — Can I update my website content myself?',
        answer:
          'Yes. We can include a content management system so your team can edit pages, news or product information without developer help.',
      },
      {
        question: 'Website & web application development — Can a website support more than one language?',
        answer:
          'It can. Multilingual structure affects design, content and search setup, so we plan for it at the beginning.',
      },
      {
        question: 'UI/UX design — Can you work from our existing brand guidelines?',
        answer:
          'Yes. We build on your colors, typography and tone, and we can extend them into a more complete design system if needed.',
      },
      {
        question: 'Custom software development — Can you take over software that another team built?',
        answer:
          'Often, yes. We begin with a technical review of the code, documentation and infrastructure, then recommend whether to continue, improve or rebuild parts of it.',
      },
      {
        question: 'CRM & ERP development — Will a new system replace all our existing tools?',
        answer:
          'Not necessarily. Some tools are best kept and connected. We help you decide what to replace and what to integrate.',
      },
      {
        question: 'CRM & ERP development — How do you help our team adopt a new system?',
        answer:
          'By involving real users in design, launching in phases, providing clear materials and responding quickly to feedback in the first weeks.',
      },
      {
        question: 'AI & automation solutions — Will AI replace the people on my team?',
        answer:
          'Our focus is on removing repetitive work so that people can concentrate on tasks that need judgment, with review steps built into processes where accuracy matters.',
      },
      {
        question: 'AI & automation solutions — Can AI features be added to our existing website or software?',
        answer:
          'Often yes, through integration with your current systems. We assess feasibility and data requirements first.',
      },
      {
        question: 'Digital product development — How involved do I need to be?',
        answer:
          'Your input matters most in discovery, scope decisions and review points. We handle day-to-day design and engineering and keep you informed.',
      },
    ],
  },
];
