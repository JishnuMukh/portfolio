import Link from "next/link";
import { navLinks, profile } from "@/data/portfolio";
import { site } from "@/data/content";
import { Year } from "@/components/ui/Year";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="label text-mist">
          © <Year /> {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="label text-mist transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="label text-mist">Signal from noise</p>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1600px] flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-mist">
        <p>Built for IS117 at NJIT.</p>
        {[
          ["/resume/", "Résumé (web page)"],
          ["/layout-a/", "Earlier Layout A"],
          ["/layout-b/", "Earlier Layout B"],
        ].map(([href, label]) => (
          <Link key={href} href={href} className="underline decoration-line underline-offset-4 hover:text-ink">
            {label}
          </Link>
        ))}
        <a href={site.repos.portfolio} className="underline decoration-line underline-offset-4 hover:text-ink">
          Source code
        </a>
      </div>
    </footer>
  );
}
