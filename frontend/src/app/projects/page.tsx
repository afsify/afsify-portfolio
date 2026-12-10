import { Container, PageHero } from "@/components/ui/primitives";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata("Projects", "Explore professional software, employer-delivered websites and independent full-stack projects by Muhammed Afsal TP, including EkaVio.", "/projects");
export default function Projects() {
  return <><PageHero label={`Selected projects / ${String(projects.length).padStart(2, "0")}`} title="Ideas, carried into code." description="Professional software and websites delivered through Bizforz, alongside independent engineering across business operations, learning, realtime communication and commerce." /><section className="section light-section projects-section"><Container><h2 className="sr-only">Project collection</h2><ProjectExplorer /></Container></section><ContactCTA /></>;
}
