import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/shared/motion-provider";
import { SITE_NAME, siteUrl } from "@/config/seo";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const heading = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const body = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: `${SITE_NAME} | The Extraordinary, Intentionally Experienced.`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Considered corporate gatherings and private celebrations, shaped with a distinctly Indian sense of hospitality.",
  applicationName: SITE_NAME,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${heading.variable} ${body.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
