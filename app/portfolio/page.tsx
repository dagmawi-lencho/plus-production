import type { Metadata } from "next";
import { PortfolioExplorer } from "@/components/portfolio";
import { PageHeader } from "@/components/sections";
import { portfolio, portfolioCategories } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected films and photographs from the PLUS PRODUCTION archive in Addis Ababa.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="page">
      <div className="wrap">
        <PageHeader
          kicker="Portfolio"
          title={
            <>
              Selected work.
              <br />
              Creativity in every frame.
            </>
          }
          lede="Films and photographs from the PLUS PRODUCTION archive."
        />
        <PortfolioExplorer items={portfolio} categories={portfolioCategories} />
      </div>
    </div>
  );
}
