import Link from "next/link";
import type { Project } from "@/projects/types";
import { ArrowRight } from "./icons";

/** The same card for every project: device on the left, words on the right. */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const name = `${project.title} ${project.kind === "app" ? "application" : "website"}`;
  return (
    <article className={`card tone-${project.tone}`} style={{ "--i": index } as React.CSSProperties}>
      <div className="card-art">
        <p className="card-word" aria-hidden="true">
          {`${project.title} ${project.title} `}
          <br />
          {`${project.title} ${project.title} `}
        </p>
        <img {...project.card.cover} className="card-cover" />
      </div>
      <div className="card-body">
        <h3 className="card-title">
          {name.split(" ").map((word) => (
            <span key={word}>{word} </span>
          ))}
        </h3>
        {/* The link stretches over the whole card (see .card-link::after). */}
        <Link href={`/projects/${project.slug}/`} className="card-link" aria-label={`Read the ${project.title} case study`}>
          Read case study <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
