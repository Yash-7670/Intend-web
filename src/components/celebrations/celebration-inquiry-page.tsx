import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { CelebrationInquiryForm } from "@/components/celebrations/celebration-inquiry-form";
import styles from "./celebration-inquiry.module.css";

export function CelebrationInquiryPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <Link className={styles.backLink} href="/celebrations">
            <ArrowLeft aria-hidden="true" size={15} />
            <span>Return to celebrations</span>
          </Link>

          <Reveal className={styles.intro}>
            <p className={styles.eyebrow}>Weddings | Private celebrations</p>
            <h1 className={styles.title}>
              Your Vision.
              <br />
              <em>Our Art of Creating.</em>
            </h1>
            <p className={styles.supportingText}>
              Every extraordinary celebration begins with a vision. Share
              yours with us, and let us explore the possibilities together.
            </p>
          </Reveal>
          <Reveal
            className={styles.heroIndex}
            delay={0.12}
          >
            <span aria-hidden="true">
              A private conversation <span>—</span> 01
            </span>
          </Reveal>
        </div>
      </header>

      <section aria-labelledby="inquiry-heading" className={styles.formSection}>
        <Reveal className={styles.formIntro}>
          <p className={styles.formEyebrow}>Begin with the details</p>
          <h2 id="inquiry-heading">A thoughtful beginning.</h2>
          <p>
            Tell us what you have in mind. The details you share help us
            understand the occasion, the people and the place you are imagining.
          </p>
        </Reveal>
        <Reveal className={styles.formWrap} delay={0.1}>
          <CelebrationInquiryForm />
        </Reveal>
      </section>
    </main>
  );
}
