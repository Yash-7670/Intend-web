import Link from "next/link";

type BrandMarkProps = {
  inverse?: boolean;
  linked?: boolean;
};

export function BrandMark({
  inverse = false,
  linked = true,
}: BrandMarkProps) {
  const className = `brand-mark${inverse ? " brand-mark--inverse" : ""}`;
  const mark = (
    <>
      <span className="brand-mark__symbol" aria-hidden="true">
        I
      </span>
      <span className="brand-mark__wording">
        <span>INTEND INDIA</span>
        <span>EXPERIENCES</span>
      </span>
    </>
  );

  if (!linked) {
    return (
      <div className={className}>
        {mark}
      </div>
    );
  }

  return (
    <Link
      aria-label="Intend India Experiences home"
      className={`${className} focus-ring`}
      href="/"
    >
      {mark}
    </Link>
  );
}
