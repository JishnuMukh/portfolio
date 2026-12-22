import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data/portfolio";
import { CaseStudyView } from "@/components/case/CaseStudyView";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? { title: `${project.title} — ${profile.name}`, description: project.tagline }
    : { title: profile.name };
}

/** A static export only has the pages listed in generateStaticParams. */
export const dynamicParams = false;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <CaseStudyView project={project} />
      <section className="px-5 pb-32 md:px-10">
        <div className="mx-auto max-w-[1600px] border-t border-line pt-14">
          <p className="label mb-4 text-mist">Next case study</p>
          <Link
            href={`/work/${next.slug}`}
            className="display glow group inline-flex items-baseline gap-5 text-[clamp(3rem,8vw,7rem)] transition-colors hover:text-signal"
          >
            {next.title}
            <span className="text-[0.5em] transition-transform duration-500 group-hover:translate-x-3">→</span>
          </Link>
          <div className="mt-10">
            <Link href="/#work" className="label text-mist transition-colors hover:text-ink">
              ← Back to all work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
