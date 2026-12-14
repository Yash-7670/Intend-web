import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { CinematicMedia } from "@/components/shared/cinematic-media";
import { Reveal } from "@/components/shared/reveal";

type Experience = {
  id: "corporate" | "celebrations";
  href: string;
  category: string;
  tagline: string;
  action: string;
  image: string;
  imageAlt: string;
};

const experiences: Experience[] = [
  {
    id: "corporate",
    href: "/corporate",
    category: "MICE | CORPORATE EVENTS",
    tagline: "Where Business Meets Extraordinary.",
    action: "Explore Corporate",
    image: "/images/homepage/corporate-gala.jpg",
    imageAlt: "",
  },
  {
    id: "celebrations",
    href: "/celebrations",
    category: "WEDDINGS | PRIVATE CELEBRATIONS",
    tagline: "Where Extraordinary Moments Become Timeless.",
    action: "Explore Celebrations",
    image: "/images/homepage/destination-wedding.jpg",
    imageAlt: "",
  },
];

export function ExperienceSelector() {
  return (
    <main className="cinematic-home" id="top">
      <header className="cinematic-home__header">
        <BrandMark inverse linked={false} />
        <h1 className="cinematic-home__tagline">
          The Extraordinary,
          <br />
          Intentionally Experienced.
        </h1>
      </header>

      <section
        aria-label="Choose your experience"
        className="cinematic-split"
      >
        <h2 className="sr-only">Choose your hospitality experience</h2>
        {experiences.map((experience, index) => (
          <Link
            aria-label={`${experience.category}: ${experience.tagline} ${experience.action}`}
            className={`experience-panel experience-panel--${experience.id} focus-ring`}
            href={experience.href}
            key={experience.id}
          >
            <CinematicMedia
              className="experience-panel__media"
              parallax
            >
              <Image
                alt={experience.imageAlt}
                className="experience-panel__image"
                fill
                loading="eager"
                sizes="(max-width: 760px) calc(100vw - 2rem), (max-width: 960px) 46vw, 45vw"
                src={experience.image}
              />
            </CinematicMedia>
            <span className="experience-panel__shade" aria-hidden="true" />
            <Reveal
              className="experience-panel__content"
              delay={index * 0.1}
            >
              <span className="experience-panel__category">
                {experience.category}
              </span>
              <h2 className="experience-panel__tagline">
                {experience.tagline}
              </h2>
              <span className="experience-panel__action">
                <span>{experience.action}</span>
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
              </span>
            </Reveal>
            <span className="experience-panel__index" aria-hidden="true">
              0{index + 1} <span /> 02
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
