import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  size?: "header" | "footer";
  className?: string;
};

/** The logo artwork is cut out from black, so it is only used on dark backgrounds. */
export function PlusProductionLogo({ size = "header", className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`logo logo--${size} ${className}`.trim()}
      aria-label="PLUS PRODUCTION, home"
    >
      <Image
        src="/media/logo.png"
        alt=""
        width={900}
        height={583}
        sizes={size === "header" ? "100px" : "(max-width: 760px) 60vw, 300px"}
        priority={size === "header"}
      />
    </Link>
  );
}
