import type { ReactNode } from "react";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import {
  celebrationsNavigation,
  corporateNavigation,
} from "@/config/site";

type Branch = "corporate" | "celebrations";

const branchDetails = {
  corporate: {
    name: "MICE · CORPORATE EVENTS",
    className: "branch-shell--corporate",
    links: corporateNavigation,
  },
  celebrations: {
    name: "WEDDINGS · PRIVATE CELEBRATIONS",
    className: "branch-shell--celebrations",
    links: celebrationsNavigation,
  },
} satisfies Record<
  Branch,
  { name: string; className: string; links: typeof corporateNavigation }
>;

export function BranchLayout({
  branch,
  children,
  className,
}: {
  branch: Branch;
  children: ReactNode;
  className?: string;
}) {
  const details = branchDetails[branch];
  const isCorporate = branch === "corporate";

  return (
    <div
      className={`branch-shell ${details.className}${className ? ` ${className}` : ""}`}
      id="top"
    >
      <SiteHeader inverse={isCorporate} links={details.links} />
      <div className="branch-shell__marker page-gutter">
        <span>{details.name}</span>
        <span aria-hidden="true">INDIA · WORLDWIDE</span>
      </div>
      {children}
      <SiteFooter inverse={isCorporate} />
    </div>
  );
}
