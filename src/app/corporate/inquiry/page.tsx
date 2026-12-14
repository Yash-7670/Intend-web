import { CorporateInquiryPage as CorporateInquiryView } from "@/components/corporate/corporate-inquiry-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/corporate/inquiry",
  title: "Corporate Inquiry",
  description:
    "Tell IntendIndiaExperiences about your corporate event vision, destination and objectives.",
  image: "/images/homepage/corporate-gala.jpg",
  imageAlt: "A conference room beneath a sculptural timber ceiling",
});

export default function CorporateInquiryPage() {
  return <CorporateInquiryView />;
}
