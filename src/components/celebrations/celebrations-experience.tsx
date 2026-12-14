import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { CinematicMedia } from "@/components/shared/cinematic-media";
import { experienceImages } from "@/config/experience-images";
import styles from "./celebrations-experience.module.css";

const services = [
  {
    number: "03",
    name: "Luxury Weddings",
    tagline: "An Affair of Timeless Elegance.",
    introduction:
      "A celebration shaped around two people, the loved ones who gather, and the details that make the day feel entirely their own.",
    image: experienceImages.celebrations.services.weddings,
  },
  {
    number: "04",
    name: "Destination Weddings",
    tagline: "Extraordinary Celebrations, Extraordinary Destinations.",
    introduction:
      "A sense of place woven through the welcome, the setting and the moments shared along the way.",
    image: experienceImages.celebrations.services.destinations,
  },
  {
    number: "05",
    name: "Private Celebrations",
    tagline: "Every Celebration Deserves a Story.",
    introduction:
      "Personal gatherings, thoughtfully considered around the people and stories at their heart.",
    image: experienceImages.celebrations.services.private,
  },
  {
    number: "06",
    name: "Grand Birthdays",
    tagline: "Celebrate Life in Extraordinary Ways.",
    introduction:
      "A milestone made meaningful through atmosphere, warmth and a sense of occasion.",
    image: experienceImages.celebrations.services.birthdays,
  },
  {
    number: "07",
    name: "Wedding Hospitality",
    tagline: "Every Guest. Every Detail. Every Moment.",
    introduction:
      "A considered welcome and a thoughtful rhythm, from the first arrival to the final farewell.",
    image: experienceImages.celebrations.services.hospitality,
  },
];

const celebrationPortfolioItems = experienceImages.celebrations.portfolio;

export function CelebrationsExperience() {
  return (
    <main className={styles.page}>
      <section aria-labelledby="celebrations-title" className={styles.hero}>
        <CinematicMedia className={styles.heroMedia} parallax>
          <Image
            alt={experienceImages.celebrations.hero.alt}
            className={styles.heroImage}
            fill
            preload
            sizes="100vw"
            src={experienceImages.celebrations.hero.src}
            style={{
              objectPosition: experienceImages.celebrations.hero.position,
            }}
          />
        </CinematicMedia>
        <div aria-hidden="true" className={styles.heroShade} />
        <div className={styles.heroContent}>
          <Reveal className={styles.heroCopy}>
            <p className={styles.eyebrow}>WEDDINGS | PRIVATE CELEBRATIONS</p>
            <h1 className={styles.heroTitle} id="celebrations-title">
              Where Moments
              <br />
              Become Legacies.
            </h1>
            <p className={styles.heroIntro}>
              An extraordinary approach to weddings and private celebrations,
              thoughtfully curated through exceptional hospitality, beautiful
              experiences and meticulous execution.
            </p>
          </Reveal>
          <div aria-hidden="true" className={styles.heroIndex}>
            <span>INTEND INDIA EXPERIENCES</span>
            <span>01 — 10</span>
          </div>
        </div>
        <span aria-hidden="true" className={styles.heroLine} />
      </section>

      <section
        aria-labelledby="celebrations-introduction"
        className={styles.introduction}
      >
        <Reveal className={styles.introductionLabel}>
          <p className={styles.eyebrow}>The art of gathering</p>
          <span aria-hidden="true" className={styles.sectionNumber}>
            02 / 10
          </span>
        </Reveal>
        <Reveal className={styles.introductionCopy} delay={0.12}>
          <h2
            className={styles.introductionTitle}
            id="celebrations-introduction"
          >
            A celebration, composed around what matters.
          </h2>
          <p>
            IntendIndiaExperiences brings luxury weddings and private
            celebrations together through thoughtful hospitality, considered
            settings and the feeling shared by everyone in the room.
          </p>
          <p>
            From a destination wedding to a private milestone, each gathering
            begins with the people, place and story at its heart.
          </p>
        </Reveal>
      </section>

      <div className={styles.services}>
        {services.map((service, index) => (
          <section
            aria-labelledby={`celebration-service-title-${service.number}`}
            className={`${styles.service} ${index % 2 === 1 ? styles.serviceReverse : ""} ${index % 2 === 0 ? styles.serviceDark : styles.serviceLight}`}
            id={`celebration-service-${service.number}`}
            key={service.number}
          >
            <Reveal className={styles.serviceVisual}>
              <Image
                alt={service.image.alt}
                className={styles.serviceImage}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 900px) 52vw, 56vw"
                src={service.image.src}
                style={{ objectPosition: service.image.position }}
              />
              <span aria-hidden="true" className={styles.visualFrame} />
              <span aria-hidden="true" className={styles.visualNumber}>
                {service.number}
              </span>
              <span aria-hidden="true" className={styles.visualCaption}>
                {service.name}
              </span>
            </Reveal>
            <Reveal className={styles.serviceCopy} delay={0.12}>
              <p className={styles.eyebrow}>
                <span>{service.number}</span>
                <span>{service.name}</span>
              </p>
              <h2
                className={styles.serviceTitle}
                id={`celebration-service-title-${service.number}`}
              >
                {service.tagline}
              </h2>
              <p className={styles.serviceIntro}>{service.introduction}</p>
              <span aria-hidden="true" className={styles.serviceRule} />
            </Reveal>
          </section>
        ))}
      </div>

      <section
        aria-labelledby="selected-celebrations"
        className={styles.portfolio}
      >
        <Reveal className={styles.portfolioHeader}>
          <div>
            <p className={styles.eyebrow}>08 / The visual archive</p>
            <h2 className={styles.portfolioTitle} id="selected-celebrations">
              Selected Celebrations
            </h2>
          </div>
          <p className={styles.portfolioIntro}>
            Temporary stock photography is illustrative and does not depict
            verified IntendIndiaExperiences celebrations.
          </p>
        </Reveal>
        <div className={styles.portfolioGrid}>
          {celebrationPortfolioItems.map((item) => (
            <Reveal className={styles.portfolioItem} key={item.number}>
              <figure className={styles.portfolioFigure}>
                <div className={styles.portfolioArt}>
                  <Image
                    alt={item.image.alt}
                    className={styles.portfolioImage}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1200px) 50vw, 34vw"
                    src={item.image.src}
                    style={{ objectPosition: item.image.position }}
                  />
                  <span aria-hidden="true" className={styles.portfolioIndex}>
                    {item.number} / 03
                  </span>
                </div>
                <figcaption className={styles.portfolioCaption}>
                  <span>{item.title}</span>
                  <ArrowUpRight aria-hidden="true" size={16} />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="celebrations-credibility"
        className={styles.credibility}
      >
        <Reveal className={styles.credibilityHeading}>
          <p className={styles.eyebrow}>09 / Experience & scale</p>
          <h2
            className={styles.credibilityTitle}
            id="celebrations-credibility"
          >
            An enduring sense of occasion.
          </h2>
        </Reveal>
        <div className={styles.credibilityFacts}>
          <Reveal className={styles.credibilityFact}>
            <span className={styles.factValue}>15+</span>
            <span className={styles.factLabel}>
              Years of industry experience.
            </span>
          </Reveal>
          <Reveal className={styles.credibilityFact} delay={0.12}>
            <span className={styles.factValue}>₹2.5 crore+</span>
            <span className={styles.factLabel}>
              Luxury celebrations with budgets exceeding ₹2.5 crore.
            </span>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="celebrations-inquiry"
        className={styles.inquiry}
      >
        <Reveal className={styles.inquiryContent}>
          <p className={styles.eyebrow}>10 / Begin with a vision</p>
          <h2 className={styles.inquiryTitle} id="celebrations-inquiry">
            Your Vision. Our Art of Creating.
          </h2>
          <Link className={styles.inquiryLink} href="/celebrations/inquiry">
            <span>Plan Your Celebration.</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </Reveal>
        <ArrowDownRight
          aria-hidden="true"
          className={styles.inquiryMark}
          size={44}
          strokeWidth={0.8}
        />
      </section>
    </main>
  );
}
