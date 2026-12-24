import type { Metadata } from "next";
import Link from "next/link";
import { Packages } from "@/components/packages";
import { PageHeader, TermsList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Content, event and lip-sync packages in Ethiopian Birr. Content: Single Video 15,000, Ermja 120,000, Guzo 180,000, Kefta 240,000. Events: Silver 200,000, Gold 275,000, Platinum 300,000. Lip-sync: Single 25,000, Starter 92,000, Growth 176,000.",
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
              Our
              <br />
              packages.
            </>
          }
          lede="Monthly content, event coverage, and lip-sync videos, priced in Ethiopian Birr. Choose one and the inquiry opens with that package filled in."
        />
        <Packages />
        <p className="package-note">
          No promotional rates are listed. Production terms apply to every package.{" "}
          <Link href="/terms">Read the terms</Link>.
        </p>
        <div className="section">
          <h2 className="terms-title">Terms &amp; conditions</h2>
          <TermsList />
        </div>
      </div>
    </div>
  );
}
