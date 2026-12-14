import { CelebrationInquiryPage } from "@/components/celebrations/celebration-inquiry-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  path: "/celebrations/inquiry",
  title: "Celebration Inquiry",
  description:
    "Share the first details of your wedding or private celebration with Intend India Experiences.",
  image: "/images/homepage/destination-wedding.jpg",
  imageAlt: "A couple holding a bouquet in warm evening light",
});

export default function CelebrationsInquiryPage() {
  return <CelebrationInquiryPage />;
}
