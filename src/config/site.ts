import type { ExperienceContent, NavigationLink } from "@/types/site";

export const corporateContent: ExperienceContent = {
  name: "Corporate Experience",
  shortName: "Corporate",
  eyebrow: "MICE · CORPORATE EVENTS",
  title: "Gather with purpose. Leave a lasting impression.",
  introduction:
    "Leadership forums, incentive journeys and brand gatherings, shaped around the people in the room and the reason they came together.",
  image: "/images/corporate/boardroom-at-dusk.svg",
  imageAlt: "An abstracted, warmly lit event space at dusk",
  chapter: "A sense of occasion, built around your ambition.",
  details: [
    "Leadership gatherings with a clear point of view",
    "Incentive journeys designed to reward and reconnect",
    "Brand moments that feel considered, not staged",
  ],
  inquiryHref: "/corporate/inquiry",
  inquiryLabel: "Plan a corporate gathering",
};

export const celebrationsContent: ExperienceContent = {
  name: "Celebrations Experience",
  shortName: "Celebrations",
  eyebrow: "WEDDINGS · PRIVATE CELEBRATIONS",
  title: "A celebration should feel like yours, from the very first detail.",
  introduction:
    "Intimate ceremonies and multi-day celebrations, thoughtfully brought together with warmth, a sense of place and room for the unexpected.",
  image: "/images/celebrations/garden-at-first-light.svg",
  imageAlt: "An abstract garden arch with soft evening light",
  chapter: "The feeling comes first. Everything else follows.",
  details: [
    "Wedding weekends with a rhythm all their own",
    "Private celebrations shaped around your people",
    "A sense of place woven through every gathering",
  ],
  inquiryHref: "/celebrations/inquiry",
  inquiryLabel: "Begin a celebration enquiry",
};

export const corporateNavigation: NavigationLink[] = [
  { href: "/corporate", label: "The experience" },
  { href: "/corporate/inquiry", label: "Make an enquiry" },
];

export const celebrationsNavigation: NavigationLink[] = [
  { href: "/celebrations", label: "The experience" },
  { href: "/celebrations/inquiry", label: "Begin an enquiry" },
];
