import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { CinematicMedia } from "@/components/shared/cinematic-media";
import { experienceImages } from "@/config/experience-images";
import styles from "./corporate-experience.module.css";

const services = [
  {
    number: "03",
    name: "Meetings & Conferences",
    tagline: "Where Ideas Shape the Future.",
    introduction:
      "Thoughtful settings for conversation, clarity and the ideas that move a gathering forward.",
    image: experienceImages.corporate.services.meetings,
  },
  {
    number: "04",
    name: "Incentives & Experiences",
    tagline: "Reward Beyond Expectations.",
    introduction:
      "Experiences shaped around the people they bring together and the moment they celebrate.",
    image: experienceImages.corporate.services.incentives,
  },
  {
    number: "05",
    name: "Corporate Events",
    tagline: "Every Detail. Exceptional Impact.",
    introduction:
      "Considered occasions for the milestones, messages and moments that matter.",
    image: experienceImages.corporate.services.events,
  },
  {
    number: "06",
    name: "Exhibitions & Summits",
    tagline: "Creating Spaces for Possibilities.",
    introduction:
      "A clear sense of place for ideas to be shared, explored and brought to life.",
    image: experienceImages.corporate.services.exhibitions,
  },
  {
    number: "07",
    name: "Corporate Hospitality",
    tagline: "Hospitality Without Compromise.",
    introduction:
      "A thoughtful welcome and considered details, from arrival through to farewell.",
    image: experienceImages.corporate.services.hospitality,
  },
];

const portfolioItems = experienceImages.corporate.portfolio;

export function CorporateExperience() {
  return (
    <main className={styles.page}>
      <section aria-labelledby="corporate-title" className={styles.hero}>
        <CinematicMedia className={styles.heroMedia} parallax>
          <Image
            alt={experienceImages.corporate.hero.alt}
            className={styles.heroImage}
            fill
            preload
            sizes="100vw"
            src={experienceImages.corporate.hero.src}
            style={{
              objectPosition: experienceImages.corporate.hero.position,
            }}
          />
        </CinematicMedia>
        <div aria-hidden="true" className={styles.heroShade} />
        <div className={styles.heroContent}>
          <Reveal>
            <p className={styles.eyebrow}>MICE | CORPORATE EVENTS</p>
            <h1 className={styles.heroTitle} id="corporate-title">
              Where Business
              <br />
              Meets
              <br className={styles.heroMobileBreak} />
              {" "}Extraordinary.
            </h1>
            <p className={styles.heroIntro}>
              Creating exceptional corporate experiences through world-class
              hospitality, strategic planning and seamless execution.
            </p>
          </Reveal>
          <div aria-hidden="true" className={styles.heroIndex}>
            <span>INTEND INDIA EXPERIENCES</span>
            <span>01 — 10</span>
          </div>
        </div>
        <span aria-hidden="true" className={styles.heroRule} />
      </section>

      <section
        aria-labelledby="corporate-introduction"
        className={styles.introduction}
        id="introduction"
      >
        <Reveal className={styles.introductionLabel}>
          <p className={styles.eyebrow}>An established partner</p>
          <span aria-hidden="true" className={styles.sectionNumber}>
            02 / 10
          </span>
        </Reveal>
        <Reveal className={styles.introductionCopy} delay={0.1}>
          <h2 className={styles.introductionTitle} id="corporate-introduction">
            Luxury corporate hospitality, grounded in experience.
          </h2>
          <p>
            IntendIndiaExperiences is an established luxury corporate
            hospitality partner with 15+ years of industry experience.
          </p>
        </Reveal>
      </section>

      <div className={styles.services}>
        {services.map((service, index) => (
          <section
            aria-labelledby={`service-title-${service.number}`}
            className={`${styles.service} ${index % 2 === 1 ? styles.serviceReverse : ""} ${index % 2 === 0 ? styles.serviceDark : styles.serviceLight}`}
            id={`service-${service.number}`}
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
              <span aria-hidden="true" className={styles.visualIndex}>
                {service.number}
              </span>
              <span className={styles.visualCaption}>{service.name}</span>
            </Reveal>
            <Reveal className={styles.serviceCopy} delay={0.1}>
              <p className={styles.eyebrow}>
                <span>{service.number}</span>
                <span>{service.name}</span>
              </p>
              <h2
                className={styles.serviceTitle}
                id={`service-title-${service.number}`}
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
        aria-labelledby="corporate-portfolio"
        className={styles.portfolio}
        id="portfolio"
      >
        <Reveal className={styles.portfolioHeader}>
          <div>
            <p className={styles.eyebrow}>08 / Selected portfolio</p>
            <h2 className={styles.portfolioTitle} id="corporate-portfolio">
              A space for the work.
            </h2>
          </div>
          <p className={styles.portfolioIntro}>
            Temporary stock photography is illustrative and does not depict
            verified IntendIndiaExperiences projects.
          </p>
        </Reveal>
        <div className={styles.portfolioGrid}>
          {portfolioItems.map((item) => (
            <Reveal className={styles.portfolioItem} key={item.number}>
              <figure className={styles.portfolioFigure}>
                <div
                  className={styles.portfolioArt}
                >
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
        aria-labelledby="corporate-credibility"
        className={styles.credibility}
        id="credibility"
      >
        <Reveal className={styles.credibilityHeading}>
          <p className={styles.eyebrow}>09 / Experience & scale</p>
          <h2 className={styles.credibilityTitle} id="corporate-credibility">
            Experience, with perspective.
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
            <span className={styles.factValue}>₹2 crore+</span>
            <span className={styles.factLabel}>
              Corporate events with budgets exceeding ₹2 crore.
            </span>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="corporate-inquiry" className={styles.inquiry}>
        <Reveal className={styles.inquiryContent}>
          <p className={styles.eyebrow}>10 / Begin a conversation</p>
          <h2 className={styles.inquiryTitle} id="corporate-inquiry">
            Let&apos;s Create Something Exceptional.
          </h2>
          <Link className={styles.inquiryLink} href="/corporate/inquiry">
            <span>Plan Your Corporate Experience.</span>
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
