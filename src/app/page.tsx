import Link from "next/link";
import ExperienceList from "@/components/ExperienceList";
import Ghost from "@/components/Ghost";
import Heading from "@/components/Heading";
import { ArrowRight } from "@/components/icons";
import Intro from "@/components/Intro";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import SiteFooter from "@/components/SiteFooter";
import { Letters } from "@/components/Words";
import { links } from "@/lib/content";
import { HOME_PROJECTS, projects } from "@/projects";

export default function Home() {
  return (
    <>
      <Intro />
      <main id="main">
        <section className="hero">
          <Ghost word="Portfolio" rows={2} />
          <div className="wrap hero-text hero-name">
            <Heading
              as="h1"
              size="hero"
              title={
                <>
                  <Letters>Sarah</Letters> <br />
                  <Letters>Homaidan</Letters>
                </>
              }
              accent={<>Software Engineer and UX&nbsp;Designer</>}
            />
            <div>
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
          </div>
        </section>

        <Marquee />

        <section id="projects" className="wrap section">
          <div className="section-top">
            <Heading title="Selected" accent="Case Studies" />
            <Link className="button button-line button-arrow" href="/projects/">
              View all projects <ArrowRight />
            </Link>
          </div>
          <div className="cards">
            {projects.slice(0, HOME_PROJECTS).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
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
