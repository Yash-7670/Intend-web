import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";

type SiteFooterProps = {
  inverse?: boolean;
};

export function SiteFooter({ inverse = false }: SiteFooterProps) {
  return (
    <footer className={`site-footer page-gutter${inverse ? " site-footer--inverse" : ""}`}>
      <BrandMark inverse={inverse} />
      <p>Thoughtful hospitality. Distinctly India.</p>
      <Link className="site-footer__top focus-ring" href="#top">
        Back to top <ArrowUpRight aria-hidden="true" size={14} />
      </Link>
    </footer>
  );
}
