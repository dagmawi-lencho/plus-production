import type { Metadata } from "next";
import { PageHeader, ServiceList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Commercial video, corporate films, TV commercials, photography, drone, social content, design, branding, motion graphics, events, and live streaming.",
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
