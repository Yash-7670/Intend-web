import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import type { ExperienceContent } from "@/types/site";

export function ExperienceLanding({
  experience,
}: {
  experience: ExperienceContent;
}) {
  return (
    <main className="experience-page" id="top">
      <section className="experience-hero page-gutter">
        <div className="experience-hero__copy">
          <Reveal>
            <p className="eyebrow">{experience.eyebrow}</p>
            <h1 className="display-heading experience-hero__title">
              {experience.title}
            </h1>
            <p className="experience-hero__intro">{experience.introduction}</p>
            <Link className="text-link focus-ring" href={experience.inquiryHref}>
              <span>{experience.inquiryLabel}</span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </Reveal>
          <div className="experience-hero__index" aria-hidden="true">
            <span>INTEND INDIA</span>
            <span>EXPERIENCES / {experience.shortName.toUpperCase()}</span>
          </div>
        </div>
        <Reveal className="experience-hero__visual" delay={0.12}>
          <Image
            alt={experience.imageAlt}
            className="experience-hero__image"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 54vw"
            src={experience.image}
          />
          <span className="experience-hero__visual-caption">
            <span>INTEND INDIA EXPERIENCES</span>
            <span>01 — 03</span>
          </span>
        </Reveal>
      </section>

      <section className="experience-note page-gutter">
        <Reveal>
          <p className="eyebrow">The point of gathering</p>
          <h2 className="display-heading">{experience.chapter}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <ul className="experience-details">
            {experience.details.map((detail, index) => (
              <li key={detail}>
                <span className="experience-details__number">
                  0{index + 1}
                </span>
                <span>{detail}</span>
                <ArrowDownRight aria-hidden="true" size={15} />
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="experience-cta page-gutter">
        <Reveal className="experience-cta__inner">
          <div>
            <p className="eyebrow">A good place to begin</p>
            <h2 className="display-heading">
              Tell us what
              <br />
              brings you together.
            </h2>
          </div>
          <Link className="round-link focus-ring" href={experience.inquiryHref}>
            <span>{experience.inquiryLabel}</span>
            <ArrowUpRight aria-hidden="true" size={19} />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
