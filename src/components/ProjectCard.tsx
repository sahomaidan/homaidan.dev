import Link from "next/link";
import type { Project } from "@/projects/types";
import { ArrowRight } from "./icons";

/** The same card for every project: device on the left, words on the right. */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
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
        <p className="small card-meta">{project.card.meta}</p>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-tagline">{project.tagline}</p>
        {project.card.numbers ? (
          <ul className="card-numbers">
            {project.card.numbers.map(([number, label]) => (
              <li key={label}>
                <b>{number}</b> {label}
              </li>
            ))}
          </ul>
        ) : (
          <p className="card-summary">{project.card.summary}</p>
        )}
        {/* The link stretches over the whole card (see .card-link::after). */}
        <Link href={`/projects/${project.slug}/`} className="card-link" aria-label={`Read the ${project.title} case study`}>
          Read case study <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
