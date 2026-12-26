import Link from "next/link";
import { projects } from "@/projects";
import type { Image, Point, Project, Tone } from "@/projects/types";
import Heading from "./Heading";
import { ArrowDown, ArrowLarge, ArrowOut } from "./icons";
import Prototype from "./Prototype";
import SectionNav from "./SectionNav";
import { Words } from "./Words";
import Zoom from "./Zoom";

/** The phone and the quote sit on a colour that is not the project's own. */
const partner: Record<Tone, Tone> = { blue: "red", red: "blue", cream: "blue" };

/** The template for every project. What it shows comes from src/projects/. */
export default function CaseStudy({ project }: { project: Project }) {
  const { challenge, research, design, testing, next, glance } = project;
  const following = projects[(projects.indexOf(project) + 1) % projects.length];
  const second = partner[project.tone];

  const parts: { id: string; title: string; part?: { accent: string; text: string[]; points?: Point[] }; below?: React.ReactNode }[] = [
    { id: "challenge", title: "Challenge", part: challenge },
    { id: "research", title: "Research", part: research, below: research?.stats && <Stats items={research.stats} /> },
    { id: "design", title: "Design", part: design, below: <Stage project={project} tone={second} /> },
    {
      id: "prototype",
      title: "Prototype",
      part: project.prototype ? { accent: "press it, it works", text: ["The real screens, working on this page. Follow the tour to see the parts that matter and why they are there, or press the screens yourself."] } : undefined,
      below: project.prototype && <Prototype prototype={project.prototype} title={project.title} kind={project.kind} cover={project.card.cover} />,
    },
    { id: "testing", title: "Testing", part: testing, below: testing?.image && <Browser title={project.title} image={testing.image} /> },
    { id: "next", title: "Next", part: next },
  ].filter((section) => section.part);

  return (
    <article>
      <div className={`case-top tone-${project.tone}`}>
        <div className="wrap case-top-inner">
          <div>
            <p className="case-crumb">
              <Link className="text-link" href="/#projects">
                All projects
              </Link>
            </p>
            <Heading as="h1" size="hero" title={project.title} accent={project.tagline} />
            <p className="lead">{project.description}</p>
            {project.prototype && (
              <a className={`button ${project.tone === "red" ? "button-cream" : "button-fill"}`} href="#prototype">
                Try the prototype
              </a>
            )}
          </div>
          <img {...project.card.cover} className="case-cover" />
          <dl className="facts">
            {project.origin && (
              <div className="fact-origin">
                <dt className="small">{project.field}</dt>
                <dd>{project.origin}</dd>
              </div>
            )}
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="small">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="wrap glance" aria-label="At a glance">
        <dl>
          {(
            [
              ["The need", glance.need],
              ["The approach", glance.approach],
              ["The result", glance.result],
            ] as Point[]
          ).map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <SectionNav sections={parts.map(({ id, title }) => ({ id, title }))} />

      {parts.map(({ id, title, part, below }, i) => (
        <div key={id}>
          <section id={id} className="case-part">
            <div className="wrap section">
              <div className="split">
                <div>
                  <p className="case-number" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <Heading title={title} accent={part!.accent} size="medium" />
                </div>
                <div>
                  <Body part={part!} />
                </div>
              </div>
              {below}
              {id === "design" && design.screens && (
                <ul className="screens">
                  {design.screens.map(({ title: name, accent, text, ...image }) => (
                    <li key={name} className="screen">
                      <Browser title={project.title} image={image} />
                      <div>
                        <Heading as="h3" title={name} accent={accent} size="small" />
                        <p className="lead">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
          {id === "research" && research?.quote && <Quote tone={second} {...research.quote} />}
        </div>
      ))}

      <Link href={`/projects/${following.slug}/`} className={`next-project tone-${following.tone}`}>
        <div className="wrap">
          <p>Next project</p>
          <p className="next-title">
            {following.title} <ArrowLarge />
          </p>
          <p className="next-tagline">{following.tagline}</p>
        </div>
      </Link>
    </article>
  );
}

function Body({ part }: { part: { text: string[]; points?: Point[] } }) {
  return (
    <>
      {part.text.map((text) => (
        <p key={text} className="lead">
          {text}
        </p>
      ))}
      {part.points && (
        <dl className="rows">
          {part.points.map(([title, text]) => (
            <div key={title} className="row">
              <dt className="row-title">{title}</dt>
              <dd className="lead">{text}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}

/** A desktop screen in a browser window. */
function Browser({ image, title }: { image: Image; title: string }) {
  return (
    <div className="browser">
      <p className="browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <b>{title}</b>
      </p>
      <Zoom image={image} />
    </div>
  );
}

/** The main screen with the phone in front of it. */
function Stage({ project, tone }: { project: Project; tone: Tone }) {
  const { screenshot, design, kind } = project;
  return (
    <div className={`stage tone-${tone}`}>
      {kind === "website" ? <Browser title={project.title} image={screenshot} /> : <Zoom image={screenshot} />}
      {design.phone && <Phone image={design.phone} />}
    </div>
  );
}

function Stats({ items }: { items: Point[] }) {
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

function Quote({ tone, who, text }: { tone: Tone; who: string; text: string }) {
  return (
    <section className={`tone-${tone}`}>
      <figure className="wrap section quote">
        <blockquote className="lit">
          <Words>{`“${text}”`}</Words>
        </blockquote>
        <figcaption>{who}</figcaption>
      </figure>
    </section>
  );
}

/** A tall export of the mobile screens that scrolls inside a phone. */
function Phone({ image }: { image: Image }) {
  return (
    <div className="phone-stage">
      <div className="phone" tabIndex={0} role="region" aria-label={`${image.alt}, scrollable`}>
        <img {...image} loading="lazy" />
      </div>
      <p className="phone-hint">
        <ArrowDown /> Scroll inside the phone
      </p>
    </div>
  );
}
