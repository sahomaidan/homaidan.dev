import type { Metadata } from "next";
import Heading from "@/components/Heading";
import ProjectTile from "@/components/ProjectTile";
import SiteFooter from "@/components/SiteFooter";
import { projects } from "@/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "All projects by Sarah Homaidan, newest first.",
};

export default function Projects() {
  return (
    <>
      <main id="main" className="hero">
        <div className="wrap section">
          <Heading as="h1" size="hero" title="Projects" accent="newest first" />
          <ul className="tiles">
            {projects.map((project) => (
              <ProjectTile key={project.slug} project={project} />
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
