import type { Metadata } from "next";
import Link from "next/link";
import { Packages } from "@/components/packages";
import { PageHeader, TermsList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Monthly production packages from ETB 30,000 to ETB 180,000. Starter, Business, Corporate, and Premium.",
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
