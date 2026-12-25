import type { ServiceSlug } from './services';

export interface IndustryItem {
  id: string;
  name: string;
  homeSummary: string;
  overview: string;
  whatWeCanBuild: string;
  whatWeConsider: string;
  relevantServices: { label: string; slug: ServiceSlug }[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    homeSummary: 'Portals, scheduling and workflow tools designed with privacy in mind.',
    overview:
      'Healthcare organizations need software that supports staff and patients without adding friction, and that treats sensitive information with care.',
    whatWeCanBuild:
      'Appointment request portals, internal scheduling and workflow tools, patient information websites, administrative dashboards and communication tools.',
    whatWeConsider:
      'Privacy, access control and data handling come first. Regulatory requirements vary by country and by use case, and we assess them with you during discovery. We do not claim compliance certifications.',
    relevantServices: [
      { label: 'Web development', slug: 'website-web-application-development' },
      { label: 'Custom software', slug: 'custom-software-development' },
      { label: 'UI/UX design', slug: 'ui-ux-design' },
    ],
  },
  {
    id: 'education',
    name: 'Education',
    homeSummary: 'Learning platforms, administration systems and student-facing portals.',
    overview:
      'Schools, colleges and training providers juggle admissions, scheduling, communication and learning, often across disconnected tools.',
    whatWeCanBuild:
      'Learning and course delivery platforms, admission and enquiry management, student and parent portals, timetabling and administration systems.',
    whatWeConsider:
      'Ease of use for varied audiences, accessibility and reliable performance during peak periods such as admissions or exams.',
    relevantServices: [
      { label: 'Web development', slug: 'website-web-application-development' },
      { label: 'CRM & ERP', slug: 'crm-erp-development' },
      { label: 'Digital product development', slug: 'digital-product-development' },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    homeSummary: 'Dashboards, client portals and process automation where accuracy and security matter.',
    overview: 'Finance teams value accuracy, traceability and security above novelty.',
    whatWeCanBuild:
      'Client portals, approval workflows, internal dashboards, reconciliation support tools and document-processing automation.',
    whatWeConsider:
      'Secure authentication, audit trails, clear permissions and carefully tested calculations. Regulatory requirements differ by jurisdiction and are reviewed with you at the start.',
    relevantServices: [
      { label: 'Custom software', slug: 'custom-software-development' },
      { label: 'AI & automation', slug: 'ai-automation-solutions' },
      { label: 'UI/UX design', slug: 'ui-ux-design' },
    ],
  },
  {
    id: 'e-commerce',
    name: 'E-commerce',
    homeSummary: 'Storefronts, catalog tools and order workflows built for conversion and scale.',
    overview: 'Online retail rewards speed, clarity and trust at every step from product discovery to delivery.',
    whatWeCanBuild:
      'Custom storefronts, product catalog and inventory tools, checkout and payment integration, order management workflows and customer account areas.',
    whatWeConsider:
      'Page speed, mobile checkout, search visibility and the back-office tools that keep daily operations manageable.',
    relevantServices: [
      { label: 'Web development', slug: 'website-web-application-development' },
      { label: 'UI/UX design', slug: 'ui-ux-design' },
      { label: 'CRM & ERP', slug: 'crm-erp-development' },
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    homeSummary: 'Listing platforms, lead management and property workflow software.',
    overview: 'Property businesses depend on timely responses and well-organized information about listings, leads and clients.',
    whatWeCanBuild:
      'Property listing platforms with search and filters, lead and enquiry management, client portals, document handling and property management tools.',
    whatWeConsider:
      'Fast, image-rich pages, simple enquiry flows and organized follow-up so that leads do not go cold.',
    relevantServices: [
      { label: 'Web development', slug: 'website-web-application-development' },
      { label: 'CRM & ERP', slug: 'crm-erp-development' },
      { label: 'AI & automation', slug: 'ai-automation-solutions' },
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    homeSummary: 'Inventory, production tracking and operations systems that connect the floor to the office.',
    overview: 'Manufacturers need software that connects the shop floor, warehouse and office with accurate, current data.',
    whatWeCanBuild:
      'Inventory and production tracking, supplier and order management, dealer portals, maintenance scheduling and ERP-style operations systems.',
    whatWeConsider:
      'Fit with existing processes and equipment, simple interfaces for operational staff and dependable integration with accounting and logistics tools.',
    relevantServices: [
      { label: 'Custom software', slug: 'custom-software-development' },
      { label: 'CRM & ERP', slug: 'crm-erp-development' },
      { label: 'AI & automation', slug: 'ai-automation-solutions' },
    ],
  },
  {
    id: 'startups',
    name: 'Startups',
    homeSummary: 'MVPs and SaaS products built to validate quickly and scale deliberately.',
    overview: 'Early-stage companies need to learn quickly while building something strong enough to grow.',
    whatWeCanBuild:
      'Focused MVPs, SaaS platforms, investor-ready prototypes, landing pages and early-stage analytics.',
    whatWeConsider:
      'Disciplined scope, speed to first feedback and architecture that will not need replacing as soon as the product finds traction.',
    relevantServices: [
      { label: 'Digital product development', slug: 'digital-product-development' },
      { label: 'UI/UX design', slug: 'ui-ux-design' },
      { label: 'Web development', slug: 'website-web-application-development' },
    ],
  },
  {
    id: 'enterprises',
    name: 'Enterprises',
    homeSummary: 'Internal platforms, integrations and modernization for complex organizations.',
    overview: 'Large organizations face complexity of scale: many teams, many systems and many dependencies.',
    whatWeCanBuild:
      'Internal platforms, integration layers between systems, workflow and approval tools, modernization of legacy applications and AI-assisted internal tools.',
    whatWeConsider:
      'Security, permissions, documentation, phased rollout and working effectively alongside internal IT teams.',
    relevantServices: [
      { label: 'Custom software', slug: 'custom-software-development' },
      { label: 'CRM & ERP', slug: 'crm-erp-development' },
      { label: 'AI & automation', slug: 'ai-automation-solutions' },
    ],
  },
];
