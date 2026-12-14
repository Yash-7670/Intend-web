import { CorporateExperience } from "@/components/corporate/corporate-experience";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/corporate",
  title: "Corporate Experience",
  description:
    "Discover luxury corporate hospitality by IntendIndiaExperiences: meetings, conferences, incentives, corporate events and summits.",
  image: "/images/homepage/corporate-gala.jpg",
  imageAlt: "A conference room beneath a sculptural timber ceiling",
});

export default function CorporatePage() {
  return <CorporateExperience />;
}
