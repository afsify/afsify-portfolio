const email = "afsify2000@gmail.com";
const phoneE164 = "+916235448008";
export const profile = {
  name: "Muhammed Afsal TP",
  brand: "afsify",
  role: "Frontend & Full Stack Developer",
  headline: "Full Stack Developer · React, Next.js & Node.js",
  availability: "Open to Full-Stack / Frontend roles",
  location: "Calicut, Kerala, India",
  email,
  phone: { display: "+91 6235448008", e164: phoneE164, href: `tel:${phoneE164}` },
  whatsapp: `https://wa.me/${phoneE164.slice(1)}`,
  hiringEmail: `mailto:${email}?subject=${encodeURIComponent("Frontend / Full-Stack opportunity")}`,
  projectEmail: `mailto:${email}?subject=${encodeURIComponent("Freelance project enquiry")}`,
  timezone: "India Standard Time · UTC +05:30",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.afsify.com").replace(/\/+$/, ""),
  resume: { pdf: "/documents/MUHAMMED_AFSAL_TP_RESUME.pdf", docx: "/documents/MUHAMMED_AFSAL_TP_RESUME.docx" },
  summary: "Frontend Developer with 1.5+ years of professional experience building React applications for hospitality, institutional ERP and service operations. Independently owned the Le’valor PMS frontend from initial development, maintained organization-specific staff/student ERP interfaces and delivered ticketing workflows. Hands-on full-stack experience with React, TypeScript, Node.js, Express and PostgreSQL through independent projects.",
  introduction: "I build React interfaces and full-stack web applications, drawing on professional experience in hospitality, ERP and business operations, with independent engineering work in TypeScript, Node.js and PostgreSQL.",
  narrative: [
    "I’m Muhammed Afsal TP, a developer based in Calicut, Kerala. I previously worked as a Frontend Developer at Bizforz from March 2025 to November 2026. My work focused on building practical React interfaces for hospitality, institutional ERP and service operations.",
    "After completing Higher Secondary Computer Science, I pursued Computer Engineering studies; that diploma qualification is pending. Project-based MERN training at Brototype developed my end-to-end web skills. At Bizforz, I brought those skills into production software and learned directly from the teams and clients who use it.",
    "In my independent work, I develop EkaVio, a multi-tenant operations platform built with React, TypeScript, Express and PostgreSQL. It brings together secure sessions, tenant boundaries and repeatable delivery practices in an independent full-stack project.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/afsify", description: "Code, projects & engineering work" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/afsify/", description: "Professional experience & connections" },
    { label: "Solo.to", href: "https://solo.to/afsify", description: "Find me elsewhere" },
  ],
} as const;

export const skillGroups = [
  { title: "Frontend", description: "Production UI, reusable components and connected workflows.", skills: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "HTML & CSS", "Vite"] },
  { title: "Backend & data", description: "Independent project work on APIs, data models and reliable system boundaries.", skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Socket.IO", "REST APIs", "Session auth & RBAC"] },
  { title: "Delivery & tooling", description: "From understanding the requirement to validating the release.", skills: ["Git & GitHub", "Docker Compose", "Postman", "Vercel", "Render", "UAT & testing", "Client collaboration"] },
] as const;

export const principles = [
  { title: "Understand the workflow.", text: "Requirement discussions, client demos and UAT help me understand what people need the software to do before refining how it looks." },
  { title: "Make complexity usable.", text: "I work on clear interfaces for operational details: approvals, attendance, tasks and the connections between them." },
  { title: "Think beyond the screen.", text: "API integration and production debugging inform my frontend work. EkaVio extends that thinking into authorization, persistence and deployment." },
] as const;
