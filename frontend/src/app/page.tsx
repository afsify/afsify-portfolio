import { ProfessionalWebsites } from "@/components/home/ProfessionalWebsites";
import { Hero } from "@/components/home/Hero";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Recognition } from "@/components/sections/Recognition";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Container, SectionHeading, TextLink } from "@/components/ui/primitives";
import { independentProjects, professionalSoftware, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Frontend & Full Stack Developer", "Muhammed Afsal TP — Frontend and Full Stack Developer in Calicut, Kerala. Explore professional React experience, Le’valor PMS, Connect ERP and independent full-stack engineering.", "/");
export default function Home() {
  return <><Hero />
    <section id="selected-work" aria-label="Featured Professional Software" className="section light-section software-feature"><Container>
      <SectionHeading label="Professional experience" title="Featured Professional Software" />
      <div className="project-grid">{professionalSoftware.map((project) =>
        <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />
      )}</div>
    </Container></section>
    <section className="section light-section"><Container><SectionHeading title="Thought through. Built out." label="Selected work" number="01"><TextLink href="/projects">All projects <span className="link-count">{String(projects.length).padStart(2, "0")}</span></TextLink></SectionHeading><FeaturedProject /><div className="project-grid home-projects">{independentProjects.filter((project) => ["boxlist-scheduler", "codisify"].includes(project.slug)).map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}</div></Container></section><ProfessionalWebsites /><ExperiencePreview /><Recognition preview /><WorkWithMe /><ContactCTA /></>;
}
