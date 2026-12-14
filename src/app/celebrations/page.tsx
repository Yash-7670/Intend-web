import { CelebrationsExperience } from "@/components/celebrations/celebrations-experience";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/celebrations",
  title: "Weddings & Private Celebrations",
  description:
    "Discover luxury weddings, destination celebrations and private milestones with IntendIndiaExperiences.",
  image: "/images/homepage/destination-wedding.jpg",
  imageAlt: "A couple holding a bouquet in warm evening light",
});

export default function CelebrationsPage() {
  return <CelebrationsExperience />;
}
