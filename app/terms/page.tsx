import type { Metadata } from "next";
import { PageHeader, TermsList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Production terms for PLUS PRODUCTION engagements.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="page">
      <div className="wrap">
        <PageHeader
          kicker="Studio policy"
          title={
            <>
              Terms &amp;
              <br />
              conditions.
            </>
          }
          lede="These terms apply to project work and monthly packages unless a written agreement says otherwise."
        />
        <TermsList />
      </div>
    </div>
  );
}
