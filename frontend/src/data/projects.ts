export type ProjectCategory =
  | "Full-stack"
  | "Realtime"
  | "E-commerce"
  | "Dashboard"
  | "Hospitality"
  | "Corporate"
  | "ERP";
export interface ProjectSection {
  title: string;
  body: string;
  points?: readonly string[];
}
interface ProjectContent {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  stack: readonly string[];
  github?: string;
  live?: { url: string; label?: string; verifiedOn?: string };
  flagship?: boolean;
  detail?: { intro: string; role: string; sections: readonly ProjectSection[] };
}
export type Project = ProjectContent & (
  | { ownership: "independent"; status: "Active development" | "Personal project" }
  | { ownership: "professional"; kind: "website"; status: "Professional Project"; employer: string; sector: string; location: string; github?: never }
  | { ownership: "professional"; kind: "software"; status: "Professional Software"; employer: string; sector: string;
      detail: NonNullable<ProjectContent["detail"]>; github?: never; live?: never; flagship?: never;
      workflow: { title: string; example: string; steps: readonly string[] } }
);
export const projects: readonly Project[] = [
  {
    slug: "ekavio",
    ownership: "independent",
    title: "EkaVio",
    subtitle: "Multi-Tenant SMB Operations Platform",
    summary:
      "One platform for everyday business operations. Built around organization boundaries, secure sessions and explicit access control.",
    category: "Full-stack",
    status: "Active development",
    flagship: true,
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Docker Compose",
      "Socket.IO",
    ],
    github: "https://github.com/afsify/ekavio",
    live: { url: "https://ekavio.afsify.com/", label: "View staging", verifiedOn: "2026-10-06" },
    detail: {
      intro:
        "A React and TypeScript PWA for small-business operations, backed by an Express API and PostgreSQL. Built around the people, branches and permissions behind everyday work.",
      role: "Personal project · Full-stack development",
      sections: [
        {
          title: "The problem",
          body: "Shops, clinics, salons and service businesses need to coordinate customers, appointments, queues, inventory, dues and attendance. EkaVio brings these workflows together while keeping each organization’s people and records in the right context.",
        },
        {
          title: "My role",
          body: "I design and develop the React/Vite PWA, Express/TypeScript API, data model and delivery tooling as an independent full-stack project. The work spans usable frontend workflows, server-side access control and the migration to a single runtime data store.",
        },
        {
          title: "Designed for organizations and branches",
          body: "An organization can have multiple branches and members. Access is resolved through active membership and branch assignments. Selecting an organization or branch requests a context; the server decides whether that context is allowed.",
        },
        {
          title: "Sessions that can be revoked",
          body: "Refresh credentials travel in HttpOnly cookies. Access JWTs stay in browser memory, while server-side sessions make revocation possible. Protected HTTP requests and realtime connections validate the session and resolve membership before granting access.",
          points: [
            "HttpOnly refresh cookies",
            "In-memory access JWTs",
            "Revocable server-side sessions",
            "Server-validated organization and branch context",
          ],
        },
        {
          title: "Permissions and entitlements",
          body: "RBAC answers what a member may do. Commercial entitlements answer which capabilities an organization has. Keeping these decisions separate lets protected operations check the member’s permission alongside the organization’s module access.",
        },
        {
          title: "One runtime source of truth",
          body: "PostgreSQL is the sole normal runtime data authority, covering identity, commercial entitlements and operational records. Transactional migrations, parity checks and cutover tooling support that transition. MongoDB remains only for explicit legacy migration, reconciliation, archive/recovery and compatibility tooling; normal server startup and readiness use PostgreSQL.",
        },
        {
          title: "Account recovery and invitations",
          body: "Email becomes login and recovery authority only after verification. Account recovery and password changes revoke sessions, while staff invitations let recipients choose their own passwords. These flows have local integration and browser acceptance coverage; hosted email delivery still depends on deployment configuration.",
        },
        {
          title: "Realtime with tenant context",
          body: "Socket.IO supports realtime communication. Context switching reconnects the transport after the server validates the selected organization and branch, so the realtime connection follows the active membership context.",
        },
        {
          title: "A repeatable development foundation",
          body: "Docker Compose and health/readiness checks support predictable startup. Repeatable lint, typecheck, test and build gates are paired with transactional migrations, parity checks, API integration tests and browser acceptance tests using disposable local data.",
        },
        {
          title: "Where it stands",
          body: "EkaVio is in active development with a public staging site. It is for disposable development data and is not approved for real customer data. Hosted recovery and final operational acceptance remain open; local engineering gates do not establish commercial production readiness.",
        },
      ],
    },
  },
  {
    slug: "boxlist-scheduler",
    ownership: "independent",
    title: "Boxlist Scheduler",
    subtitle: "Full-Stack Task Management Application",
    summary: "An independent MERN task-management application with JWT login, date-based task lists, optional task times and create, edit, delete and completion workflows.",
    category: "Full-stack",
    status: "Personal project",
    stack: ["React", "Redux", "Tailwind CSS", "Ant Design", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    github: "https://github.com/afsify/boxlist-scheduler",
    detail: {
      intro: "A personal full-stack application for organizing daily tasks into named, dated lists. React interfaces connect to an Express API and MongoDB persistence.",
      role: "Independent / Personal Project · Full-stack development",
      sections: [
        { title: "Problem and purpose", body: "A flat checklist can lose the context of when work needs to happen. Boxlist groups tasks by date and list name, with optional times and completion status to support daily planning." },
        { title: "My implementation", body: "I built the React screens, API integration, Express routes and Mongoose models as a personal MERN project. The interface covers creating lists, editing tasks and dates, deleting entries and marking tasks complete." },
        { title: "Frontend and backend", body: "React and Ant Design provide the forms, date/time controls and list views, with Tailwind CSS for styling. Redux manages shared user and loading state; task lists use component state. Axios connects these screens to Express controllers and Mongoose models in MongoDB." },
        { title: "Accounts and task workflows", body: "The source implements password login with bcrypt and JWT bearer tokens, plus registration and password-recovery flows. Task routes use JWT middleware. Each list stores a user reference, name, date and embedded tasks with titles, optional times and completion flags.", points: ["Create named, date-based lists with timed or untimed tasks", "Read lists, search by name and sort tasks by time", "Add, edit, delete and mark tasks complete"] },
        { title: "Lessons visible in the implementation", body: "The project connects date controls, nested task records and asynchronous API responses. It also shows why authentication and record ownership need separate checks: task mutations need stronger ownership validation, and account recovery needs further hardening before production use." },
        { title: "Current status and source", body: "Personal project with public source on GitHub. The hosted frontend responds, but authenticated login and persisted task workflows have not been verified end to end. The source repository is the primary review link; this is not presented as a production-ready service." },
      ],
    },
  },
  {
    slug: "codisify",
    ownership: "independent",
    title: "Codisify Devlearn",
    subtitle: "Learning, connected.",
    summary:
      "A full-stack learning platform bringing courses, developer services and realtime discussions into one place.",
    category: "Full-stack",
    status: "Personal project",
    stack: [
      "React",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    github: "https://github.com/afsify/codisify-devlearn",
    live: { url: "https://codisify.vercel.app", verifiedOn: "2026-10-06" },
    detail: {
      intro:
        "An e-learning platform connecting learners with courses, developer services and ongoing discussions.",
      role: "Personal project · Full-stack development",
      sections: [
        {
          title: "The idea",
          body: "Bring course discovery, a purchased-course library and conversations with developers into a connected learning experience.",
        },
        {
          title: "What I built",
          body: "A MERN application with JWT authentication, course and service offerings, a course library and live communication.",
          points: [
            "User authentication and profile management",
            "Course discovery and purchased-course library",
            "Developer service offerings",
            "Socket.IO direct and group discussions",
          ],
        },
        {
          title: "Technical focus",
          body: "Connecting React and Redux state to Express APIs and MongoDB, with Socket.IO for conversations. The project brings multiple user workflows together across frontend and backend.",
        },
      ],
    },
  },
  {
    slug: "chateph",
    ownership: "independent",
    title: "Chateph Messenger",
    subtitle: "Conversations in the moment.",
    summary:
      "Realtime, ephemeral messaging built around username-only entry and 24-hour chat sessions.",
    category: "Realtime",
    status: "Personal project",
    stack: [
      "React",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],
    github: "https://github.com/afsify/chateph-messenger",
    live: { url: "https://chateph.vercel.app", verifiedOn: "2026-10-06" },
    detail: {
      intro:
        "A realtime messaging project exploring short-lived conversations and a lightweight path into chat.",
      role: "Personal project · Full-stack development",
      sections: [
        {
          title: "The idea",
          body: "Start a conversation with a username, connect with active users and keep the experience focused on a 24-hour window.",
        },
        {
          title: "What I built",
          body: "An ephemeral messaging application with a responsive dark interface and Socket.IO-powered conversations.",
          points: [
            "Username-only entry",
            "24-hour account and chat-session model",
            "Active-user discovery",
            "Realtime messaging using Socket.IO",
          ],
        },
        {
          title: "Technical focus",
          body: "Coordinating realtime events with React and Redux UI state, backed by Node.js, Express and MongoDB. The central engineering focus is the lifecycle of a short-lived messaging session.",
        },
      ],
    },
  },
  {
    slug: "afssian",
    ownership: "independent",
    title: "Afssian E-Commerce",
    subtitle: "From catalogue to checkout.",
    summary:
      "An electronics storefront connecting product discovery, cart interactions, payments and order management.",
    category: "E-commerce",
    status: "Personal project",
    stack: [
      "Node.js",
      "Express.js",
      "EJS",
      "MongoDB",
      "JavaScript",
      "Bootstrap",
      "Razorpay",
    ],
    github: "https://github.com/afsify/afssian-ecommerce",
    live: { url: "https://afssian.onrender.com/", verifiedOn: "2026-10-06" },
    detail: {
      intro:
        "An electronics e-commerce project spanning the shopping experience and the operational work behind it.",
      role: "Personal project · Full-stack development",
      sections: [
        {
          title: "The idea",
          body: "Connect the storefront to practical commerce workflows: product inventory, an interactive cart, checkout and order tracking.",
        },
        {
          title: "What I built",
          body: "A Node.js and Express application using EJS templates and MongoDB, with Razorpay integration.",
          points: [
            "Product catalogue and stock management",
            "AJAX cart updates",
            "Razorpay, wallet and cash-on-delivery options",
            "Checkout, order tracking and coupons",
            "Product image uploads using Multer",
          ],
        },
        {
          title: "Technical focus",
          body: "Working across server-rendered pages, database-backed commerce flows and payment integration. Frontend interactions use JavaScript and AJAX alongside the EJS templating layer.",
        },
      ],
    },
  },
  {
    slug: "taskent",
    ownership: "independent",
    title: "Taskent Dashboard",
    subtitle: "A workspace for tasks.",
    summary:
      "A React dashboard for task management, user tables and interactive charts, built with sample data and a public test API.",
    category: "Dashboard",
    status: "Personal project",
    stack: ["React", "Redux", "Tailwind CSS", "Ant Design", "Chart.js"],
    github: "https://github.com/afsify/taskent-dashboard",
    live: { url: "https://taskent.vercel.app", verifiedOn: "2026-10-06" },
  },
  {
    slug: "levalor-pms",
    ownership: "professional",
    kind: "software",
    title: "Le’valor PMS",
    subtitle: "Hotel Property Management System",
    category: "Hospitality",
    sector: "Hospitality Operations",
    status: "Professional Software",
    employer: "Bizforz Solutions Pvt. Ltd.",
    summary: "Owned the React frontend from initial development, building interfaces for reservations, guest management, room operations, check-in and checkout, billing and housekeeping. Integrated REST APIs to connect staff-facing workflows with backend services.",
    stack: ["React.js", "REST APIs", "Reusable UI components", "Responsive, role-aware navigation"],
    detail: {
      role: "Frontend Developer — Frontend Ownership",
      intro: "Le’valor PMS is an internal property management system that supports hotel staff with reservations, guest management, room operations, billing and housekeeping.",
      sections: [
        { title: "Owning the frontend", body: "I independently owned the React frontend from initial development. I built reusable staff interfaces and worked with the backend and wider product team to connect them to hotel operations." },
        { title: "From a booking request to the final bill", body: "I built interfaces for reservations and booking requests, guest profiles, occupancy, room status, rates, check-in and checkout. On the billing side, my work covered OTA payment tracking, room charges, PDF bills and cashbook screens." },
        { title: "Daily operations and integration", body: "Housekeeping tasks and staff workflows used responsive, role-aware navigation. I integrated REST APIs to connect the React interfaces with operational data. Backend development and wider product delivery were collaborative efforts through Bizforz." },
      ],
    },
    workflow: {
      title: "A reservation through checkout",
      example: "Sample Guest · Reservation DEMO-001",
      steps: ["Review the reservation and guest details", "Check room availability", "Complete check-in", "Review room charges", "Prepare the bill and check out"],
    },
  },
  {
    slug: "connect-erp",
    ownership: "professional",
    kind: "software",
    title: "Connect ERP",
    subtitle: "Institutional Operations Platform",
    category: "ERP",
    sector: "Institutional ERP",
    status: "Professional Software",
    employer: "Bizforz Solutions Pvt. Ltd.",
    summary: "Implemented, improved and maintained organization-specific React interfaces for institutional staff and students, supporting attendance, HR, payroll, leave, approvals, task management and transport workflows within a collaborative ERP product.",
    stack: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    detail: {
      role: "Frontend Developer — Organization-specific Interface Implementation & Maintenance",
      intro: "Connect ERP supports everyday institutional operations through staff and student interfaces across multiple organization-specific deployments.",
      sections: [
        { title: "Adapting interfaces to each institution", body: "I independently implemented, improved and maintained organization-specific React interfaces, working with backend and product teams on operational requirements. Bizforz developed and maintained the wider ERP product collaboratively." },
        { title: "Staff and student workflows", body: "My frontend work covered attendance, geo-punching and face-punching interfaces, HR and payroll views, leave requests and approvals. Student-facing work included fees, transport and bus passes." },
        { title: "Keeping everyday work usable", body: "I worked on task management, circulars, news and reports. My professional frontend responsibilities included integrating REST APIs and debugging interface issues with the backend team." },
      ],
    },
    workflow: {
      title: "A staff leave request",
      example: "Sample Staff Member · Request DEMO-LEAVE-001",
      steps: ["Select the leave type and date", "Submit the request for review", "An authorized reviewer evaluates it", "The staff member sees the decision"],
    },
  },
  {
    slug: "levalor",
    title: "Le'valor Hotels & Resorts",
    subtitle: "Hospitality on the web.",
    summary: "Primary website development, from client requirements and content coordination to responsive implementation, deployment assistance and ongoing support.",
    category: "Hospitality",
    sector: "Hotels & Resorts",
    location: "Kerala, India · Edappal & Wayanad",
    ownership: "professional",
    kind: "website",
    employer: "Bizforz Solutions Pvt Ltd",
    status: "Professional Project",
    stack: [],
    live: { url: "https://www.levalor.in/", label: "Visit website" },
    detail: {
      intro: "A hospitality website for Le'valor Hotels & Resorts in Kerala, including Edappal and Wayanad. Delivered through my employment at Bizforz Solutions Pvt Ltd.",
      role: "Primary Website Developer",
      sections: [
        { title: "Business context", body: "A public-facing website for a hotels and resorts business. The implementation work connected client requirements and supplied content with a responsive frontend." },
        { title: "My responsibilities", body: "I was the primary hands-on website developer and directly handled major parts of the client-facing delivery workflow.", points: ["Direct client communication and requirement discussions", "Collection and coordination of content and required information", "Website frontend implementation and responsive development", "Hosting and deployment assistance", "Ongoing updates, improvements and client support"] },
        { title: "Delivery and ownership", body: "Delivered through my employment at Bizforz Solutions Pvt Ltd. My work continued beyond implementation through website updates, improvements and client support." },
      ],
    },
  },
  {
    slug: "home-at-paris",
    title: "Paris Furnished Apartments",
    subtitle: "A website for a UAE hospitality business.",
    summary: "Primary website implementation for Paris Furnished Apartments LLC, with direct client communication, responsive frontend work and hosting coordination.",
    category: "Hospitality",
    sector: "Apartments",
    location: "Ajman, UAE",
    ownership: "professional",
    kind: "website",
    employer: "Bizforz Solutions Pvt Ltd",
    status: "Professional Project",
    stack: [],
    live: { url: "https://www.homeatparis.com/", label: "Visit website" },
    detail: {
      intro: "A website for Paris Furnished Apartments LLC in Ajman, UAE. Delivered through Bizforz Solutions Pvt Ltd, with hands-on frontend development and client coordination.",
      role: "Primary Website Developer",
      sections: [
        { title: "Business context", body: "A public website for a UAE-based furnished-apartments business. This project reflects my experience working directly with a business outside India through my former employer." },
        { title: "My responsibilities", body: "I was the primary website developer and worked directly with the client to move requirements and content into the implementation.", points: ["Direct client communication", "Requirement and content collection", "Website implementation and responsive frontend work", "Hosting and deployment coordination", "Subsequent website updates and assistance"] },
        { title: "Delivery and ownership", body: "Delivered through my employment at Bizforz Solutions Pvt Ltd. I supported hosting and deployment coordination, then subsequent website updates and assistance." },
      ],
    },
  },
  {
    slug: "bizforz",
    title: "Bizforz Solutions Pvt Ltd",
    subtitle: "The company’s public presence.",
    summary: "Primary development of my former employer’s corporate website, including responsive implementation, content improvements, deployment assistance and maintenance.",
    category: "Corporate",
    sector: "Software Company",
    location: "Kerala, India · employment context",
    ownership: "professional",
    kind: "website",
    employer: "Bizforz Solutions Pvt Ltd",
    status: "Professional Project",
    stack: [],
    live: { url: "https://www.bizforz.com/", label: "Visit website" },
    detail: {
      intro: "The corporate website for my former employer, Bizforz Solutions Pvt Ltd. My primary-development responsibility relates to this website, distinct from my collaborative contributions to the company’s software products.",
      role: "Primary Website Developer",
      sections: [
        { title: "Business context", body: "A public corporate website introducing Bizforz and its software and business-solutions offering. This is my former employer’s website, not an external freelance customer project." },
        { title: "My responsibilities", body: "I was the primary developer for the company website, supporting implementation and ongoing improvements.", points: ["Website implementation and responsive frontend work", "Content coordination and improvements", "Deployment and hosting assistance", "Continuing maintenance and updates as required"] },
        { title: "Scope and attribution", body: "Delivered for my former employer, Bizforz Solutions Pvt Ltd. I was the primary developer of this corporate website; my ERP, CRM and other software work forms part of broader team contributions." },
      ],
    },
  },
];
export const flagshipProject = projects[0];
export const independentProjects = projects.filter((project) => project.ownership === "independent");
export const professionalWebsites = projects.filter((project) => project.ownership === "professional" && project.kind === "website");
export const professionalSoftware = projects.filter((project) => project.ownership === "professional" && project.kind === "software");
export const detailedProjects = projects.filter((project) => project.detail);
export const projectCategories = [
  "All work",
  "Professional Software",
  "Professional Websites",
  "Independent Projects",
  "Full-stack",
  "Realtime",
  "E-commerce",
  "Dashboard",
  "Hospitality",
  "Corporate",
  "ERP",
] as const;
export type ProjectFilter = (typeof projectCategories)[number];
export function matchesProjectFilter(project: Project, filter: ProjectFilter) {
  if (filter === "All work") return true;
  if (filter === "Professional Websites") return project.ownership === "professional" && project.kind === "website";
  if (filter === "Professional Software") return project.ownership === "professional" && project.kind === "software";
  if (filter === "Independent Projects") return project.ownership === "independent";
  return project.category === filter;
}
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug && project.detail);
}
