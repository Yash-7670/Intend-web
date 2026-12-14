import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { Reveal } from "@/components/shared/reveal";
import type { ExperienceContent } from "@/types/site";

export function InquiryPage({
  experience,
  kind,
}: {
  experience: ExperienceContent;
  kind: "corporate" | "celebration";
}) {
  const isCorporate = kind === "corporate";

  return (
    <main className="inquiry-page page-gutter" id="top">
      <Link className="back-link focus-ring" href={isCorporate ? "/corporate" : "/celebrations"}>
        <ArrowLeft aria-hidden="true" size={15} />
        <span>Back to {experience.shortName.toLowerCase()}</span>
      </Link>
      <div className="inquiry-page__intro">
        <Reveal>
          <p className="eyebrow">{isCorporate ? "A corporate conversation" : "A celebration begins here"}</p>
          <h1 className="display-heading">
            {isCorporate ? (
              <>
                Start with
                <br />
                <em>the why.</em>
              </>
            ) : (
              <>
                Tell us what
                <br />
                <em>you’re dreaming of.</em>
              </>
            )}
          </h1>
          <p>
            {isCorporate
              ? "Share a few first thoughts. We’ll use them to shape a more considered conversation about your gathering."
              : "Every celebration has its own character. Share what matters to you, and we’ll take it from there."}
          </p>
        </Reveal>
        <Reveal className="inquiry-page__aside" delay={0.1}>
          <span className="inquiry-page__aside-index">01 / FIRST NOTES</span>
          <span className="display-heading">
            {isCorporate ? "Purpose, people, place." : "People, place, feeling."}
          </span>
        </Reveal>
      </div>
      <Reveal className="inquiry-page__form" delay={0.16}>
        <InquiryForm kind={kind} />
      </Reveal>
    </main>
  );
}
