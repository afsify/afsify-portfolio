import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageSquare, ShoppingBag, LayoutDashboard, GitBranch, Building2, House, Hotel, CalendarCheck } from "lucide-react";
import type { Project } from "@/data/projects";
import { ExternalLink, TechStack } from "@/components/ui/primitives";

const projectIcons = { "levalor-pms": Hotel, "connect-erp": LayoutDashboard, "boxlist-scheduler": CalendarCheck, codisify: BookOpen, chateph: MessageSquare, afssian: ShoppingBag, taskent: LayoutDashboard, ekavio: GitBranch, levalor: Hotel, "home-at-paris": House, bizforz: Building2 };
export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const Icon = projectIcons[project.slug as keyof typeof projectIcons] ?? GitBranch;
  return <article id={project.slug} className={`project-card project-${project.slug}${project.ownership === "professional" ? " light-section" : ""}`}>
    <div className="project-card-top"><span className="project-symbol"><Icon size={27} strokeWidth={1.5} aria-hidden="true" /></span><span className="project-index">{String(index + 1).padStart(2, "0")}</span></div>
    <div className="project-meta"><span>{project.ownership === "professional" ? project.sector : project.category}</span><span>{project.status}</span></div>
    <h3>{project.detail ? <Link href={`/projects/${project.slug}`}>{project.title}</Link> : project.title}</h3>
    <p>{project.summary}</p>
    {project.ownership === "professional" && <div className="project-attribution"><p>{project.detail?.role}</p><p>Delivered through {project.employer}</p>{project.kind === "website" && <span>{project.location}</span>}</div>}
    {project.stack.length > 0 && <TechStack stack={project.stack} compact />}
    <div className="project-actions">{project.detail && <Link href={`/projects/${project.slug}`} className="text-link">{project.ownership === "professional" ? "Read case study" : "Explore project"}<span className="sr-only"> — {project.title}</span> <ArrowUpRight size={17} aria-hidden="true" /></Link>}{project.github && <ExternalLink href={project.github}>GitHub</ExternalLink>}{project.live && <ExternalLink href={project.live.url}>{project.live.label || "Live demo"}<span className="sr-only"> — {project.title}</span></ExternalLink>}</div>
  </article>;
}
