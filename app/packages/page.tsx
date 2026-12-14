import type { Metadata } from "next";
import Link from "next/link";
import { Packages } from "@/components/packages";
import { PageHeader, TermsList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Lip-sync video packages in Ethiopian Birr. One video ETB 15,000. Ermja 120,000. Guzo 180,000. Kefta 240,000. Events 250,000–300,000.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <div className="page">
      <div className="wrap">
        <PageHeader
          kicker="Packages"
          title={
            <>
              Monthly
              <br />
              packages.
            </>
          }
          lede="Four retainers, priced in Ethiopian Birr. Choose one and the inquiry opens with that package filled in."
        />
        <Packages />
        <p className="package-note">
          No promotional rates are listed. Production terms apply to every package.{" "}
          <Link href="/terms">Read the terms</Link>.
        </p>
        <div className="section">
          <h2
            style={{
              fontFamily: "var(--display)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              marginBottom: "1.2rem",
            }}
          >
            Terms &amp; conditions
          </h2>
          <TermsList />
        </div>
      </div>
    </div>
  );
}
