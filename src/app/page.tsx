import { ExperienceSelector } from "@/components/homepage/experience-selector";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/",
  title: "The Extraordinary, Intentionally Experienced. | IntendIndiaExperiences",
  description:
    "Choose your experience: MICE and corporate events, or weddings and private celebrations.",
  image: "/images/homepage/corporate-gala.jpg",
  imageAlt: "An architectural conference setting beneath a timber ceiling",
});

export default function HomePage() {
  return <ExperienceSelector />;
}
