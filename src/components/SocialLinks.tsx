import { socials } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

type Props = { size?: "sm" | "lg"; withLabels?: boolean; className?: string };

/** GitHub + LinkedIn, used in the header, menu, and Contact. */
export function SocialLinks({ size = "sm", withLabels = false, className = "" }: Props) {
  const links = [
    { href: socials.github, label: "GitHub", Icon: GithubIcon },
    { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ];
  const icon = size === "lg" ? "size-5" : "size-4";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ href, label, Icon }) =>
        withLabels ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3 text-sm transition-all duration-300 hover:border-signal/50 hover:bg-signal/[0.06]"
          >
            <Icon className={icon} />
            {label}
            <span className="text-mist transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        ) : (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className="grid size-9 place-items-center rounded-full text-mist transition-colors duration-300 hover:bg-signal/[0.08] hover:text-ink"
          >
            <Icon className={icon} />
          </a>
        ),
      )}
    </div>
  );
}
