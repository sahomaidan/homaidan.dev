import Link from "next/link";
import ExperienceList from "@/components/ExperienceList";
import Ghost from "@/components/Ghost";
import Heading from "@/components/Heading";
import HeroMark from "@/components/HeroMark";
import ProjectCard from "@/components/ProjectCard";
import SiteFooter from "@/components/SiteFooter";
import { links, projects } from "@/lib/content";

export default function Home() {
  const [first, ...rest] = projects;
  return (
    <>
      <main id="main">
        <section className="hero">
          <Ghost word="Portfolio" rows={2} />
          <div className="wrap hero-grid">
            <div>
              <Heading
                as="h1"
                size="hero"
                title={
                  <>
                    Sarah
                    <br />
                    Homaidan
                  </>
                }
                accent={<>Software Engineer and UX&nbsp;Designer</>}
              />
              <p className="lead hero-lead">
                Curiosity drives me to explore, understand, and create. I study how people think, discover what technology can make
                possible, and build software that brings ideas to life.
              </p>
              <div className="actions">
                <a className="button button-fill" href="#projects">
                  View projects
                </a>
                <a className="button button-line" href={links.cv}>
                  Download CV
                </a>
              </div>
            </div>
            <HeroMark />
          </div>
        </section>

        <section id="projects" className="wrap section">
          <Heading title="Selected" accent="Case Studies" />
          <div className="cards">
            <ProjectCard project={first} wide />
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <section id="about" className="section-line">
          <div className="wrap section split">
            <div>
              <Heading title="About me" accent="and my experience" />
              <p className="lead">
                I’m a Software Engineering graduate working toward a career as a Full-Stack Developer, with a foundation in UX Design
                and a growing interest in AI Engineering.
              </p>
              <p className="lead">
                I’m naturally drawn to understanding people and the experiences that shape how they think. I approach my work with
                empathy, curiosity and careful thinking, and I don’t easily give up.
              </p>
              <div className="actions">
                <Link className="button button-line" href="/about/">
                  More about me
                </Link>
                <a className="button button-line" href={links.cv}>
                  Download CV
                </a>
              </div>
            </div>
            <div className="align-end">
              <ExperienceList />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter invite />
    </>
  );
}
