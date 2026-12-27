import Link from "next/link";
import { projectName } from "@/projects";
import type { Project } from "@/projects/types";
import { ArrowRight } from "./icons";

/** A project on the page of all projects: its cover, and its name under it. */
export default function ProjectTile({ project }: { project: Project }) {
  return (
    <li>
      <Link href={`/projects/${project.slug}/`} className={`tile tone-${project.tone}`}>
        <img {...project.card.cover} alt="" className="tile-cover" />
        <h2 className="tile-title">
          {projectName(project)}
          <ArrowRight />
        </h2>
      </Link>
    </li>
  );
}
