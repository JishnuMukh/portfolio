import type { ProjectLink } from "@/data/portfolio";

/** Live site and code links for a project. Renders nothing if there are none. */
export function ProjectLinks({ title, links = [] }: { title: string; links?: ProjectLink[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${title} (opens in a new tab)`}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm transition-all duration-300 hover:border-signal/50 hover:bg-signal/[0.06]"
          >
            {label}
            <span className="text-mist transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
