import type { ReactNode } from "react";
import { BranchLayout } from "@/components/shared/branch-layout";

export default function CorporateLayout({ children }: { children: ReactNode }) {
  return <BranchLayout branch="corporate">{children}</BranchLayout>;
}
