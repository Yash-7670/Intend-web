import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CorporateInquiryForm } from "@/components/corporate/corporate-inquiry-form";
import { Reveal } from "@/components/shared/reveal";
import styles from "./corporate-inquiry.module.css";

export function CorporateInquiryPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <Link className={styles.backLink} href="/corporate">
          <ArrowLeft aria-hidden="true" size={15} />
          <span>Return to the corporate experience</span>
        </Link>

        <section aria-labelledby="corporate-inquiry-title" className={styles.intro}>
          <Reveal className={styles.introCopy}>
            <p className={styles.eyebrow}>MICE | CORPORATE EVENTS</p>
            <h1 className={styles.title} id="corporate-inquiry-title">
              Let&apos;s Create Something <em>Exceptional.</em>
            </h1>
            <p className={styles.supportingText}>
              Tell us about your vision. Our team will help shape an exceptional
              corporate experience around your objectives.
            </p>
          </Reveal>
          <Reveal className={styles.introAside} delay={0.12}>
            <span className={styles.asideIndex}>A THOUGHTFUL FIRST STEP</span>
            <span className={styles.asideCopy}>
              The details that help us understand your gathering.
            </span>
          </Reveal>
        </section>

        <section
          aria-labelledby="corporate-form-title"
          className={styles.formSection}
        >
          <Reveal className={styles.formHeading}>
            <p className={styles.eyebrow}>Your event</p>
            <h2 id="corporate-form-title">A few first details.</h2>
            <p>
              Share what you know so far. You can include any additional
              requirements below.
            </p>
          </Reveal>
          <Reveal className={styles.formWrap} delay={0.12}>
            <CorporateInquiryForm />
          </Reveal>
        </section>
      </div>
    </main>
  );
}
