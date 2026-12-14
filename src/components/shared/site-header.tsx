import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import type { NavigationLink } from "@/types/site";

type SiteHeaderProps = {
  links: NavigationLink[];
  inverse?: boolean;
};

export function SiteHeader({ links, inverse = false }: SiteHeaderProps) {
  return (
    <header className={`site-header page-gutter${inverse ? " site-header--inverse" : ""}`}>
      <BrandMark inverse={inverse} />
      <nav aria-label="Main navigation" className="site-header__nav">
        {links.map((link, index) => (
          <Link
            className={`site-header__link focus-ring${index === links.length - 1 ? " site-header__link--accent" : ""}`}
            href={link.href}
            key={link.href}
          >
            <span>{link.label}</span>
            {index === links.length - 1 && <ArrowUpRight aria-hidden="true" size={14} />}
          </Link>
        ))}
      </nav>
    </header>
  );
}
