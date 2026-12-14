import Link from "next/link";

type LogoProps = {
  /** onDark: white wordmark for dark backgrounds. onLight: black wordmark. */
  variant?: "onDark" | "onLight";
  size?: "header" | "footer";
  className?: string;
};

const production = "PRODUCTION".split("");

/**
 * Typographic wordmark. PLUS carries the name; PRODUCTION is locked
 * to the same width. The plus device is the only symbol.
 */
export function PlusProductionLogo({
  variant = "onDark",
  size = "header",
  className = "",
}: LogoProps) {
  return (
    <Link
      href="/"
      className={`logo logo--${size} logo--${variant} ${className}`.trim()}
      aria-label="PLUS PRODUCTION, home"
    >
      <span className="logo-row">
        <span className="logo-word">PLUS</span>
        <svg className="logo-mark" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="6.75" y="0" width="2.5" height="16" />
          <rect x="0" y="6.75" width="16" height="2.5" />
        </svg>
      </span>
      <span className="logo-sub" aria-hidden="true">
        {production.map((letter, index) => (
          <span key={`${letter}-${index}`}>{letter}</span>
        ))}
      </span>
    </Link>
  );
}
