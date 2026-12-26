import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import SiteFooter from "@/components/SiteFooter";
import { projects, type Slug } from "@/lib/content";
import BahrainFort from "@/projects/BahrainFort";
import EasyPick from "@/projects/EasyPick";
import PausePoint from "@/projects/PausePoint";

const stories: Record<Slug, () => React.ReactNode> = {
  easypick: EasyPick,
  "bahrain-fort": BahrainFort,
  "pause-point": PausePoint,
};

type Props = { params: Promise<{ slug: Slug }> };

// Only these pages exist; anything else is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  return { title: `${project.title} case study`, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params);
  const Story = stories[project.slug];
  return (
    <>
      <main id="main">
        <CaseStudy project={project}>
          <Story />
        </CaseStudy>
      </main>
      <SiteFooter />
    </>
  );
}
