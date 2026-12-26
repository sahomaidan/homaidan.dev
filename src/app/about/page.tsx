import type { Metadata } from "next";
import DesignProcess from "@/components/DesignProcess";
import ExperienceList from "@/components/ExperienceList";
import Ghost from "@/components/Ghost";
import Heading from "@/components/Heading";
import SiteFooter from "@/components/SiteFooter";
import SkillCard from "@/components/SkillCard";
import { Words } from "@/components/Words";
import { links, profile, skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Who Sarah Homaidan is, what she does from research to code, and where she has worked and studied.",
};

export default function About() {
  return (
    <>
      <main id="main">
        <section className="hero">
          <Ghost word="About" />
          <div className="wrap hero-text hero-split">
            <Heading as="h1" size="hero" title="About me" accent="I design it, then I build it" />
            <div>
              <p className="lead">
                I’m a Software Engineering graduate with a growing foundation in UX Design. I’m working toward a career as a
                Full-Stack Developer, with a growing interest in AI Engineering, building complete, intelligent applications that are
                technically strong and centered around the people who use them.
              </p>
              <div className="actions">
                <a className="button button-fill" href={links.cv}>
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="tone-red">
          <div className="wrap section split">
            <Heading title="People" accent="before screens" />
            <div>
              <p className="lead lit">
                <Words>{"I believe in honesty, respect, fairness and taking responsibility for my actions. I approach things with empathy, curiosity and careful thinking, and I’m naturally drawn to understanding people and what shapes the way they see the world."}</Words>
              </p>
              <p className="lead lit">
                <Words>{"I’m persistent, I learn from every experience, even the difficult ones, and my goal is to keep growing and create work I can genuinely be proud of."}</Words>
              </p>
            </div>
          </div>
        </section>

        <section className="wrap section">
          <Heading title="How I work" accent="as a designer, step by step" />
          <DesignProcess />
        </section>

        <section className="section-line">
          <div className="wrap section">
            <Heading title="What I do" accent="from research to code" />
            <ul className="skills">
              {skills.map((skill) => (
                <SkillCard key={skill.title} skill={skill} />
              ))}
            </ul>
            <dl className="profile">
              {profile.map((p) => (
                <div key={p.label}>
                  <dt className="small">{p.label}</dt>
                  <dd className="lead">{p.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section-line">
          <div className="wrap section">
            <Heading title="Experience" accent="matters" />
            <ExperienceList detailed />
          </div>
        </section>
      </main>
      <SiteFooter invite />
    </>
  );
}
