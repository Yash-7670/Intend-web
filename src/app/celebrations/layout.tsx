import type { ReactNode } from "react";
import { Bodoni_Moda } from "next/font/google";
import { BranchLayout } from "@/components/shared/branch-layout";

const editorial = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  preload: false,
});

export default function CelebrationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <BranchLayout branch="celebrations" className={editorial.variable}>
      {children}
    </BranchLayout>
  );
}
