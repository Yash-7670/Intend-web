import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  inverse?: boolean;
  linked?: boolean;
};

export function BrandMark({
  inverse = false,
  linked = true,
}: BrandMarkProps) {
  const logo = (
    <Image
      alt={linked ? "" : "Intend India Experiences"}
      className="brand-mark__image"
      height={666}
      sizes="(max-width: 520px) 144px, (max-width: 760px) 176px, 240px"
      src={
        inverse
          ? "/images/logos/intend-india-experiences-on-dark.webp"
          : "/images/logos/intend-india-experiences-on-light.webp"
      }
      width={1600}
    />
  );

  if (!linked) {
    return <div className="brand-mark">{logo}</div>;
  }

  return (
    <Link
      aria-label="Intend India Experiences home"
      className="brand-mark focus-ring"
      href="/"
    >
      {logo}
    </Link>
  );
}
