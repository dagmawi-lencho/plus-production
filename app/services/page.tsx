import type { Metadata } from "next";
import { PageHeader, ServiceList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Campaign films, company stories, broadcast spots, photography, lip-sync video, social films, design, identity, motion, product stills, events, and live coverage.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="page">
      <div className="wrap">
        <PageHeader
          kicker="Services"
          title={
            <>
              What we
              <br />
              make.
            </>
          }
          lede="Twelve capabilities, one studio. Tell us which ones the project needs."
        />
        <ServiceList />
      </div>
    </div>
  );
}
