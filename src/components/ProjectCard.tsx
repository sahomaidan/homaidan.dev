import Link from "next/link";
import type { Project, Slug } from "@/lib/content";
import BahrainFortArt from "./art/BahrainFortArt";
import EasyPickArt from "./art/EasyPickArt";
import PausePointArt from "./art/PausePointArt";
import { ArrowRight } from "./icons";

const art: Record<Slug, () => React.ReactNode> = {
  easypick: EasyPickArt,
  "bahrain-fort": BahrainFortArt,
  "pause-point": PausePointArt,
};

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Art = art[project.slug];
  return (
    <article className={`card tone-${project.tone}`} style={{ "--i": index } as React.CSSProperties}>
      <div className="card-art">
        <Art />
      </div>
      <div className="card-body">
        <p className="small card-meta">{project.meta}</p>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-tagline">{project.tagline}</p>
        <p className="card-summary">{project.summary}</p>
        {/* The link stretches over the whole card (see .card-link::after). */}
        <Link href={`/projects/${project.slug}/`} className="card-link" aria-label={`Read the ${project.title} case study`}>
          Read case study <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
