import Link from "next/link";
import { projects, type Project, type Tone } from "@/lib/content";
import Heading from "./Heading";
import { ArrowDown, ArrowLarge, ArrowOut } from "./icons";
import { Words } from "./Words";

type Image = { src: string; width: number; height: number; alt: string };

export function Picture({ image, border = false }: { image: Image; border?: boolean }) {
  return <img {...image} className={border ? "picture picture-border" : "picture"} loading="lazy" />;
}

/** Frame shared by every case study: title, facts and cover, then the story, then the next project. */
export function CaseStudy({ project, children }: { project: Project; children: React.ReactNode }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article>
      <div className={`case-top tone-${project.tone}`}>
        <div className="wrap case-top-inner">
          <p>{project.field}</p>
          <Heading as="h1" size="hero" title={project.title} accent={project.tagline} />
          <div className="case-intro">
            <div>
              <p className="lead">{project.description}</p>
              {project.prototype && (
                <a className="button button-fill" href={project.prototype} target="_blank" rel="noopener">
                  Open prototype
                  <ArrowOut />
                </a>
              )}
            </div>
            <dl className="facts">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt className="small">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img {...project.cover} className="picture" />
        </div>
      </div>
      {children}
      <Link href={`/projects/${next.slug}/`} className={`next-project tone-${next.tone}`}>
        <div className="wrap">
          <p>Next project</p>
          <p className="next-title">
            {next.title} <ArrowLarge />
          </p>
          <p className="next-tagline">{next.tagline}</p>
        </div>
      </Link>
    </article>
  );
}

type SectionProps = {
  title: string;
  accent: string;
  /** Under the heading, in the left column */
  aside?: React.ReactNode;
  /** The right column */
  children: React.ReactNode;
  /** Full width, under both columns */
  below?: React.ReactNode;
  line?: boolean;
  center?: boolean;
};

export function Section({ title, accent, aside, children, below, line, center }: SectionProps) {
  return (
    <section className={line ? "section-line" : undefined}>
      <div className="wrap section">
        <div className={`split${center ? " split-center" : ""}`}>
          <div>
            <Heading title={title} accent={accent} size="medium" />
            {aside}
          </div>
          <div>{children}</div>
        </div>
        {below}
      </div>
    </section>
  );
}

/** A screenshot beside a short text; `flip` puts the picture on the right. */
export function Feature({ image, title, accent, children, flip }: { image: Image; title: string; accent: string; children: React.ReactNode; flip?: boolean }) {
  return (
    <section className="wrap feature-section">
      <div className={`feature${flip ? " feature-flip" : ""}`}>
        <Picture image={image} border />
        <div>
          <Heading title={title} accent={accent} size="small" />
          <p className="lead">{children}</p>
        </div>
      </div>
    </section>
  );
}

export function Stats({ items }: { items: [figure: string, text: string][] }) {
  return (
    <ul className="stats">
      {items.map(([figure, text]) => (
        <li key={text}>
          <p className="stat-figure">{figure}</p>
          <p className="stat-text">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Rows({ items }: { items: [title: string, text: string][] }) {
  return (
    <dl className="rows">
      {items.map(([title, text]) => (
        <div key={title} className="row">
          <dt className="row-title">{title}</dt>
          <dd className="lead">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Quote({ tone, who, children }: { tone: Tone; who: string; children: string }) {
  return (
    <section className={`tone-${tone}`}>
      <figure className="wrap section quote">
        <blockquote className="lit">
          <Words>{`“${children}”`}</Words>
        </blockquote>
        <figcaption>{who}</figcaption>
      </figure>
    </section>
  );
}

/** A tall export of the mobile screens that scrolls inside a phone. */
export function Phone({ image, tone }: { image: Image; tone: Tone }) {
  return (
    <div className={`phone-stage tone-${tone}`}>
      <div className="phone" tabIndex={0} role="region" aria-label={`${image.alt}, scrollable`}>
        <img {...image} loading="lazy" />
      </div>
      <p className="phone-hint">
        <ArrowDown /> Scroll inside the phone
      </p>
    </div>
  );
}
