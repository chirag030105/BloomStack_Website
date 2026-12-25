# BloomStack — Website Content Document

**Stage 3A deliverable · Status: DRAFT FOR APPROVAL · No website files have been modified**

---

## HOW TO READ THIS DOCUMENT

- **Language:** American English throughout, written for international English-speaking business readers.
- **Heading tags:** `[H1]`, `[H2]`, `[H3]` show the intended heading hierarchy for each page. Every page has exactly one `[H1]`.
- **TODO markers:** `[TODO: …]` marks a fact that BloomStack has not supplied. Nothing under a TODO is to be invented. Each one must be answered or removed before publishing.
- **Site URL:** `{SITE_URL}` stands for the live domain `[TODO: confirm domain]`. Canonical URLs are written as `{SITE_URL}/slug`.
- **Slugs:** The slugs below are recommendations. In Stage 3B they must be reconciled with the routes that already exist in the project, and existing routes are kept unless a change is clearly justified.
- **Keywords:** Keyword themes come from the master prompt's service themes and are labeled by search intent only. No search volume, competition or ranking data has been assumed. The Stage 2 keyword map was not available in this drafting session, so if an approved map differs, the metadata here should be aligned to it before Stage 3B.
- **Technology names:** Technologies named in the copy (React, Next.js, Node.js and similar) are indicative. They must be confirmed against the stack BloomStack genuinely uses before publishing (see open item 7).
- **Alt text:** Image alt text suggestions describe the *intended* visuals. In Stage 3B, adjust each one to describe the actual image on the page.
- **Testimonials:** No genuine testimonials have been supplied, so none are written. The testimonial section stays unpublished until real, permissioned testimonials exist.
- **CTA wording:** Every CTA label names the action the button really performs and its destination.

---

## OPEN ITEMS REGISTER (facts needed from BloomStack)

| # | Item needed | Used on |
|---|---|---|
| 1 | Registered legal company name, registered address, governing jurisdiction | Legal pages, footer, Contact |
| 2 | Contact email, phone number, business address (if public), working hours | Contact, footer, legal pages |
| 3 | Target markets BloomStack genuinely intends to serve | Home, About, FAQ, Contact |
| 4 | Founders and team: names, roles, short bios, photos | About |
| 5 | Founding year and any founding story the founders want told | About |
| 6 | Real portfolio projects, labeled client work, internal product or demonstration; verified outcomes only | Home, Our Work, service pages |
| 7 | Technologies, frameworks and platforms genuinely used in delivery | Technologies, service pages |
| 8 | Genuine testimonials with written permission to publish | Home, Our Work |
| 9 | Careers: open roles, location and work model, benefits | Careers |
| 10 | Official social profile URLs | Footer, Organization schema |
| 11 | Analytics, cookie and form tools actually in use | Cookie Policy, Privacy Policy |
| 12 | Engagement models, response-time commitment, NDA practice, code ownership terms, post-launch support terms | Contact, Get a Quote, FAQ, service pages |
| 13 | Industries where BloomStack has genuine delivery experience, if any are to be claimed | Industries |
| 14 | Confirmation that the process, culture and client-commitment statements reflect real practice | Process, About, Careers |

---

## GLOBAL ELEMENTS

**Site name:** BloomStack
**Tagline:** Software built to grow.
**Primary navigation:** Home · Services (Website & Web Application Development, UI/UX Design, Custom Software Development, CRM & ERP Development, AI & Automation Solutions, Digital Product Development) · Our Work · Industries · Technologies · Process · Insights · About · Contact
**Persistent header button:** Start Your Project → `/get-a-quote`
**Footer description:** BloomStack designs and builds websites, web applications, custom software, CRM and ERP platforms and AI automation for businesses that want technology built to last.
**Footer columns:** Services · Company (About, Our Work, Careers, Contact) · Resources (Insights, FAQ, Process, Technologies) · Legal (Privacy Policy, Terms of Service, Cookie Policy)
**Footer legal line:** © {YEAR} {LEGAL_COMPANY_NAME} `[TODO: legal name]`. All rights reserved.
**Default social sharing title:** BloomStack | Custom Software & Web Development Company
**Default social sharing description:** Websites, web applications, custom software, CRM and ERP systems and AI automation, designed and engineered to grow with your business.
**Structured data recommendation:** Organization and WebSite on the homepage; BreadcrumbList on inner pages; Service on each service page. FAQPage markup only for questions that are visible on the page.

---

# PAGE 1 — HOMEPAGE

### SEO specification

- **URL slug:** `/`
- **Canonical:** `{SITE_URL}/`
- **Primary keyword:** custom software development company
- **Secondary keywords:** web application development, UI/UX design services, CRM and ERP development, AI automation services, digital product development
- **Long-tail variations:** custom software for growing businesses · software development company for startups and enterprises · build a web application for my business
- **Search intent:** Commercial investigation and brand navigation. Visitors want to know who BloomStack is, what it builds and whether it fits their need.
- **SEO title:** BloomStack | Custom Software & Web Development Company
- **Meta description:** BloomStack designs and builds websites, web applications, custom software, CRM and ERP systems and AI automation for businesses ready to grow.
- **Internal links out:** `/services`, six service pages, `/process`, `/technologies`, `/industries`, `/our-work`, `/about`, `/faq`, `/get-a-quote`, `/contact`
- **Image alt text suggestions:**
  - Hero visual: "Layered interface panels and code fragments representing BloomStack's design and engineering work"
  - Process visual: "Six-stage development timeline from discovery to long-term support"

### Page copy

#### [H1] Software built to grow as your business does.

BloomStack is a software development company. We design and engineer websites, web applications, custom business software, CRM and ERP platforms, and practical AI automation, all built around the way your business actually works.

**[CTA — Primary]** Start Your Project → `/get-a-quote`
**[CTA — Secondary]** Explore Our Capabilities → `/services`

#### [H2] Technology that starts with your business

Most software problems begin as business problems. A process has outgrown its spreadsheets. A customer journey loses people halfway through. An idea needs to become something real people can use.

BloomStack exists to solve problems like these with careful thinking and careful engineering. We bring software development, product design and automation together in one team, so the people shaping your interface are in the same conversation as the people building your backend. The result is software that feels coherent, performs reliably and can evolve with you.

#### [H2] Six services, one joined-up team

Every engagement begins with one question: what does this need to achieve for your business? From there, we combine the design, engineering and automation expertise the work calls for.

##### [H3] Website & Web Application Development
Fast, responsive and secure websites and web applications, from refined business sites to customer portals, dashboards and e-commerce platforms.
**[Link]** Explore web development → `/services/website-web-application-development`

##### [H3] UI/UX Design
Research-led interface and experience design that makes complex products clear, consistent and easy to use.
**[Link]** Explore UI/UX design → `/services/ui-ux-design`

##### [H3] Custom Software Development
Bespoke software shaped around your operations, integrated with the tools you already rely on and designed to scale.
**[Link]** Explore custom software → `/services/custom-software-development`

##### [H3] CRM & ERP Development
Customer and business management systems that centralize your data, structure your workflows and give every team a single source of truth.
**[Link]** Explore CRM and ERP development → `/services/crm-erp-development`

##### [H3] AI & Automation Solutions
Practical AI and workflow automation, from intelligent chatbots to document processing, applied where it genuinely saves time and effort.
**[Link]** Explore AI and automation → `/services/ai-automation-solutions`

##### [H3] Digital Product Development
Product strategy, design and engineering for MVPs, SaaS platforms and web-based products, from first concept through launch and beyond.
**[Link]** Explore product development → `/services/digital-product-development`

#### [H2] Why businesses choose BloomStack

##### [H3] Business goals come first
We begin with the outcome you need, whether that is smoother operations, a better customer experience or a product ready for its first users. Technology is chosen to serve that outcome, never the other way around.

##### [H3] Design and engineering work as one team
Designers and engineers collaborate from the first workshop. That means fewer surprises during development and products that feel coherent from the screen to the database.

##### [H3] Foundations that can carry growth
Clean architecture, maintainable code and thoughtful integrations allow your software to take on new users, features and requirements without starting over.

##### [H3] Candid, clear communication
You will know what we are building, why we are building it and what it takes. If a feature will not earn its cost, we will say so early.

##### [H3] AI that earns its place
We apply AI and automation where they genuinely help, and we are upfront about what they can and cannot do.

#### [H2] Our expertise

BloomStack's work covers the full life of a digital product: strategy, design, engineering, quality assurance, launch and ongoing support.

- Frontend and backend engineering for web platforms and business applications
- Interface, interaction and product design
- System integrations and API development
- Business process automation and workflow design
- Software modernization for aging or fragmented systems
- Performance, security and reliability engineering

#### [H2] Technologies chosen for fit, not fashion

We select technologies according to what a project needs: modern frameworks for fast, accessible interfaces; dependable backend languages and databases; cloud infrastructure that scales sensibly; and AI tooling where it adds real value. `[TODO: confirm the technologies BloomStack genuinely uses before publishing.]`

**[Link]** See our technologies → `/technologies`

#### [H2] A development process built for clarity

Good software comes from a process you can see and understand. Our approach moves through six stages, each with a clear purpose.

1. **Discovery and Planning:** We learn your goals, users and constraints, then define scope and priorities.
2. **Strategy and UI/UX Design:** We shape the structure, journeys and interface before development begins.
3. **Development:** We build in focused stages, with visibility at every step.
4. **Testing and Quality Assurance:** We verify function, usability, performance and security.
5. **Deployment and Launch:** We release carefully and confirm everything works in the live environment.
6. **Support and Maintenance:** We keep your software secure, stable and ready to evolve.

**[Link]** See how we work → `/process`

#### [H2] Industries we build for

- **Healthcare:** Portals, scheduling and workflow tools designed with privacy in mind.
- **Education:** Learning platforms, administration systems and student-facing portals.
- **Finance:** Dashboards, client portals and process automation where accuracy and security matter.
- **E-commerce:** Storefronts, catalog tools and order workflows built for conversion and scale.
- **Real Estate:** Listing platforms, lead management and property workflow software.
- **Manufacturing:** Inventory, production tracking and operations systems that connect the floor to the office.
- **Startups:** MVPs and SaaS products built to validate quickly and scale deliberately.
- **Enterprises:** Internal platforms, integrations and modernization for complex organizations.

**[Link]** Explore industries → `/industries`

#### [H2] Selected work

`[TODO: Add three genuine projects only. Label each as Client Project, Internal Product or Demonstration Project. Include only verified outcomes. If no projects are ready to show, hide this section until they are.]`

Template for each project card:
- **Project name:** `[TODO]`
- **Type label:** `[TODO: Client Project / Internal Product / Demonstration Project]`
- **One-line summary:** `[TODO]`
- **Services used:** `[TODO]`
- **Link:** View project → `/our-work/[project-slug]`

#### [H2] What good software changes

##### [H3] Less manual effort
Repetitive tasks move out of spreadsheets and inboxes and into systems that handle them consistently, which gives your team time for work that needs human judgment.

##### [H3] Clearer visibility
When data lives in one place, decisions rest on current information instead of scattered reports.

##### [H3] Better customer experiences
Faster, simpler and more reliable digital experiences make it easier for customers to find you, trust you and do business with you.

##### [H3] Room to grow
Software designed with growth in mind adapts to new demand, new teams and new ideas without costly rebuilds.

#### [H2] Testimonials

`[Section intentionally not written. Publish only genuine testimonials supplied with written permission. See open item 8.]`

#### [H2] Frequently asked questions

##### [H3] What does BloomStack do?
BloomStack is a software development company. We design and build websites, web applications, custom software, CRM and ERP platforms, AI and automation solutions, and digital products, covering strategy, design, engineering, testing, launch and support.

##### [H3] Who do you work with?
We work with startups, growing businesses and larger organizations that need software built around specific goals and workflows. `[TODO: confirm and add target markets, open item 3.]`

##### [H3] Do you build custom software, or adapt templates?
Our focus is custom work shaped around your requirements. Where an existing platform or framework is the sensible foundation, we will recommend it and explain why, because the best solution is the one that fits your needs and budget.

##### [H3] How do I start a project?
Use the project estimate form to tell us what you want to achieve. We review your request, ask clarifying questions where needed and discuss the best next step with you.

##### [H3] Can you improve a website or system we already have?
Yes. We can redesign, extend, integrate or modernize existing websites and software, and we begin by understanding what works today so that nothing valuable is lost.

#### [H2] Have an idea, a bottleneck or a system that needs rethinking?

Tell us what you are trying to achieve. We will help you work out what to build, how to build it and where to begin.

**[CTA — Primary]** Start Your Project → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 2 — ABOUT US

### SEO specification

- **URL slug:** `/about`
- **Canonical:** `{SITE_URL}/about`
- **Primary keyword:** about BloomStack software development company
- **Secondary keywords:** software development team, technology company approach, software engineering and design company
- **Long-tail variations:** how BloomStack builds software · business-focused software development company
- **Search intent:** Navigational and trust-building. Visitors who are considering BloomStack want to understand who is behind it and how it works.
- **SEO title:** About BloomStack | Software Development Company
- **Meta description:** Learn how BloomStack approaches software development: business-first thinking, thoughtful design and engineering built to scale with you.
- **Internal links out:** `/services`, `/process`, `/technologies`, `/careers`, `/contact`
- **Image alt text suggestions:**
  - Team image: "BloomStack team members collaborating on a product design `[TODO: replace with description of the actual photo]`"
  - Founder portraits: "Portrait of `[TODO: founder name]`, `[TODO: role]` at BloomStack"

### Page copy

#### [H1] Technology shaped by the way businesses actually work

BloomStack is a software development and digital technology company. We design and build websites, web applications, custom software, CRM and ERP platforms and AI-driven automation for organizations that want their technology to do more than simply keep up.

#### [H2] Our story

Good software is rarely a purely technical achievement. It is a decision about what matters, a design that makes that decision obvious, and engineering that holds up when the business changes. That conviction sits at the center of BloomStack.

The name reflects how we think about technology. A stack is the foundation: the code, infrastructure and architecture that everything else depends on. Bloom is what that foundation should make possible, which is products, teams and businesses that grow. `[TODO: confirm the naming rationale with the founders before publishing.]`

`[TODO: Add the founders' own account of why BloomStack was started, the founding year and any milestones they want to share. Do not publish dates, client numbers or achievements that have not been verified.]`

#### [H2] Our vision

To be the technology company businesses turn to when they want to build something that lasts: software that is clear in purpose, considered in design and strong in engineering.

#### [H2] Our mission

To help businesses turn ideas and operational challenges into practical digital solutions, through modern software engineering, thoughtful design, intelligent automation and scalable technology.

#### [H2] The values behind our work

##### [H3] Clarity before complexity
The best solutions are usually the simplest ones that fully solve the problem. We work to make products, plans and conversations easier to understand, not harder.

##### [H3] Craft in the details
Spacing, naming, error messages, edge cases: the small decisions are what separate software people tolerate from software they trust.

##### [H3] Candid collaboration
We share what we know, flag risks early and explain our recommendations in plain language. Good decisions depend on honest information.

##### [H3] Curiosity with discipline
We enjoy learning new tools and techniques, and we adopt them only when they serve the project in front of us.

##### [H3] Responsible innovation
Powerful technology, AI in particular, carries responsibilities around privacy, accuracy and fairness. We take those seriously and design with them in mind.

##### [H3] Built to last
We write software to be understood, maintained and extended by the next team, not only to pass today's review.

#### [H2] What makes BloomStack different

**Design and engineering share one table.** Many projects suffer when design and development are treated as separate phases. At BloomStack, the people responsible for how a product feels and the people responsible for how it works plan the product together from the beginning.

**We start with the business problem.** Before recommending a technology or a feature list, we want to understand how your business earns, operates and serves its customers. That context shapes every later decision.

**We treat AI as a tool, not a headline.** AI and automation can create real value when they are applied to the right problem. We help you identify those problems, and we tell you plainly when a simpler solution will do.

**We design for the second year, not only the first release.** Launch is a milestone, not a finish line. We plan architecture, documentation and handover so your software stays maintainable as your needs change.

#### [H2] Our approach to technology

We choose tools for the problem at hand. That usually means proven, well-supported technologies for the foundations of a product, and newer tools only where they offer a clear advantage.

Security, performance and accessibility are part of how we build from the start, not a final checklist. Code is written to be readable and testable, because software that cannot be understood cannot be safely improved.

When a project involves AI, we begin with a clearly defined task, realistic expectations and a plan for how the results will be reviewed.

#### [H2] Meet the founders

`[TODO: For each founder, add name, role, a 60 to 80 word biography and a portrait. Include only verified background and experience. Do not publish claims about years of experience, previous employers or achievements unless the founders confirm them.]`

Template:
- **`[TODO: Founder name]`**, `[TODO: Role]`
- `[TODO: Short biography focused on what the founder does at BloomStack and what they care about in building software.]`

#### [H2] How we work together

We believe good work comes from teams that ask questions, share context and take pride in finishing what they start. We aim to keep the way we work visible and collaborative, so that clients feel like part of the project and not spectators to it. `[TODO: confirm that this reflects the team's real working culture, open item 14.]`

#### [H2] Our commitment to clients

- **Clear scope.** We define what is being built, and why, before development begins.
- **Honest estimates.** We explain our assumptions and tell you early if something changes.
- **Regular visibility.** You will see progress as it happens. `[TODO: confirm communication cadence.]`
- **Documentation and handover.** You should always be able to understand what has been built. `[TODO: confirm ownership and handover terms, open item 12.]`
- **Support after launch.** We plan for what happens once your product is live. `[TODO: confirm support terms.]`

#### [H2] Let's talk about what you want to build

**[CTA — Primary]** Talk to Our Team → `/contact`
**[CTA — Secondary]** Explore Our Capabilities → `/services`

---

# PAGE 3 — SERVICES OVERVIEW

### SEO specification

- **URL slug:** `/services`
- **Canonical:** `{SITE_URL}/services`
- **Primary keyword:** software development services
- **Secondary keywords:** web application development services, UI/UX design services, custom software development services, CRM and ERP development services, AI automation services, digital product development services
- **Long-tail variations:** software development services for businesses · which software service does my business need
- **Search intent:** Commercial investigation. Visitors are comparing services and deciding where to begin.
- **SEO title:** Software Development Services | BloomStack
- **Meta description:** Explore BloomStack's six core services: web development, UI/UX design, custom software, CRM and ERP, AI automation and digital product development.
- **Internal links out:** six service pages, `/process`, `/technologies`, `/industries`, `/get-a-quote`, `/contact`
- **Image alt text suggestions:**
  - Overview graphic: "Six connected service areas of BloomStack arranged around a central product"

### Page copy

#### [H1] Software development services designed around your business

BloomStack brings together web development, interface design, custom software, business systems, AI automation and product engineering. You can engage us for a single service or for a full journey from idea to launch.

Each service below is led by the same principle: start with the business outcome, then build the right technology to achieve it.

#### [H2] Website & Web Application Development

**Introduction.** Responsive, secure and scalable websites and web applications, from business sites that earn enquiries to customer portals and e-commerce platforms.

**Challenges we address**
- Websites that are slow, dated or difficult to use on mobile
- Platforms that cannot grow with traffic or new features
- Processes that depend on manual work and disconnected tools

**Main capabilities**
- Custom business websites and web applications
- Frontend and backend development
- E-commerce development and payment integration
- Performance optimization and secure architecture

**Business benefits.** A stronger digital presence, a faster experience for visitors and a platform that your team can manage and extend.

**Related technologies.** React, Next.js, TypeScript, Node.js `[TODO: confirm]`

**[CTA]** Explore web development → `/services/website-web-application-development`

#### [H2] UI/UX Design

**Introduction.** User-centered design for websites, web applications and mobile apps, grounded in research and tested through prototypes.

**Challenges we address**
- Products that users find confusing or abandon midway
- Inconsistent interfaces that slow design and development
- Accessibility gaps that exclude users

**Main capabilities**
- UX research and user journey mapping
- Wireframing, prototyping and interaction design
- Visual and interface design
- Design systems for consistency at scale

**Business benefits.** Products that are easier to use, easier to build and easier to maintain, with fewer costly changes after development.

**Related technologies.** Figma and prototyping tools `[TODO: confirm]`

**[CTA]** Explore UI/UX design → `/services/ui-ux-design`

#### [H2] Custom Software Development

**Introduction.** Software engineered for the way your organization actually works, when off-the-shelf tools no longer fit.

**Challenges we address**
- Teams working around the limits of generic software
- Disconnected systems that require manual re-entry
- Legacy applications that are hard to change or support

**Main capabilities**
- Business application and internal tool development
- Software integration and API development
- Modernization of legacy systems
- Scalable, secure architecture

**Business benefits.** Software that matches your processes, connects your systems and can be extended as the business evolves.

**Related technologies.** Python, Node.js, PostgreSQL, cloud platforms `[TODO: confirm]`

**[CTA]** Explore custom software → `/services/custom-software-development`

#### [H2] CRM & ERP Development

**Introduction.** Custom customer relationship management and enterprise resource planning systems that unify data and structure workflows.

**Challenges we address**
- Customer information scattered across tools and teams
- Manual approvals, hand-offs and reporting
- Off-the-shelf systems that need heavy workarounds

**Main capabilities**
- Custom CRM development for sales, service and customer management
- ERP modules for inventory, finance, operations and more
- Workflow management and business process automation
- Reporting dashboards and data integration

**Business benefits.** A single source of truth, smoother operations and clearer insight into customers and performance.

**Related technologies.** Web application frameworks, relational databases, integration APIs `[TODO: confirm]`

**[CTA]** Explore CRM and ERP development → `/services/crm-erp-development`

#### [H2] AI & Automation Solutions

**Introduction.** Practical AI and automation, from chatbots to document processing and intelligent workflows, applied where they genuinely help.

**Challenges we address**
- Repetitive manual tasks that consume skilled time
- Customer questions that could be answered faster
- Information buried in documents and inboxes

**Main capabilities**
- AI chatbot and assistant development
- Intelligent workflow and business process automation
- AI integration into existing products and systems
- Custom AI solutions built around defined use cases

**Business benefits.** Reduced repetitive work, faster responses and more consistent processes, with human oversight where it matters.

**Related technologies.** Python, language model APIs, workflow tools `[TODO: confirm]`

**[CTA]** Explore AI and automation → `/services/ai-automation-solutions`

#### [H2] Digital Product Development

**Introduction.** End-to-end product development, from strategy and design to engineering and launch, for MVPs, SaaS platforms and web-based products.

**Challenges we address**
- An idea that has not yet been tested or scoped
- Uncertainty about what to build first
- Products that launch but struggle to evolve

**Main capabilities**
- Product strategy and roadmap planning
- MVP design and development
- SaaS platform engineering
- Launch support and iterative improvement

**Business benefits.** A clear path from concept to market, with a product foundation designed to grow.

**Related technologies.** Modern web frameworks, cloud infrastructure, subscription and analytics tooling `[TODO: confirm]`

**[CTA]** Explore product development → `/services/digital-product-development`

#### [H2] Not sure where to start?

Many projects involve more than one service. A new product, for example, may need design, web development and later an automation layer. Tell us what you are trying to achieve, and we will help you define the right combination.

##### [H3] How do I know which service I need?
Begin with the problem. If you need a new public presence, start with web development. If users struggle with an existing product, begin with UX. If your team works around its tools, consider custom software or a CRM or ERP system. We will help you decide during an initial conversation.

##### [H3] Can I combine several services?
Yes. Most larger projects do. Combining design, engineering and automation under one team keeps decisions consistent.

##### [H3] Can you take on part of a project?
Yes, where it makes sense. We can contribute design, a specific module, an integration or an audit alongside your existing team. `[TODO: confirm.]`

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 4 — WEBSITE & WEB APPLICATION DEVELOPMENT

### SEO specification

- **URL slug:** `/services/website-web-application-development`
- **Canonical:** `{SITE_URL}/services/website-web-application-development`
- **Primary keyword:** website development services
- **Secondary keywords:** web application development, custom website development, responsive website development, e-commerce website development, website performance optimization, secure web applications
- **Long-tail variations:** custom web application development for business · website redesign without losing search visibility · difference between a website and a web application
- **Search intent:** Commercial and transactional. Visitors are looking for a development partner for a specific website or application.
- **SEO title:** Website & Web Application Development | BloomStack
- **Meta description:** Custom website and web application development: responsive, secure, fast and built around your business goals. Discuss your project with BloomStack.
- **Internal links out:** `/services/ui-ux-design`, `/services/custom-software-development`, `/services/digital-product-development`, `/technologies`, `/process`, `/industries`, `/our-work`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "A responsive website shown across desktop, tablet and phone screens"
  - Application visual: "Web application dashboard with data tables and filters"

### Page copy

#### [H1] Website and web application development services

Fast, secure and responsive websites and web applications, engineered around the way your business sells, serves and operates.

**[CTA — Primary]** Start Your Web Project → `/get-a-quote`

#### [H2] Web development built around what your business needs it to do

A website is often the first conversation a customer has with your business. A web application is often the system your team relies on every day. Both deserve the same standard of engineering: clear architecture, considered design and code that remains dependable as you grow.

BloomStack develops custom websites and web applications for businesses that need more than a template. We shape each build around your audience, your operations and your goals, and we engineer it to load quickly, work on every screen size and stay easy to extend.

#### [H2] Challenges we help solve

- A website that looks dated, loads slowly or loses visitors on mobile
- A platform that struggles under growing traffic or cannot support new features
- Important processes that still depend on spreadsheets, email threads and manual follow-up
- An online store with friction at checkout or a catalog that is hard to manage
- Security, performance and maintenance concerns that no one has time to own

#### [H2] Our solutions

##### [H3] Business websites
Custom-designed websites that present your brand with clarity and turn interest into enquiries. Each one is built with fast loading, semantic structure and search-friendly foundations from the first line of code.

##### [H3] Custom web applications
Customer portals, internal tools, dashboards, booking systems and workflow platforms, built to match how your teams actually work.

##### [H3] E-commerce websites
Online stores with intuitive catalogs, smooth checkout flows, payment gateway integration and back-office tools that make daily management simple.

##### [H3] Performance, security and maintenance
Audits and improvements for existing websites and applications, plus ongoing care to keep them fast, secure and current.

#### [H2] Features and capabilities

- Responsive layouts that adapt to phones, tablets and desktops
- Frontend development for interactive, accessible interfaces
- Backend development, databases and APIs
- User accounts, authentication and role-based access
- Content management so your team can update the site without developers
- Integration with payment, booking, email, analytics and CRM tools
- Search-ready foundations: clean markup, metadata, structured data and fast performance
- Accessibility-minded design and development
- Scalable hosting and deployment setup

#### [H2] Our development approach

We start by defining what the website or application must achieve and who it serves. That shapes the content structure, features and technical architecture.

From there, we design key screens and flows, then build in components: reusable pieces that keep the interface consistent and the code maintainable. Features are tested on real devices and browsers as they develop, not only at the end.

Before launch, we check performance, accessibility, security and search metadata. After launch, we monitor how the product performs and plan improvements.

**[Link]** See our full process → `/process`

#### [H2] Technologies we work with

Modern web projects typically combine a component-based frontend framework such as React or Next.js, a typed language such as TypeScript, a backend built with Node.js or Python, and a relational or document database. Hosting, caching and deployment are set up to match the scale you expect. For content-heavy sites, we can integrate a headless content management system. `[TODO: confirm technologies, open item 7.]`

We choose each tool for the project, not the other way around.

**[Link]** Explore our technologies → `/technologies`

#### [H2] Industries and use cases

- **Professional services:** Lead-generating websites with clear service pages and enquiry flows
- **Retail and e-commerce:** Catalogs, carts, checkout and order management
- **Education:** Admission portals, course information and student dashboards
- **Real estate:** Property listings, search filters and enquiry management
- **Healthcare:** Appointment request portals and information websites, with privacy designed in
- **Manufacturing and distribution:** Dealer portals, product catalogs and order tracking

**[Link]** Browse industries → `/industries`

#### [H2] Benefits

- A stronger first impression that reflects the quality of your business
- A faster, smoother experience for visitors on any device
- Less manual work for your team through connected, automated workflows
- A codebase that can grow with your business instead of being rebuilt
- A site structure that search engines can read and understand

#### [H2] Why choose BloomStack for web development

**Design and development in one conversation.** Because interface design and engineering are planned together, what is designed is what gets built.

**Maintainable by design.** We write code so that future developers, whether ours or yours, can understand and extend it.

**Honest recommendations.** If a simpler solution will serve you better than a custom build, we will tell you.

#### [H2] Related projects

`[TODO: Link to genuine related projects only. Label each as Client Project, Internal Product or Demonstration Project. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] What is the difference between a website and a web application?
A website mainly presents information, such as your services, content or products. A web application lets users perform tasks, such as logging in, managing data or processing orders. Many projects combine both, and we can advise which approach fits your goals.

##### [H3] Will my website work well on mobile devices and load quickly?
Yes. Every site is built mobile-first and responsive, and we optimize images, code and hosting so pages load efficiently. We test on real devices before launch.

##### [H3] Can you redesign my existing website without harming its search visibility?
That is a core part of a careful redesign. We review your current pages, plan URL structure and redirects, and carry over the content and metadata that matter, so the transition does not discard what is already working. No one can guarantee search results, but we reduce avoidable risk.

##### [H3] Do you develop e-commerce websites?
Yes. We build online stores with product catalogs, carts, secure checkout, payment gateway integration and admin tools for managing products and orders.

#### [H2] Ready to build your website or web application?

Tell us about your audience, your goals and any systems you already use. We will help you shape a plan and estimate.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 5 — UI/UX DESIGN

### SEO specification

- **URL slug:** `/services/ui-ux-design`
- **Canonical:** `{SITE_URL}/services/ui-ux-design`
- **Primary keyword:** UI/UX design services
- **Secondary keywords:** user experience design, user interface design, website UI/UX design, mobile app UI/UX design, UX research, wireframing and prototyping, design systems, user-centered design
- **Long-tail variations:** UI/UX design for web applications · mobile app UI/UX design company · what is a design system and do I need one
- **Search intent:** Commercial investigation and transactional. Visitors want to hire a design team or understand what UI/UX work involves.
- **SEO title:** UI/UX Design Services for Web & Mobile | BloomStack
- **Meta description:** User-centered UI/UX design for websites, web apps and mobile products: research, wireframes, prototypes and design systems from BloomStack.
- **Internal links out:** `/services/website-web-application-development`, `/services/digital-product-development`, `/process`, `/industries`, `/our-work`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "Wireframes and a high-fidelity interface prototype shown side by side"
  - Design system visual: "Library of reusable interface components with consistent colors and typography"

### Page copy

#### [H1] UI/UX design services for web and mobile products

Research-led design that makes complex products feel clear, consistent and easy to use.

**[CTA — Primary]** Start Your Design Project → `/get-a-quote`

#### [H2] Design that people understand at first glance

A product can have excellent technology and still fail because people cannot figure out how to use it. User experience design is about removing that friction: understanding what people are trying to do, and shaping every step so that doing it feels natural.

BloomStack's UI/UX design practice covers the full path from research to polished interface. We design websites, web applications and mobile app interfaces that are clear to navigate, consistent in appearance and accessible to a wide range of users.

#### [H2] Problems good design solves

- Users abandon sign-up, checkout or onboarding before completing it
- Support teams answer the same "how do I…" questions again and again
- Different screens look and behave differently, which erodes trust
- Developers wait for design decisions or interpret them differently
- Accessibility has been treated as an afterthought

#### [H2] Our design services

##### [H3] UX research and discovery
Stakeholder workshops, user interviews, competitor review and journey mapping to understand who your users are and what they need. Research gives design decisions a reason beyond personal taste.

##### [H3] Information architecture and wireframing
We organize content and functionality into logical structures, then sketch screen layouts as low-fidelity wireframes. This lets you evaluate flow and structure before investing in visual detail.

##### [H3] Prototyping and interaction design
Clickable prototypes let stakeholders and test users experience the product before it is built. We define transitions, feedback and behavior so that development has a clear reference.

##### [H3] Visual and interface design
Typography, color, spacing and components, refined into an interface that reflects your brand and supports the task at hand.

##### [H3] Design systems
A shared library of components, patterns and guidelines that keeps products consistent and speeds up future design and development.

##### [H3] UX audits and redesigns
A structured review of an existing product that identifies usability problems and prioritizes improvements.

#### [H2] What our UI/UX work includes

- User personas and journey maps
- Sitemaps and user flows
- Low-fidelity wireframes and high-fidelity mockups
- Interactive prototypes for usability testing
- Responsive layouts for desktop, tablet and mobile
- Component libraries and design documentation
- Accessibility-aware color, contrast, typography and navigation decisions
- Developer-ready design handoff

#### [H2] Our design approach

We begin by clarifying who the product is for and what success looks like. Research then informs structure, and structure informs interface. At each stage we review work with you, test assumptions where possible and refine before moving on.

Accessibility is considered throughout. We design with recognized accessibility guidelines, such as WCAG, in mind, covering contrast, readable text, keyboard navigation and clear labeling.

When design is complete, we hand off specifications and assets in a form developers can build from directly, and we remain available to review the built result against the design.

#### [H2] Tools and methods

Our design workflow uses collaborative design and prototyping tools such as Figma, along with established methods like user flows, heuristic evaluation and usability testing. `[TODO: confirm tools actually used.]`

#### [H2] Where UI/UX design makes the biggest difference

- **SaaS and business platforms:** Clear dashboards, onboarding flows and settings for complex features
- **E-commerce:** Product discovery, cart and checkout flows with minimal friction
- **Healthcare and education:** Straightforward interfaces for people with varied digital confidence
- **Finance:** Trustworthy presentation of data, forms and approvals
- **Mobile applications:** Compact, touch-friendly experiences with focused navigation

#### [H2] Benefits

- Higher usability, so people can complete tasks without help
- Visual consistency that strengthens your brand
- Fewer costly changes during and after development
- Faster development through clear specifications and reusable components
- Inclusive products that serve more of your audience

#### [H2] Why choose BloomStack for UI/UX design

**Designers who work alongside engineers.** Our designs consider technical feasibility from the start, which keeps what is imagined close to what is delivered.

**Evidence before opinion.** We ground decisions in research, testing and your business goals.

**Systems, not just screens.** We build reusable foundations so that your product stays consistent as it grows.

#### [H2] Related projects

`[TODO: Link to genuine design case studies only, labeled by project type. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] What is the difference between UI and UX design?
UX design focuses on how a product works and feels: the flow, structure and ease of completing tasks. UI design focuses on how it looks and responds: layout, typography, color and interactive elements. Strong products need both.

##### [H3] Can you redesign an existing product?
Yes. We usually begin with a UX audit to find what works, what confuses users and where the biggest improvements are. Then we redesign in priorities, so that value arrives early.

##### [H3] What is a design system, and does my product need one?
A design system is a shared set of components, rules and patterns. If your product has many screens, multiple designers or developers, or plans to grow, a design system saves time and keeps the experience consistent.

##### [H3] Do you test designs with real users?
We recommend it and can plan lightweight usability testing around prototypes. The scope depends on your project, timeline and access to users.

#### [H2] Let's design something people enjoy using

Share your product idea or the usability problems you are facing. We will suggest where design can have the most impact.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 6 — CUSTOM SOFTWARE DEVELOPMENT

### SEO specification

- **URL slug:** `/services/custom-software-development`
- **Canonical:** `{SITE_URL}/services/custom-software-development`
- **Primary keyword:** custom software development services
- **Secondary keywords:** bespoke software development, business application development, enterprise software development, software integration, software modernization, scalable software solutions, business process software
- **Long-tail variations:** custom software vs off-the-shelf · modernize legacy software · custom business software for operations
- **Search intent:** Commercial and transactional, with an informational layer (build versus buy decisions).
- **SEO title:** Custom Software Development Services | BloomStack
- **Meta description:** Bespoke business software built around your operations: integration, modernization and scalable applications engineered by BloomStack.
- **Internal links out:** `/services/crm-erp-development`, `/services/ai-automation-solutions`, `/services/website-web-application-development`, `/technologies`, `/process`, `/industries`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "Diagram of connected business systems feeding a single custom application"
  - Modernization visual: "Legacy system components being migrated into a modern architecture"

### Page copy

#### [H1] Custom software development services

Software engineered for the way your organization actually works, for the moments when off-the-shelf tools stop fitting.

**[CTA — Primary]** Start Your Software Project → `/get-a-quote`

#### [H2] When standard software is no longer enough

Most organizations begin with off-the-shelf software, and for many needs that is the right choice. Over time, though, some teams find themselves bending their processes around the tool instead of the other way around: exporting data between systems, repeating the same entry in three places, or relying on workarounds that only one person understands.

Custom software development removes those constraints. BloomStack builds business software that reflects your workflows, connects with your existing systems and can be extended as your needs change.

#### [H2] Business challenges we address

- Generic tools that cannot support a specialized process
- Data stuck in separate systems that do not communicate
- Heavy reliance on spreadsheets for critical operations
- Legacy applications that are slow, fragile or expensive to maintain
- Growth that exposes the limits of current technology

#### [H2] Our solutions

##### [H3] Business application development
Purpose-built applications for operations, scheduling, approvals, field work, logistics and other core activities, designed around your users and processes.

##### [H3] Enterprise software development
Internal platforms for larger organizations, with attention to permissions, auditability, reliability and the integration demands of complex environments.

##### [H3] Software integration
Connecting your applications, databases and third-party services through well-designed APIs, so that information moves automatically and consistently.

##### [H3] Software modernization
Planned upgrades of aging systems, from targeted refactoring to staged migration to modern architecture, with an emphasis on continuity of operations.

#### [H2] Capabilities

- Requirements analysis and solution architecture
- Backend services, databases and APIs
- Role-based access and secure authentication
- Workflow engines for approvals and multi-step processes
- Reporting, dashboards and data export
- Third-party integrations: payments, messaging, accounting, logistics and more
- Automated testing and continuous delivery practices
- Documentation and knowledge transfer

#### [H2] How we approach custom software

Custom software succeeds when the problem is understood before code is written. We begin with workshops and process mapping, identifying what the software must do, what it can leave out and which parts matter most.

We then define an architecture that fits your scale and constraints, and we build in stages. Each stage delivers something usable, so you can see progress, give feedback and adjust priorities.

Quality assurance, security review and documentation run alongside development. At handover, your team receives the software and the knowledge needed to operate it.

#### [H2] Technologies

Custom software often combines a backend framework in Python or Node.js, a relational or document database, background job processing, a modern web interface and cloud infrastructure. We select the stack according to your performance, security and team needs, favoring well-supported technologies that are easy to hire for. `[TODO: confirm technologies, open item 7.]`

**[Link]** Explore our technologies → `/technologies`

#### [H2] Industries and use cases

- **Manufacturing and distribution:** Production tracking, inventory control and dispatch tools
- **Healthcare:** Internal scheduling, records workflows and reporting tools, designed with privacy requirements in mind
- **Finance:** Approval workflows, client onboarding and reconciliation support
- **Real estate:** Property management, tenant communication and lead tracking
- **Education:** Administration, timetabling and communication platforms
- **Enterprises:** Cross-department internal tools and integration layers

#### [H2] Benefits

- Software that fits your processes, not generic ones
- Less duplicate entry and fewer manual errors
- One connected view across previously separate systems
- A platform you control and can evolve at your own pace
- Lower long-term friction than continuing to patch workarounds

#### [H2] Why choose BloomStack for custom software

**We question the scope.** The best custom software is focused. We help you separate essential features from nice-to-haves so budget goes where it matters.

**We build for handover.** Clear code, documentation and tests mean you are not dependent on a single developer's memory.

**We are practical about build versus buy.** If an existing product solves your problem, we will say so. Custom development should be a deliberate decision.

#### [H2] Related projects

`[TODO: Link to genuine related projects only. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] How do I know whether I need custom software or an off-the-shelf product?
If a standard product covers most of your needs with small adjustments, it is usually the more economical choice. Custom software makes sense when your process is a source of competitive advantage, when workarounds are costing time and accuracy, or when you need to connect systems that no product connects well. We can help you assess both paths.

##### [H3] Can you modernize software without disrupting our operations?
Yes. Modernization is typically planned in phases, so critical functions keep running while components are improved or replaced. The right sequence depends on your system and the risks involved.

##### [H3] Can you integrate with the tools we already use?
In most cases, yes. We review the available APIs and data formats of your current tools and design integrations that are reliable and maintainable. Some older systems need extra work, and we will assess this early.

##### [H3] Who owns the software after it is built?
Ownership, licensing and handover terms are agreed in writing before the project begins. `[TODO: confirm standard ownership terms, open item 12.]`

#### [H2] Tell us how your business actually runs

Describe the process that slows you down or the system you wish existed. We will help you work out what to build and in what order.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 7 — CRM & ERP DEVELOPMENT

### SEO specification

- **URL slug:** `/services/crm-erp-development`
- **Canonical:** `{SITE_URL}/services/crm-erp-development`
- **Primary keyword:** CRM development services
- **Secondary keywords:** custom CRM software development, ERP development services, custom ERP software, business management software, workflow management systems, business process automation, customer relationship management
- **Long-tail variations:** custom CRM vs off-the-shelf CRM · build a custom ERP system for my business · CRM and ERP integration
- **Search intent:** Commercial investigation and transactional. Visitors are evaluating whether to build a custom system and who should build it.
- **SEO title:** CRM & ERP Development Services | BloomStack
- **Meta description:** Custom CRM and ERP development that centralizes your data, structures workflows and improves operational efficiency. Talk to BloomStack.
- **Internal links out:** `/services/custom-software-development`, `/services/ai-automation-solutions`, `/services/ui-ux-design`, `/industries`, `/process`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "CRM dashboard showing customer pipeline stages and activity timeline"
  - ERP visual: "ERP modules for inventory, finance and operations connected through one data layer"

### Page copy

#### [H1] CRM and ERP development services

Customer and business management systems that centralize your data, structure your workflows and give every team a single source of truth.

**[CTA — Primary]** Start Your CRM or ERP Project → `/get-a-quote`

#### [H2] One system of record for the whole business

As organizations grow, information tends to spread. Customer conversations sit in inboxes, orders live in spreadsheets, approvals travel by message, and reports are assembled by hand. Each tool made sense on its own, but together they make it hard to know what is happening.

BloomStack develops custom CRM (customer relationship management) and ERP (enterprise resource planning) systems that bring this information together. The result is a platform where your teams work from the same data and follow clear, repeatable workflows.

#### [H2] Challenges we help solve

- Customer histories, leads and follow-ups scattered across tools and people
- Slow, manual approvals and hand-offs between departments
- Inventory, billing and operations data that never quite match
- Reports that take days to compile and are out of date on arrival
- Off-the-shelf systems that require expensive customization or awkward workarounds

#### [H2] Our solutions

##### [H3] Custom CRM development
A CRM shaped around your sales and customer process: lead capture, pipeline stages, contact and account management, task reminders, communication history and reporting. We design the fields, stages and rules to reflect how your team genuinely sells and supports customers.

##### [H3] Custom ERP development
Modules that manage the core of your operations, which may include inventory, purchasing, order processing, invoicing, production, human resources or project tracking. We build only the modules you need and design them to work together.

##### [H3] Workflow management systems
Digital workflows for approvals, requests and multi-step processes, with clear ownership, status visibility and audit trails.

##### [H3] Integration and data migration
Connecting your CRM or ERP to accounting software, e-commerce platforms, email and messaging tools, and carefully migrating existing records into the new system.

#### [H2] Features and capabilities

- Contact, account and lead management
- Sales pipeline views and activity tracking
- Customer support and service request management
- Inventory, order and invoice management
- Configurable roles, permissions and approval rules
- Automated notifications, reminders and task assignment
- Dashboards and reports tailored to each team
- Import and export tools for existing data
- Integration with email, accounting, payments and other business tools
- Optional AI features, such as lead summaries or intelligent search `[TODO: confirm scope with delivery team.]`

#### [H2] Our development approach

We start by mapping your current processes, including the informal ones, because the real workflow is rarely the documented one. We then decide which processes to preserve, which to simplify and which to automate.

Delivery is phased. A common pattern is to launch the most valuable module first, gather feedback from real users, then expand. This reduces risk and helps teams adopt the system gradually.

Data migration, user training materials and permission design are planned from the beginning, because adoption determines whether a system succeeds.

#### [H2] Technologies

CRM and ERP platforms are typically built as secure web applications with a relational database, an API layer for integrations, role-based access control and reporting tools. We choose the architecture according to your data volume, integration needs and security requirements. `[TODO: confirm technologies, open item 7.]`

**[Link]** Explore our technologies → `/technologies`

#### [H2] Industries and use cases

- **Manufacturing:** Inventory, production planning and supplier management
- **Real estate:** Lead tracking, property pipelines and client communication
- **Education:** Enquiry and admission management, fees and communication
- **E-commerce and distribution:** Order management, stock levels and fulfillment workflows
- **Professional services:** Client relationships, projects, time and billing
- **Enterprises:** Department-specific systems with shared data

#### [H2] Benefits

- A single, current view of customers, orders and operations
- Less manual handling, with fewer errors and delays
- Clearer accountability through defined workflows
- Better reporting for planning and decision-making
- A system that follows your process, not one you must adapt to

#### [H2] Why choose BloomStack for CRM and ERP

**Process first, software second.** We begin with how your people work, since a system that ignores real habits is rarely adopted.

**Interface design matters.** Business software often fails on usability. Our UI/UX team designs these systems so that daily tasks are fast and clear.

**Phased and practical.** We plan delivery so your business gains value early and avoids a long wait for a single large release.

#### [H2] Related projects

`[TODO: Link to genuine related projects only. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] Why build a custom CRM instead of using an off-the-shelf product?
Standard CRMs work well for many businesses. A custom CRM is worth considering when your sales or service process is distinctive, when you need deep integration with internal systems, or when licensing and customization costs of a standard product have grown significantly.

##### [H3] Do ERP systems need to include every business function?
No. A well-planned ERP starts with the functions that cause the most friction, such as inventory or invoicing, and adds modules over time. Starting focused is usually faster and easier for teams to adopt.

##### [H3] Can you connect the system to our accounting or e-commerce tools?
Typically, yes. We review the integration options of your existing tools and design a connection that keeps data consistent in both directions where appropriate.

##### [H3] How do you handle existing data?
We assess the quality and structure of your current records, clean and map them where needed, and migrate them in a controlled way, with checks to confirm accuracy before the old system is retired.

#### [H2] Give your teams one place to work from

Tell us which processes or data are causing the most friction. We will help you decide whether a CRM, ERP or focused workflow system is the right first step.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 8 — AI & AUTOMATION SOLUTIONS

### SEO specification

- **URL slug:** `/services/ai-automation-solutions`
- **Canonical:** `{SITE_URL}/services/ai-automation-solutions`
- **Primary keyword:** AI development services
- **Secondary keywords:** AI automation services, intelligent workflow automation, AI chatbot development, AI integration, custom AI solutions, business process automation, AI-powered applications
- **Long-tail variations:** AI chatbot for business customer support · automate repetitive business processes · how to add AI to an existing application
- **Search intent:** Informational and commercial. Many visitors are still learning what AI can realistically do for their business.
- **SEO title:** AI Development & Automation Services | BloomStack
- **Meta description:** Practical AI and automation: chatbots, intelligent workflows and AI integration, applied where they genuinely help. Explore BloomStack's approach.
- **Internal links out:** `/services/custom-software-development`, `/services/crm-erp-development`, `/services/digital-product-development`, `/process`, `/technologies`, `/faq`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "Automated workflow diagram with a person reviewing AI-generated output"
  - Chatbot visual: "Customer support chatbot interface answering a product question"

### Page copy

#### [H1] AI development and automation services

Practical AI and workflow automation, applied where they genuinely save time, and designed with human oversight where it matters.

**[CTA — Primary]** Start Your AI Project → `/get-a-quote`

#### [H2] AI that starts with a real problem

Artificial intelligence is capable of remarkable things, and it is also surrounded by exaggeration. At BloomStack, we approach AI the way we approach any technology: by asking what job needs doing and whether this is the right tool for it.

Often the answer is a focused automation that removes a repetitive task. Sometimes it is a chatbot that handles common questions, or a system that reads documents and extracts what matters. Occasionally the answer is that a simpler, non-AI solution is better. We will tell you which.

#### [H2] Where AI and automation can help

- Skilled people spending hours on repetitive, rules-based tasks
- Customers waiting for answers to questions that are already documented
- Information locked in PDFs, emails and forms that someone must read and re-type
- Processes that stall because a hand-off was missed
- Teams that need quicker access to company knowledge

#### [H2] Our solutions

##### [H3] AI chatbot and assistant development
Conversational assistants for customer support, lead qualification or internal help desks. They are trained on your approved content, designed to hand off to a person when needed and built with guardrails against off-topic or unreliable answers.

##### [H3] Intelligent workflow automation
Automation that moves work through your processes: routing requests, triggering notifications, updating records and flagging exceptions for human review.

##### [H3] Document and data processing
Extracting, classifying and summarizing information from invoices, forms, contracts and correspondence, then passing it into your systems for review.

##### [H3] AI integration into existing products
Adding capabilities such as intelligent search, summarization or recommendations to a website, application, CRM or ERP system you already have.

##### [H3] Custom AI solutions
Solutions designed around a specific, well-defined use case, when ready-made tools do not fit.

#### [H2] Capabilities

- Use-case discovery and feasibility assessment
- Integration with language model and machine learning services
- Retrieval from your own documents and knowledge bases
- Workflow orchestration and system integration
- Human-in-the-loop review and approval steps
- Evaluation against realistic test cases
- Usage monitoring and ongoing refinement
- Privacy-conscious design and data handling

#### [H2] Our approach: small, measurable and responsible

We start with a single, well-defined use case rather than a broad ambition. We define what a good result looks like, gather representative examples and test against them before anything reaches your customers or staff.

Where AI outputs influence decisions or customer communication, we design review steps so that people stay in control. We also discuss data privacy early, including what information is sent to which service and how it is protected.

After launch, we review how the system performs in real use and refine it. AI systems need monitoring, because inputs and expectations change.

#### [H2] An honest view of limits

AI is not suited to every problem. Language models can produce confident but incorrect answers, and results vary with the quality of source information. We do not promise perfect accuracy or specific savings. We define success criteria with you, test against them and be transparent about what the system can and cannot reliably do.

#### [H2] Technologies

AI and automation projects typically combine a backend written in Python or Node.js, integrations with language model APIs, vector search for document retrieval where appropriate, workflow tooling and your existing business systems. We choose between hosted models and other options based on your accuracy, cost and privacy needs. `[TODO: confirm technologies, open item 7.]`

**[Link]** Explore our technologies → `/technologies`

#### [H2] Use cases by industry

- **E-commerce:** Product question assistants, order status automation, review summarization
- **Education:** Enquiry assistants, content tagging, administrative workflow automation
- **Finance:** Document extraction, internal knowledge search, case routing with human review
- **Real estate:** Enquiry qualification, listing description drafting, document handling
- **Healthcare administration:** Appointment and enquiry handling, with strict privacy review
- **Enterprises:** Internal knowledge assistants, report generation, ticket triage

#### [H2] Benefits

- Less time spent on repetitive tasks
- Faster responses to customers and colleagues
- More consistent execution of routine processes
- Easier access to knowledge that already exists in your organization
- A clear starting point for broader automation, built on proven results

#### [H2] Why choose BloomStack for AI and automation

**Grounded in software engineering.** AI features are only as good as the systems around them. We build the integrations, interfaces and safeguards with the same rigor as any production software.

**Realistic expectations.** We would rather scope a modest automation that works than promise a transformation that does not.

**People stay in control.** We design review and override steps into the workflow wherever accuracy matters.

#### [H2] Related projects

`[TODO: Link to genuine related projects or clearly labeled demonstrations only. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] What can AI realistically do for my business?
AI works best on well-defined tasks: answering common questions from approved content, extracting data from documents, classifying requests, summarizing text and speeding up routine communication. A feasibility conversation will show where it could help you and where it would not.

##### [H3] Is my business data safe when AI is involved?
Data handling is a design decision, and we address it at the start. We review what information would be processed, which services would see it, and what protections and agreements are appropriate. Some projects call for restricting or anonymizing sensitive data.

##### [H3] Do we need a large amount of data to start?
Not always. Many useful applications, such as assistants that answer from your documents, work with the content you already have. Some custom machine learning work does need more data, and we will tell you if that applies.

##### [H3] How will we know whether the automation is working?
We agree on measures before building, such as the share of enquiries resolved without escalation or the time taken to process a document. We test against realistic examples and review performance after launch.

#### [H2] Find the right place to start with AI

Describe a task that consumes too much time or a process that could be faster. We will help you assess whether AI or automation is the right answer and what a sensible first project would be.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 9 — DIGITAL PRODUCT DEVELOPMENT

### SEO specification

- **URL slug:** `/services/digital-product-development`
- **Canonical:** `{SITE_URL}/services/digital-product-development`
- **Primary keyword:** digital product development services
- **Secondary keywords:** MVP development, SaaS product development, product strategy, product engineering, web-based digital products, scalable digital platforms, digital transformation solutions
- **Long-tail variations:** build an MVP for a startup · SaaS product development company · from idea to launched product
- **Search intent:** Commercial and transactional. Founders and business leaders want a team that can take an idea to a launched product.
- **SEO title:** Digital Product Development Services | BloomStack
- **Meta description:** From concept to launch: product strategy, MVP and SaaS development, design and engineering for digital products built to grow. Start with BloomStack.
- **Internal links out:** `/services/ui-ux-design`, `/services/website-web-application-development`, `/services/ai-automation-solutions`, `/process`, `/industries`, `/get-a-quote`
- **Image alt text suggestions:**
  - Hero: "Product roadmap moving from concept sketch to launched application"
  - SaaS visual: "SaaS platform with user accounts, subscription management and analytics screens"

### Page copy

#### [H1] Digital product development services

Strategy, design and engineering for MVPs, SaaS platforms and web-based products, from the first concept through launch and beyond.

**[CTA — Primary]** Start Your Product → `/get-a-quote`

#### [H2] Turning an idea into a product people can use

Every product begins as an idea, and most ideas contain assumptions that have not yet been tested. The distance between concept and launched product is where most of the risk sits: building the wrong thing, building too much, or building something that cannot grow.

BloomStack works with founders, product teams and established businesses to close that distance. We help you define what to build first, design it properly, engineer it to scale and bring it to market, then improve it based on how people actually use it.

#### [H2] Challenges we help with

- An idea that needs shaping into a clear, buildable scope
- Uncertainty about which features matter most for a first release
- A limited budget that must stretch to a working, credible product
- The risk of an early technical decision that becomes expensive later
- A product that launched but cannot keep up with users or new requirements

#### [H2] Our solutions

##### [H3] Product discovery and strategy
Workshops to clarify the problem, the audience, the value proposition and the competitive landscape. The outcome is a prioritized roadmap and a defined scope for a first release.

##### [H3] MVP development
A minimum viable product contains the smallest set of features that lets you test your idea with real users. We help you choose that set carefully, then design and build it to a standard that can be built upon.

##### [H3] SaaS product development
Subscription-based platforms with user accounts, role management, billing integration, administration tools and analytics, engineered with multi-user growth in mind.

##### [H3] Digital platforms and transformation
Web-based products and platforms that move existing services or processes online, from customer portals to marketplace-style platforms.

##### [H3] Launch and iteration support
Release planning, production monitoring and structured improvement cycles after launch.

#### [H2] Capabilities

- Product strategy, roadmapping and prioritization
- UX research, design and prototyping
- Frontend, backend and API engineering
- Authentication, user management and permissions
- Subscription billing and payment integration
- Admin panels and internal tooling
- Analytics and feedback instrumentation
- Cloud infrastructure, deployment and monitoring
- Security and performance planning

#### [H2] How we take a product from plan to launch

We begin with discovery, where we test the idea against questions about users, value and feasibility. This often changes the plan for the better.

Design follows, with prototypes that you can put in front of potential users before engineering begins. Development then proceeds in focused stages, each delivering working functionality for review.

Testing, security checks and launch preparation come next. After release, we help you interpret real usage and decide what to build next. Products improve through contact with users, and we plan for that cycle from the start.

**[Link]** See our full process → `/process`

#### [H2] Technologies

Digital products usually combine a modern web frontend, a scalable backend and API, a database matched to the data model, cloud infrastructure, and services for payments, email and analytics. We recommend technology that lets you launch quickly now without closing doors later. `[TODO: confirm technologies, open item 7.]`

**[Link]** Explore our technologies → `/technologies`

#### [H2] Industries and use cases

- **Startups:** Validating an idea with a lean, well-built MVP
- **Education:** Learning and course delivery platforms
- **Healthcare:** Patient engagement and service tools, built with privacy requirements in mind
- **Finance:** Client-facing portals and tools
- **Real estate:** Listing, booking and marketplace-style platforms
- **Enterprises:** New digital offerings and internal innovation projects

#### [H2] Benefits

- A defined scope that protects your budget and timeline
- Earlier learning from real users, before large investment
- A product foundation designed to scale
- One team accountable from strategy through launch
- A clear roadmap for what comes after version one

#### [H2] Why choose BloomStack for product development

**Strategy, design and engineering together.** One team means fewer gaps between what is imagined, designed and built.

**We help you build less, better.** A smaller, sharper first release is often the smartest start, and we will help you scope it.

**Built for what comes next.** We make architecture decisions with the second and third release in mind.

#### [H2] Related projects

`[TODO: Link to genuine related projects or clearly labeled internal products. See open item 6.]`

#### [H2] Frequently asked questions

##### [H3] What is an MVP, and how do you decide what goes into it?
An MVP is the smallest working version of a product that lets you learn from real users. We decide its scope by identifying the core problem, the users who feel it most and the features essential to solving it, and by deferring everything else.

##### [H3] Can you help if I only have an idea and no detailed plan?
Yes. Discovery exists for exactly this situation. We help you define users, scope and priorities, so that development starts from a plan and not guesswork.

##### [H3] What should I consider when building a SaaS product?
Early decisions about account structure, permissions, billing, data security and scalability are costly to change later. We discuss these at the start, so the architecture supports your intended business model.

##### [H3] What happens after the product launches?
Launch is the start of learning. We can continue with monitoring, maintenance and iterative improvement based on usage and feedback. `[TODO: confirm post-launch support terms, open item 12.]`

#### [H2] Have a product idea worth building?

Share the idea, the audience and where you are today. We will help you shape a realistic path to launch.

**[CTA — Primary]** Get a Project Estimate → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 10 — OUR WORK / PORTFOLIO

### SEO specification

- **URL slug:** `/our-work` (individual case studies: `/our-work/[project-slug]`)
- **Canonical:** `{SITE_URL}/our-work`
- **Primary keyword:** software development portfolio
- **Secondary keywords:** web development case studies, custom software case studies, web application projects, UI/UX design portfolio
- **Long-tail variations:** examples of custom software projects · web application case studies
- **Search intent:** Commercial investigation. Visitors want evidence of what BloomStack can build.
- **SEO title:** Our Work: Software Development Portfolio | BloomStack
- **Meta description:** See the websites, applications and digital products BloomStack designs and builds, with the challenge, solution and technology behind each.
- **Internal links out:** six service pages, `/industries`, `/technologies`, `/get-a-quote`, `/contact`
- **Image alt text suggestions:** Describe each project screenshot specifically, for example "Dashboard screen of `[TODO: project name]` showing `[TODO: what the screen shows]`".

### Page copy

#### [H1] Our work: software, design and digital products

This is where BloomStack's projects are shown, with the challenge each one addressed, the solution we built and the technology behind it. We keep this page honest: every project is clearly labeled, and results are shown only where they can be verified.

#### [H2] How we label our work

Not every project on this page is the same kind of project, and visitors should always know which is which.

- **Client Project:** Work delivered for a client, shown with their permission.
- **Internal Product:** A product BloomStack designed and built for itself.
- **Demonstration Project:** A concept or sample built to show our capabilities. It is not client work and does not represent real business results.

#### [H2] Explore by service

- Website & Web Application Development
- UI/UX Design
- Custom Software Development
- CRM & ERP Development
- AI & Automation Solutions
- Digital Product Development

*(Implementation note: render as filter tabs only if the existing design includes a filtering component. Otherwise, list as plain text links.)*

#### [H2] Featured projects

`[TODO: Add only genuine projects. Do not publish placeholder or invented projects. If there are no projects ready, publish the page with the sections above and below and a short "case studies are being prepared" notice only if that is true.]`

**Project card template**
- **Project name:** `[TODO]`
- **Type:** `[TODO: Client Project / Internal Product / Demonstration Project]`
- **Summary (25 words maximum):** `[TODO]`
- **Services:** `[TODO]`
- **Technologies:** `[TODO]`
- **Link:** Read the case study → `/our-work/[project-slug]`

#### [H2] Case study page template

Every case study page follows the same structure, for example `/our-work/[project-slug]`.

##### [H3] Overview
`[TODO: Who the project was for (or that it is an internal or demonstration project), what the product does, and BloomStack's role.]`

##### [H3] The challenge
`[TODO: The specific business or user problem, in the client's context. No exaggeration.]`

##### [H3] The solution
`[TODO: What was designed and built, with the main decisions explained in plain language.]`

##### [H3] Technology
`[TODO: Frameworks, languages, infrastructure and integrations genuinely used.]`

##### [H3] Outcomes
`[TODO: Verified outcomes only, with the source of any figure. If outcomes are not verified or cannot be shared, omit this section instead of estimating.]`

##### [H3] Related services
Links to the relevant service pages.

#### [H2] Have a project in mind?

We would be glad to discuss what you want to build and how we could approach it.

**[CTA — Primary]** Discuss Your Project → `/contact`
**[CTA — Secondary]** Get a Project Estimate → `/get-a-quote`

---

# PAGE 11 — INDUSTRIES

### SEO specification

- **URL slug:** `/industries`
- **Canonical:** `{SITE_URL}/industries`
- **Primary keyword:** industry software solutions
- **Secondary keywords:** healthcare software development, education software development, fintech software development, e-commerce development, real estate software development, manufacturing software solutions, startup MVP development, enterprise software development
- **Long-tail variations:** software development for startups · enterprise software modernization · custom software for manufacturers
- **Search intent:** Commercial investigation. Visitors want to confirm that BloomStack understands the demands of their sector.
- **SEO title:** Industries We Build Software For | BloomStack
- **Meta description:** BloomStack builds software for healthcare, education, finance, e-commerce, real estate, manufacturing, startups and enterprises. Explore solutions by sector.
- **Internal links out:** six service pages, `/our-work`, `/get-a-quote`
- **Image alt text suggestions:**
  - Overview: "Icons representing eight industries arranged around a central software platform"

### Page copy

#### [H1] Industries we build software for

Every industry has its own workflows, regulations and expectations. This page describes the kinds of solutions BloomStack can design and build for each, and how we approach the specific demands of each sector.

`[TODO: Add experience statements for any industry only after confirming genuine delivery experience, open item 13. The descriptions below describe what BloomStack can build, not past client work.]`

#### [H2] Healthcare

Healthcare organizations need software that supports staff and patients without adding friction, and that treats sensitive information with care.

**What we can build:** Appointment request portals, internal scheduling and workflow tools, patient information websites, administrative dashboards and communication tools.

**What we consider:** Privacy, access control and data handling come first. Regulatory requirements vary by country and by use case, and we assess them with you during discovery. We do not claim compliance certifications. `[TODO: add only if BloomStack holds relevant certifications.]`

**Relevant services:** Web development · Custom software · UI/UX design

#### [H2] Education

Schools, colleges and training providers juggle admissions, scheduling, communication and learning, often across disconnected tools.

**What we can build:** Learning and course delivery platforms, admission and enquiry management, student and parent portals, timetabling and administration systems.

**What we consider:** Ease of use for varied audiences, accessibility and reliable performance during peak periods such as admissions or exams.

**Relevant services:** Web development · CRM & ERP · Digital product development

#### [H2] Finance

Finance teams value accuracy, traceability and security above novelty.

**What we can build:** Client portals, approval workflows, internal dashboards, reconciliation support tools and document-processing automation.

**What we consider:** Secure authentication, audit trails, clear permissions and carefully tested calculations. Regulatory requirements differ by jurisdiction and are reviewed with you at the start.

**Relevant services:** Custom software · AI & automation · UI/UX design

#### [H2] E-commerce

Online retail rewards speed, clarity and trust at every step from product discovery to delivery.

**What we can build:** Custom storefronts, product catalog and inventory tools, checkout and payment integration, order management workflows and customer account areas.

**What we consider:** Page speed, mobile checkout, search visibility and the back-office tools that keep daily operations manageable.

**Relevant services:** Web development · UI/UX design · CRM & ERP

#### [H2] Real Estate

Property businesses depend on timely responses and well-organized information about listings, leads and clients.

**What we can build:** Property listing platforms with search and filters, lead and enquiry management, client portals, document handling and property management tools.

**What we consider:** Fast, image-rich pages, simple enquiry flows and organized follow-up so that leads do not go cold.

**Relevant services:** Web development · CRM & ERP · AI & automation

#### [H2] Manufacturing

Manufacturers need software that connects the shop floor, warehouse and office with accurate, current data.

**What we can build:** Inventory and production tracking, supplier and order management, dealer portals, maintenance scheduling and ERP-style operations systems.

**What we consider:** Fit with existing processes and equipment, simple interfaces for operational staff and dependable integration with accounting and logistics tools.

**Relevant services:** Custom software · CRM & ERP · AI & automation

#### [H2] Startups

Early-stage companies need to learn quickly while building something strong enough to grow.

**What we can build:** Focused MVPs, SaaS platforms, investor-ready prototypes, landing pages and early-stage analytics.

**What we consider:** Disciplined scope, speed to first feedback and architecture that will not need replacing as soon as the product finds traction.

**Relevant services:** Digital product development · UI/UX design · Web development

#### [H2] Enterprises

Large organizations face complexity of scale: many teams, many systems and many dependencies.

**What we can build:** Internal platforms, integration layers between systems, workflow and approval tools, modernization of legacy applications and AI-assisted internal tools.

**What we consider:** Security, permissions, documentation, phased rollout and working effectively alongside internal IT teams.

**Relevant services:** Custom software · CRM & ERP · AI & automation

#### [H2] Don't see your industry?

Many of our approaches apply across sectors. If your business has distinctive requirements, tell us about them, and we will discuss what is possible.

**[CTA — Primary]** Discuss Your Project → `/contact`
**[CTA — Secondary]** Explore Our Capabilities → `/services`

---

# PAGE 12 — TECHNOLOGIES

### SEO specification

- **URL slug:** `/technologies`
- **Canonical:** `{SITE_URL}/technologies`
- **Primary keyword:** software development technology stack
- **Secondary keywords:** web development technologies, frontend and backend frameworks, cloud and DevOps tools, database technologies, AI development tools
- **Long-tail variations:** how to choose a technology stack for a web application · React and Node.js development
- **Search intent:** Informational and commercial. Technical decision makers want to know whether BloomStack's tools fit their environment.
- **SEO title:** Technologies & Development Stack | BloomStack
- **Meta description:** The frameworks, languages, databases and platforms BloomStack uses to build web applications, software and AI solutions, and how we choose them.
- **Internal links out:** six service pages, `/process`, `/get-a-quote`
- **Image alt text suggestions:**
  - Overview: "Layered technology stack from user interface to infrastructure"

### Page copy

#### [H1] Technologies and the thinking behind our stack

Technology choices affect how fast a product can be built, how well it performs, how much it costs to run and how easy it is to change. We choose each tool for a reason, and we are happy to explain it.

`[TODO: Confirm every technology below against BloomStack's real delivery stack, open item 7. Remove anything not genuinely used. Add anything missing.]`

#### [H2] How we choose technology

We begin with your requirements: expected users, data, integrations, security needs, budget and the skills of the team who will maintain the product. We favor proven, well-supported tools for core systems and introduce newer technology only where it offers a clear benefit. We also consider hiring and long-term maintenance, because a clever choice that no one can support is not a good choice.

#### [H2] Frontend and interface development

Modern interfaces are built from reusable components that load quickly, adapt to any screen and respond smoothly to user actions.

**Typical tools:** React, Next.js, TypeScript, HTML and CSS, Tailwind CSS
**Used for:** Websites, web applications, dashboards, customer portals

#### [H2] Backend and APIs

The backend holds your business logic, handles security and connects to other systems.

**Typical tools:** Node.js, Python (FastAPI, Django), REST and GraphQL APIs
**Used for:** Business applications, integrations, SaaS platforms, automation services

#### [H2] Databases and data storage

The right database depends on the shape of your data and how it will be queried.

**Typical tools:** PostgreSQL, MySQL, MongoDB, Redis for caching
**Used for:** Transactional systems, content-driven platforms, reporting, high-speed lookups

#### [H2] Cloud, deployment and DevOps

Reliable software depends on reliable delivery and hosting.

**Typical tools:** Major cloud providers, containerization with Docker, CI/CD pipelines, monitoring and logging tools
**Used for:** Hosting, automated deployment, performance monitoring

#### [H2] AI and automation

AI components are integrated carefully, with evaluation and human review where needed.

**Typical tools:** Language model APIs, retrieval and vector search, workflow automation tools, Python data tooling
**Used for:** Chatbots, document processing, intelligent workflows, AI features inside products

#### [H2] Design and collaboration

Design and engineering share tools, so that handoff is smooth.

**Typical tools:** Figma, prototyping tools, component documentation
**Used for:** UX research outputs, prototypes, design systems

#### [H2] Quality and security

Testing and security practices run alongside development.

**Typical practices:** Automated and manual testing, code review, dependency checks, access control and secure configuration reviews
**Used for:** Reliable releases and reduced risk

#### [H2] Working with your existing technology

You do not have to start from scratch. We can build alongside your current systems, extend them or plan a gradual migration, and we will tell you where an existing choice is working well and where it is holding you back.

**[CTA — Primary]** Discuss Your Project → `/contact`
**[CTA — Secondary]** See Our Process → `/process`

---

# PAGE 13 — OUR PROCESS

### SEO specification

- **URL slug:** `/process`
- **Canonical:** `{SITE_URL}/process`
- **Primary keyword:** software development process
- **Secondary keywords:** software development lifecycle, web development process, product design and development process, quality assurance in software development, software maintenance and support
- **Long-tail variations:** how does custom software development work · stages of a software project · what to expect when hiring a software development company
- **Search intent:** Informational with a commercial layer. Visitors want to understand how a project runs before committing.
- **SEO title:** Our Software Development Process | BloomStack
- **Meta description:** From discovery to long-term support, see how BloomStack plans, designs, builds, tests and launches software, and what we need from you at each stage.
- **Internal links out:** six service pages, `/get-a-quote`, `/faq`
- **Image alt text suggestions:**
  - Timeline: "Six-stage software development process: discovery, design, development, testing, launch and support"

### Page copy

#### [H1] Our software development process

A clear process keeps projects predictable. Here is how BloomStack moves from first conversation to long-term support, what you receive at each stage and what we need from you.

`[TODO: Confirm that the stages and deliverables reflect BloomStack's real practice, open item 14.]`

#### [H2] 1. Discovery and planning

**Purpose.** Understand your business, users and goals so that we build the right thing.

**What happens.** We hold workshops and conversations about your objectives, audience, existing systems and constraints. We review any current software or content, identify risks and agree on priorities.

**What you receive.** A defined scope, a prioritized feature list, a proposed approach and a plan with milestones.

**What we need from you.** Access to the people who understand the business problem, any existing documents or systems and clarity on your goals and limits.

#### [H2] 2. Strategy and UI/UX design

**Purpose.** Decide how the product will work and look before engineering begins.

**What happens.** We map user journeys, structure content and functionality, create wireframes and build clickable prototypes. We then develop the visual design and component library.

**What you receive.** Wireframes, prototypes, a visual design and, where appropriate, a design system.

**What we need from you.** Timely feedback on designs and input from real users where possible.

#### [H2] 3. Development

**Purpose.** Turn the approved design and plan into working software.

**What happens.** Our engineers build the frontend, backend, database and integrations in focused stages. Each stage produces something you can review. We keep code organized, documented and ready for testing.

**What you receive.** Working builds for review, regular progress updates and a record of decisions made. `[TODO: confirm update cadence.]`

**What we need from you.** Quick answers to questions, access to systems for integration and decisions on priorities when trade-offs arise.

#### [H2] 4. Testing and quality assurance

**Purpose.** Confirm that the product works, performs and is secure before real users depend on it.

**What happens.** We test functionality, usability, responsiveness across devices and browsers, performance and security. Issues are logged, fixed and retested.

**What you receive.** A tested release candidate and a summary of what was verified.

**What we need from you.** Review of the product against your acceptance criteria, ideally with a few representative users.

#### [H2] 5. Deployment and launch

**Purpose.** Release the product smoothly and make sure everything works in the live environment.

**What happens.** We prepare the production environment, migrate data where required, deploy the release and check key functions after go-live. We also confirm monitoring and backups.

**What you receive.** A live product, access to relevant documentation and a handover briefing.

**What we need from you.** Final approval, content and account details for production services, and a launch communication plan if customers will be affected.

#### [H2] 6. Support and maintenance

**Purpose.** Keep your software secure, stable and ready to evolve.

**What happens.** We monitor performance, apply security updates, fix issues and plan improvements based on real usage and feedback.

**What you receive.** Ongoing care and a roadmap for enhancements. `[TODO: confirm support and maintenance offering and terms, open item 12.]`

**What we need from you.** Feedback from users and a clear channel for requests.

#### [H2] Frequently asked questions

##### [H3] How long does a project take?
Timelines depend on scope, complexity and how quickly decisions and feedback are provided. After discovery, we give you a phased timeline with milestones. We avoid offering fixed durations before we understand the project.

##### [H3] Will I be involved during development?
Yes. You will review progress at agreed points, give feedback and make priority decisions. Your involvement is one of the strongest predictors of a successful project.

##### [H3] What if requirements change during the project?
Change is normal. We discuss the effect of any change on scope, schedule and cost, and agree how to handle it before work proceeds.

#### [H2] Ready to begin with discovery?

**[CTA — Primary]** Start Your Project → `/get-a-quote`
**[CTA — Secondary]** Talk to Our Team → `/contact`

---

# PAGE 14 — INSIGHTS / BLOG

### SEO specification

- **URL slug:** `/insights` (articles: `/insights/[article-slug]`; categories: `/insights/category/[category-slug]`)
- **Canonical:** `{SITE_URL}/insights`
- **Primary keyword:** software development insights
- **Secondary keywords:** web development blog, UI/UX design articles, AI for business articles, CRM and ERP guides, digital product development advice
- **Long-tail variations:** guides for choosing a software development company · custom software decision guides
- **Search intent:** Informational. This page is a hub that helps visitors find articles, and it passes authority to service pages.
- **SEO title:** Insights on Software, Design & AI | BloomStack
- **Meta description:** Practical articles on web development, software engineering, UI/UX design, AI, automation, CRM and ERP, and building digital products.
- **Internal links out:** relevant service pages (see article plan), `/get-a-quote`, `/contact`
- **Image alt text suggestions:**
  - Hub header: "Collection of article cards on software development topics"

### Page copy

#### [H1] Insights on software, design and digital products

Practical writing from the BloomStack team on building better software: the decisions, trade-offs and ideas that matter when you plan, design and launch digital products.

#### [H2] Browse by topic

- **Web Development:** Building fast, secure and maintainable websites and web applications
- **Software Engineering:** Architecture, quality and the practice of building software that lasts
- **UI/UX Design:** Usability, research, design systems and accessible interfaces
- **Artificial Intelligence:** What AI can and cannot do for real businesses
- **Business Automation:** Finding and automating the processes worth automating
- **CRM & ERP:** Choosing, building and adopting business management systems
- **Digital Product Development:** From idea to MVP to launch and growth

#### [H2] Latest articles

`[TODO: Article listing is populated from published articles. If none are published at launch, hide this section or display only the planned topics, and do not show filler or placeholder articles.]`

#### [H2] How we write

Each article is written to answer a real question a business owner, product manager or technical lead might ask. We explain the trade-offs honestly, avoid hype and link to further reading where it helps.

#### [H2] Planning a project?

If an article raised questions about your own project, we are happy to talk it through.

**[CTA — Primary]** Talk to Our Team → `/contact`

### Initial article plan (recommended)

Publish a small number of strong articles first. Quality and usefulness matter more than volume. The first six are recommended as the starting set.

| Priority | Working title | Category | Primary keyword | Search intent | Link to |
|---|---|---|---|---|---|
| 1 | Custom software vs off-the-shelf: how to decide | Software Engineering | custom software vs off-the-shelf software | Informational, commercial | `/services/custom-software-development` |
| 2 | Website or web application: which does your business need? | Web Development | website vs web application | Informational | `/services/website-web-application-development` |
| 3 | What is an MVP, and how do you scope one? | Digital Product Development | what is an MVP in software development | Informational | `/services/digital-product-development` |
| 4 | CRM vs ERP: what is the difference and when do you need each? | CRM & ERP | CRM vs ERP | Informational | `/services/crm-erp-development` |
| 5 | Where to start with business process automation | Business Automation | business process automation | Informational, commercial | `/services/ai-automation-solutions` |
| 6 | How to plan a website redesign without losing search visibility | Web Development | website redesign SEO | Informational | `/services/website-web-application-development` |
| 7 | What a design system is and when your product needs one | UI/UX Design | what is a design system | Informational | `/services/ui-ux-design` |
| 8 | AI chatbots for business: what they can and cannot do | Artificial Intelligence | AI chatbot for business | Informational, commercial | `/services/ai-automation-solutions` |
| 9 | How to write a project brief for a software development company | Software Engineering | software project brief | Informational, transactional | `/get-a-quote` |
| 10 | Signs it is time to modernize your legacy software | Software Engineering | legacy software modernization | Informational, commercial | `/services/custom-software-development` |
| 11 | How to run a simple UX audit on your own product | UI/UX Design | UX audit | Informational | `/services/ui-ux-design` |
| 12 | SaaS product development: architecture decisions to make early | Digital Product Development | SaaS product development | Informational, commercial | `/services/digital-product-development` |

**Editorial rules:** Every article states a clear question, answers it directly, avoids invented statistics, links to one or two relevant service pages naturally, and ends with a relevant, low-pressure call to action.

---

# PAGE 15 — CAREERS

### SEO specification

- **URL slug:** `/careers`
- **Canonical:** `{SITE_URL}/careers`
- **Primary keyword:** careers at BloomStack
- **Secondary keywords:** software developer jobs, UI/UX designer jobs, join a software development company, technology careers
- **Long-tail variations:** work at a software development company · apply for a software engineering role
- **Search intent:** Navigational and transactional (job seekers).
- **SEO title:** Careers at BloomStack | Join Our Team
- **Meta description:** Join BloomStack to build software with care. Learn how we work, what we value and how to apply for open roles in engineering, design and more.
- **Internal links out:** `/about`, `/contact`
- **Image alt text suggestions:**
  - Team image: "BloomStack team collaborating at a whiteboard `[TODO: replace with description of the actual photo]`"

### Page copy

#### [H1] Build software that matters, with people who care how it is made

BloomStack is a software development company. We are interested in people who take pride in clear thinking and careful work, whether they write code, shape interfaces, test products or guide projects.

#### [H2] What it is like to work with us

We want BloomStack to be a place where good work is noticed and learning is part of the job. We value people who ask questions, share what they know and finish what they start. `[TODO: confirm that this reflects the team's real working culture, open item 14.]`

##### [H3] Meaningful, varied work
Our projects span websites, business software, design, automation and digital products, so there is room to build breadth as well as depth.

##### [H3] Craft and collaboration
Designers, engineers and project leads work together from the beginning of a project, not in separate stages.

##### [H3] Room to grow
We encourage curiosity and expect disciplined learning. `[TODO: add specific learning and development support only if genuinely offered.]`

#### [H2] Who we look for

- **Frontend and backend engineers** who write clear, maintainable code
- **UI/UX designers** who combine research, craft and attention to usability
- **AI and automation engineers** who are practical about what works
- **QA and testing specialists** who care about quality and detail
- **Project and product managers** who bring clarity to complex work

`[TODO: List only the disciplines BloomStack is genuinely interested in hiring or accepting applications for.]`

#### [H2] Open positions

`[TODO: List current roles here. For each role, include title, team, location or work model, type of employment and a short description. If no roles are open, state this plainly and, only if true, invite speculative applications with the sentence below.]`

*No openings right now? We are always glad to hear from talented people. Send us your details, and we will keep them in mind for future roles.*

#### [H2] How to apply

`[TODO: Add application method, such as an email address or application form, and what to include, for example a CV, portfolio, GitHub profile or a short note about what you would like to work on.]`

`[TODO: Add a description of the hiring process only if it is defined, for example conversation, practical exercise, final discussion.]`

#### [H2] Our approach to hiring

BloomStack welcomes applications from people of all backgrounds, and we aim to assess candidates fairly on skills, curiosity and the quality of their work. `[TODO: confirm equal opportunity statement with legal review.]`

**[CTA — Primary]** Send Us Your Details → `[TODO: careers email or application link]`
**[CTA — Secondary]** Learn About BloomStack → `/about`

---

# PAGE 16 — CONTACT US

### SEO specification

- **URL slug:** `/contact`
- **Canonical:** `{SITE_URL}/contact`
- **Primary keyword:** contact BloomStack
- **Secondary keywords:** talk to a software development company, request a consultation, discuss a software project
- **Long-tail variations:** contact a web development company · discuss my software idea
- **Search intent:** Transactional and navigational. Visitors are ready to make contact.
- **SEO title:** Contact BloomStack | Discuss Your Project
- **Meta description:** Contact BloomStack to discuss a website, software, CRM, AI or product idea. Tell us what you want to build and we will guide you on next steps.
- **Internal links out:** `/get-a-quote`, `/services`, `/faq`, `/careers`
- **Image alt text suggestions:**
  - None required beyond decorative imagery. Mark decorative images with empty alt text.

### Page copy

#### [H1] Let's talk about what you want to build

Whether you have a detailed brief or only the beginning of an idea, we would like to hear about it. Tell us where you are, and we will help you find a sensible next step.

#### [H2] Ways to reach us

- **Email:** `[TODO: business email]`
- **Phone:** `[TODO: phone number, if public]`
- **Location:** `[TODO: business address or location statement, only if confirmed and public]`
- **Hours:** `[TODO: business hours and time zone]`
- **Social profiles:** `[TODO: official profile links, open item 10]`

#### [H2] Send us a message

**Form fields:** Full name · Work email · Company (optional) · What would you like to discuss? (dropdown: Website or web application, UI/UX design, Custom software, CRM or ERP, AI or automation, Digital product or MVP, Something else) · Your message

**Helper text for the message field:** A few sentences are enough. What are you trying to achieve, and what is getting in the way?

**Consent line:** By sending this message, you agree that BloomStack may use your details to respond to your enquiry. Read our [Privacy Policy](/privacy-policy).

**[Button]** Send Your Message

#### [H2] What happens next

1. **We read your message carefully.** A member of our team reviews your enquiry and the context you share.
2. **We reply with questions or next steps.** `[TODO: confirm response-time commitment, open item 12.]`
3. **We arrange a conversation if it makes sense.** We discuss goals, constraints and whether BloomStack is the right fit.

#### [H2] Need a project estimate?

If you already know what you need and would like a scoped estimate, use our project enquiry form. It asks for the details that help us respond more precisely.

**[CTA]** Get a Project Estimate → `/get-a-quote`

#### [H2] Frequently asked questions

##### [H3] Do I need a finished brief before contacting you?
No. Many projects begin with a rough idea. We can help you shape it into a clear scope.

##### [H3] Is what I share kept confidential?
We treat the information you send as private and use it only to respond to your enquiry. If your project involves sensitive details, mention this in your message so that confidentiality arrangements can be discussed before you share more. `[TODO: confirm NDA practice, open item 12.]`

##### [H3] I am looking for a job, not a project. Where should I go?
Please see our [Careers page](/careers).

---

# PAGE 17 — GET A QUOTE

### SEO specification

- **URL slug:** `/get-a-quote`
- **Canonical:** `{SITE_URL}/get-a-quote`
- **Primary keyword:** get a software development quote
- **Secondary keywords:** software project estimate, web development quote, custom software cost estimate, request a project proposal
- **Long-tail variations:** how to get a software development estimate · request a quote for a web application
- **Search intent:** Transactional. Visitors are ready to request a proposal.
- **SEO title:** Get a Project Estimate | BloomStack
- **Meta description:** Tell BloomStack about your website, software or product idea and request a project estimate. See what to include and what happens after you submit.
- **Internal links out:** `/services`, `/process`, `/faq`, `/contact`, `/privacy-policy`
- **Image alt text suggestions:** Decorative only, with empty alt text.

### Page copy

#### [H1] Tell us about your project and get a project estimate

The more clearly we understand what you want to achieve, the more useful our estimate will be. This form takes about `[TODO: estimated minutes, for example 5]` minutes. You do not need every answer. Share what you know, and we will help with the rest.

#### [H2] What to include

##### [H3] About you
Your name, work email, company and role, so that we know who we are speaking with.

##### [H3] What you need
Select the services that apply: Website or web application · UI/UX design · Custom software · CRM or ERP · AI or automation · Digital product or MVP · Not sure yet.

##### [H3] The goal
What do you want this project to achieve for your business or your users? A sentence or two is enough.

##### [H3] Current situation
Do you already have a website, application or process that this will replace or connect to? Links and short descriptions help.

##### [H3] Timing
When would you like to begin, and is there a date that matters, such as a launch or event?

##### [H3] Budget range (optional)
A rough range helps us recommend an approach that fits. If you are not sure, you can leave it blank.

##### [H3] Supporting material (optional)
Links to documents, designs, competitor examples or any reference that explains your idea.

#### [H2] Form fields

Full name · Work email · Company · Role (optional) · Services needed (checkboxes) · Project description · Existing website or system (optional) · Preferred start timeframe (dropdown: As soon as possible, Within a month, Within three months, Just exploring) · Budget range (optional dropdown: `[TODO: define ranges and currency]`) · Links or notes (optional)

**Consent line:** By submitting this form, you agree that BloomStack may use your information to respond to your request. Read our [Privacy Policy](/privacy-policy).

**[Button]** Request My Project Estimate

#### [H2] What happens after you submit

1. **Review.** We read your request and consider what you are trying to achieve.
2. **Clarification.** We may reply with questions or suggest a short call to understand details that affect scope. `[TODO: confirm response-time commitment, open item 12.]`
3. **Estimate.** We prepare an estimate that sets out the proposed scope, key assumptions, a phased approach and an indicative timeline.
4. **Your decision.** You review the estimate, ask questions and decide whether to proceed. There is no obligation to continue. `[TODO: confirm that this matches BloomStack's practice.]`

#### [H2] How we estimate

Estimates depend on scope, complexity, integrations, design depth and timeline. We set out our assumptions clearly, so that you can see what the estimate includes. For larger projects, we often suggest a phased approach, with a defined first stage, so you can see progress before committing further. `[TODO: confirm engagement and pricing models, for example fixed-scope, phased or time-and-materials, open item 12.]`

#### [H2] Questions before you submit?

##### [H3] What if I do not know exactly what I need?
That is fine. Describe the problem you are trying to solve, and we will help you define the scope.

##### [H3] Can I share confidential information in the form?
Please keep the first message general if the details are sensitive. We can discuss confidentiality arrangements before you share more.

If you would rather talk first, [contact our team](/contact).

#### [Success message — after submission]

**Thank you. Your request has been received.**
We will review what you have shared and respond `[TODO: confirm response time]`. In the meantime, you can read about [how we work](/process) or explore our [services](/services).

#### [Validation and error microcopy]

- Required field: "Please complete this field."
- Invalid email: "Please enter a valid email address."
- Submission error: "Something went wrong while sending your request. Please try again, or email us at `[TODO: email]`."

---

# PAGE 18 — FAQ

### SEO specification

- **URL slug:** `/faq`
- **Canonical:** `{SITE_URL}/faq`
- **Primary keyword:** software development company FAQ
- **Secondary keywords:** how software development projects work, software project cost questions, working with a software development company
- **Long-tail variations:** questions to ask a software development company · how much does custom software cost
- **Search intent:** Informational. Visitors are resolving doubts before making contact.
- **SEO title:** FAQ | Working with BloomStack
- **Meta description:** Answers to common questions about working with BloomStack: planning, cost, delivery, support and our six core services.
- **Internal links out:** `/contact`, `/get-a-quote`, `/process`, six service pages
- **Image alt text suggestions:** None required.
- **Duplication note:** These questions are deliberately different from those on individual service pages and the homepage, to avoid repeating the same content across the site.

### Page copy

#### [H1] Frequently asked questions

Straightforward answers about how BloomStack works, what affects cost and timing, and what to expect from our services. If your question is not here, [contact our team](/contact).

#### [H2] Working with BloomStack

##### [H3] Where is BloomStack based, and which regions do you work with?
`[TODO: Add location and the markets BloomStack genuinely serves, open items 2 and 3. Do not state office locations or international presence unless confirmed.]`

##### [H3] Can you work alongside our in-house team or other vendors?
Yes. We can take responsibility for a whole project or contribute a defined part, such as design, a specific module, an integration or a technical review. We aim to fit around your existing team and tools.

##### [H3] How will we communicate during the project?
We agree on a communication rhythm at the start, including who your main contact is, how often you will receive updates and how decisions are recorded. `[TODO: confirm tools and cadence, open item 14.]`

##### [H3] What do you need from us to get started?
A clear idea of your goal, the people who can answer questions about your business and users, and access to any existing systems or content that the project touches. A finished brief is not required.

#### [H2] Planning and cost

##### [H3] How much does a project cost?
The cost depends on what is being built: the number of features, the complexity of the logic, the integrations involved, the depth of design and the timeline. We do not quote prices without understanding scope. After you share your project, we provide an estimate that explains its assumptions.

##### [H3] Do you offer fixed-price or time-based engagements?
`[TODO: Describe the engagement models BloomStack actually offers, open item 12.]`

##### [H3] How do I prepare a good project brief?
Describe the problem, the people who will use the solution, what success would look like and anything the project must connect to. Add examples you like and constraints you know about. Our project enquiry form is structured to help you do this.

##### [H3] Can we start small?
Yes. Starting with a focused first phase is often wise, whether that is discovery, a prototype or a single module. It lets you see results and adjust before committing further.

#### [H2] Delivery and support

##### [H3] Will we receive documentation and training?
We provide documentation appropriate to the project, and we plan a handover so that your team understands how the product works. The scope of training is agreed per project. `[TODO: confirm.]`

##### [H3] Can we make changes after launch?
Yes. Most products evolve after launch. Changes can be handled as planned improvements or ongoing support, depending on what we agree. `[TODO: confirm support terms, open item 12.]`

##### [H3] Do you provide hosting and maintenance?
`[TODO: Confirm whether BloomStack provides hosting, managed infrastructure and maintenance plans, and describe them.]`

##### [H3] How do you approach security?
Security is considered from the start: secure authentication, access control, safe handling of data, dependency management and review before release. The depth of measures depends on the sensitivity of the product and any regulatory requirements, which we discuss at the beginning.

#### [H2] About our services

##### [H3] Website & web application development
- **Can I update my website content myself?** Yes. We can include a content management system so your team can edit pages, news or product information without developer help.
- **Can a website support more than one language?** It can. Multilingual structure affects design, content and search setup, so we plan for it at the beginning.

##### [H3] UI/UX design
- **Can you work from our existing brand guidelines?** Yes. We build on your colors, typography and tone, and we can extend them into a more complete design system if needed.
- **Do you design mobile app interfaces, or only websites?** We design interfaces for websites, web applications and mobile apps. `[TODO: confirm scope of mobile app design and any build capability.]`

##### [H3] Custom software development
- **Can you take over software that another team built?** Often, yes. We begin with a technical review of the code, documentation and infrastructure, then recommend whether to continue, improve or rebuild parts of it.
- **Can custom software work on phones and tablets?** We build responsive, web-based software that works well on mobile browsers. `[TODO: confirm whether native mobile app development is offered.]`

##### [H3] CRM & ERP development
- **Will a new system replace all our existing tools?** Not necessarily. Some tools are best kept and connected. We help you decide what to replace and what to integrate.
- **How do you help our team adopt a new system?** By involving real users in design, launching in phases, providing clear materials and responding quickly to feedback in the first weeks.

##### [H3] AI & automation solutions
- **Will AI replace the people on my team?** Our focus is on removing repetitive work so that people can concentrate on tasks that need judgment, with review steps built into processes where accuracy matters.
- **Can AI features be added to our existing website or software?** Often yes, through integration with your current systems. We assess feasibility and data requirements first.

##### [H3] Digital product development
- **How involved do I need to be?** Your input matters most in discovery, scope decisions and review points. We handle day-to-day design and engineering and keep you informed.
- **Do you handle marketing and user acquisition?** Our focus is product strategy, design and engineering. We build products with a search-ready foundation, but marketing campaigns are outside our core services. `[TODO: confirm.]`

#### [H2] Still have questions?

**[CTA — Primary]** Talk to Our Team → `/contact`
**[CTA — Secondary]** Get a Project Estimate → `/get-a-quote`

---

# LEGAL AND UTILITY PAGES

> **Important:** The legal pages below are working drafts prepared to give legal counsel a structured starting point. They are not legal advice and must be reviewed and adapted by a qualified lawyer for BloomStack's jurisdiction, data practices and tools before publication. Every `[TODO]` must be resolved with verified information.

---

## PAGE 19 — PRIVACY POLICY

- **URL slug:** `/privacy-policy`
- **Canonical:** `{SITE_URL}/privacy-policy`
- **SEO title:** Privacy Policy | BloomStack
- **Meta description:** How BloomStack collects, uses and protects personal information when you use our website, submit an enquiry or contact our team.
- **Indexing note:** Indexable, no keyword targeting. Link from the footer and from every form.

#### [H1] Privacy Policy

**Last updated:** `[TODO: date]`

#### [H2] 1. Who we are
`[TODO: Legal company name]` ("BloomStack", "we", "us") operates this website at `{SITE_URL}`. Our registered address is `[TODO]`. You can contact us about privacy at `[TODO: privacy email]`.

#### [H2] 2. Information we collect
**Information you provide.** When you complete our contact or project enquiry forms, email us or apply for a role, we collect the details you share, such as your name, email address, company, role, project description and any files or links you provide.

**Information collected automatically.** When you use our website, we may collect technical information such as your device type, browser, pages viewed, referring page and approximate location derived from your IP address, using cookies and similar technologies. `[TODO: name the analytics and other tools actually used, open item 11.]`

#### [H2] 3. How we use information
We use personal information to respond to enquiries and prepare estimates, to operate, secure and improve our website, to understand how the site is used, to communicate with you about your request, to evaluate job applications and to meet legal obligations. `[TODO: confirm. State whether BloomStack sends marketing emails and how people can opt out.]`

#### [H2] 4. Legal bases for processing
`[TODO: Include this section if GDPR, UK GDPR or similar laws apply. Typical bases are consent, steps taken at your request before entering a contract, legitimate interests and legal obligation. Complete with legal counsel.]`

#### [H2] 5. Sharing information
We share personal information only where needed with service providers that help us run the website and our business, such as hosting, email, form handling and analytics providers, and where required by law. `[TODO: list categories or names of processors actually used.]` We do not sell personal information. `[TODO: confirm.]`

#### [H2] 6. International transfers
`[TODO: Describe where data is stored and processed, and the safeguards used for transfers across borders, if applicable.]`

#### [H2] 7. How long we keep information
We keep personal information only as long as needed for the purposes described in this policy, or as required by law. `[TODO: state retention periods for enquiries, applications and analytics data.]`

#### [H2] 8. Your rights
Depending on where you live, you may have rights to access, correct, delete or restrict the use of your personal information, to object to certain processing, to receive a copy of your data and to withdraw consent. To exercise any right, contact us at `[TODO: email]`. `[TODO: add the right to complain to a supervisory authority if applicable.]`

#### [H2] 9. Security
We take reasonable technical and organizational measures to protect personal information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.

#### [H2] 10. Children
Our website is not directed to children under `[TODO: age]`, and we do not knowingly collect their personal information.

#### [H2] 11. Third-party links
Our website may link to other websites. We are not responsible for their privacy practices.

#### [H2] 12. Changes to this policy
We may update this policy from time to time. The "Last updated" date shows when it last changed.

#### [H2] 13. Contact us
For questions about this policy, contact `[TODO: email]`.

---

## PAGE 20 — TERMS OF SERVICE

- **URL slug:** `/terms-of-service`
- **Canonical:** `{SITE_URL}/terms-of-service`
- **SEO title:** Terms of Service | BloomStack
- **Meta description:** The terms that apply when you use the BloomStack website, request information or submit a project enquiry.
- **Indexing note:** Indexable or noindex at counsel's discretion. No keyword targeting.

#### [H1] Terms of Service

**Last updated:** `[TODO: date]`

#### [H2] 1. Acceptance of these terms
By accessing or using this website, you agree to these terms. If you do not agree, please do not use the website.

#### [H2] 2. About the website
This website provides information about the services of `[TODO: legal company name]` ("BloomStack"). The information is general and is provided for informational purposes. It is not an offer capable of acceptance.

#### [H2] 3. Enquiries, estimates and proposals
Submitting an enquiry does not create a contract. Any estimate or proposal we provide is indicative until a written agreement is signed by both parties. Work begins only under such an agreement. `[TODO: confirm with counsel.]`

#### [H2] 4. Acceptable use
You agree not to misuse the website, including by attempting unauthorized access, introducing malicious code, scraping at a scale that disrupts service or using the website for unlawful purposes.

#### [H2] 5. Intellectual property
The website, its content, design and branding belong to BloomStack or its licensors and are protected by applicable laws. You may not copy, modify or distribute them without written permission, except as allowed by law.

#### [H2] 6. Third-party links
The website may link to third-party websites. We do not control and are not responsible for their content or practices.

#### [H2] 7. Disclaimers
The website is provided "as is" and "as available". We make reasonable efforts to keep information accurate, but we do not guarantee that it is complete or error-free. `[TODO: legal review of disclaimer wording.]`

#### [H2] 8. Limitation of liability
To the extent permitted by law, BloomStack is not liable for indirect or consequential loss arising from use of the website. `[TODO: legal review. This clause is jurisdiction-dependent.]`

#### [H2] 9. Privacy and cookies
Our [Privacy Policy](/privacy-policy) and [Cookie Policy](/cookie-policy) explain how we handle personal information and cookies.

#### [H2] 10. Governing law
These terms are governed by the laws of `[TODO: jurisdiction]`, and disputes are subject to the courts of `[TODO: venue]`.

#### [H2] 11. Changes to these terms
We may update these terms. Continued use of the website after an update means you accept the revised terms.

#### [H2] 12. Contact
Questions about these terms can be sent to `[TODO: email]`.

---

## PAGE 21 — COOKIE POLICY

- **URL slug:** `/cookie-policy`
- **Canonical:** `{SITE_URL}/cookie-policy`
- **SEO title:** Cookie Policy | BloomStack
- **Meta description:** How BloomStack uses cookies and similar technologies on its website, and how you can manage your preferences.
- **Indexing note:** Indexable or noindex at counsel's discretion. No keyword targeting.

#### [H1] Cookie Policy

**Last updated:** `[TODO: date]`

#### [H2] What are cookies?
Cookies are small text files stored on your device when you visit a website. They help the site work, remember your choices and understand how it is used.

#### [H2] How we use cookies
`[TODO: Include only the categories actually in use, and list the specific cookies or tools. Remove any category that does not apply.]`

- **Essential cookies:** Needed for the website to function, for example to keep it secure or remember your cookie choice.
- **Analytics cookies:** Help us understand how visitors use the site so that we can improve it. `[TODO: name the analytics tool, open item 11.]`
- **Preference cookies:** Remember settings you choose. `[TODO: include only if used.]`
- **Marketing cookies:** `[TODO: include only if used. Otherwise state that BloomStack does not use marketing or advertising cookies.]`

#### [H2] Managing cookies
You can control cookies through your browser settings and, where available, through our cookie preferences tool. `[TODO: link or describe the consent tool if one is implemented.]` Blocking some cookies may affect how the website works.

#### [H2] Changes to this policy
We may update this policy as our website or the law changes.

#### [H2] Contact
Questions about cookies can be sent to `[TODO: email]`. See also our [Privacy Policy](/privacy-policy).

---

## PAGE 22 — ACCESSIBILITY STATEMENT

- **URL slug:** `/accessibility`
- **Canonical:** `{SITE_URL}/accessibility`
- **SEO title:** Accessibility Statement | BloomStack
- **Meta description:** BloomStack's commitment to an accessible website, and how to tell us about any barrier you encounter.

#### [H1] Accessibility statement

BloomStack wants its website to be usable by as many people as possible, including people who use assistive technologies. We aim to follow recognized accessibility guidelines, such as the Web Content Accessibility Guidelines (WCAG), `[TODO: state the target level only after it has been assessed]`.

#### [H2] Known limitations
`[TODO: List any known issues after an accessibility review. Do not claim full conformance unless it has been verified.]`

#### [H2] Tell us about a barrier
If you find part of this website difficult to use, please email `[TODO: email]` with a description of the problem and the page affected. We will do our best to respond and improve.

---

## PAGE 23 — 404 PAGE NOT FOUND

- **SEO title:** Page Not Found | BloomStack
- **Meta robots:** `noindex`

#### [H1] We could not find that page

The page you are looking for may have moved, or the address may have been typed incorrectly. These links may help:

- Explore our [services](/services)
- See [how we work](/process)
- Read our [insights](/insights)
- [Contact our team](/contact)

**[CTA]** Return to the Homepage → `/`

---

## PAGE 24 — THANK-YOU PAGE (after contact or quote form)

- **URL slug:** `/thank-you`
- **SEO title:** Thank You | BloomStack
- **Meta robots:** `noindex`

#### [H1] Thank you. We have received your message.

We will review what you have shared and get back to you `[TODO: confirm response time]`. While you wait, you may like to read about [how we work](/process) or explore our [services](/services).

**[CTA]** Back to the Homepage → `/`

---

# STAGE 3B IMPLEMENTATION NOTES

These notes are for the implementation stage, to be carried out only after this document is approved.

1. **Reconcile routes.** Compare the slugs in this document with the routes in the existing project. Keep existing routes unless a change is clearly justified. Where a slug changes, add a redirect.
2. **Metadata.** Apply each page's SEO title, meta description and canonical URL using the project's existing mechanism. Confirm that no two pages share a title or description.
3. **Heading structure.** Check that each page renders exactly one `[H1]`, with `[H2]` and `[H3]` in the order shown here.
4. **Content, not design.** Place the copy into the existing layouts and components. Preserve design, animations, responsive behavior and functionality. Where a layout cannot hold a section, flag it for a decision instead of changing the design.
5. **Unpublished sections.** Do not render testimonials, featured projects or any section that depends on an unresolved `[TODO]` as final content. Hide it or leave a clearly marked placeholder that is not visible to site visitors.
6. **Internal links and CTAs.** Implement the links shown on each page and confirm that every CTA label matches the action it performs.
7. **Image alt text.** Replace the alt text suggestions with descriptions of the real images. Use empty alt text for decorative images.
8. **Structured data.** Add Organization and WebSite (home), BreadcrumbList (inner pages) and Service (service pages) only with verified facts. Add FAQPage markup only for visible questions.
9. **Noindex pages.** Apply `noindex` to the 404 and thank-you pages. Include all other pages in the sitemap.
10. **Verification.** Build the project, check every link, confirm unique metadata, review layouts on mobile, tablet and desktop, and produce the final per-page SEO audit report.

# APPROVAL CHECKLIST

- [ ] Brand voice and tone approved
- [ ] Page structure and slugs approved
- [ ] Open items register answered or knowingly deferred
- [ ] Sections to hide until facts are available identified
- [ ] Legal pages sent to counsel
- [ ] Ready to proceed to Stage 3B
