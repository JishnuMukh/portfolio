import Image from "next/image";
import type { CaseStudy } from "@/data/portfolio";
import { asset } from "@/lib/asset";
import { BoardPreview } from "./BoardPreview";

/** A project's visual: the illustrative board, or real images of the app. */
export function ProjectPreview({ preview, limit }: { preview: CaseStudy["preview"]; limit?: number }) {
  if (preview.kind === "board") return <BoardPreview />;

  return (
    <div className="space-y-10">
      {preview.shots.slice(0, limit).map((s) => (
        <figure key={s.src}>
          <Image
            src={asset(s.src)}
            width={s.width}
            height={s.height}
            alt={s.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-2xl border border-line shadow-[0_40px_120px_-40px_rgba(60,82,121,0.6)]"
          />
          <figcaption className="label mt-4 text-[10px] text-mist/80">{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
