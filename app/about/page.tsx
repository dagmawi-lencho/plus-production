import type { Metadata } from "next";
import Link from "next/link";
import {
  Leadership,
  Process,
  VisionMission,
  WhyPlus,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "About",
  description:
    "PLUS PRODUCTION is a premium creative agency in Addis Ababa for video, photography, branding, and social media.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="page">
      <Leadership />
      <VisionMission />
      <WhyPlus />
      <Process />
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <Link href="/contact#inquiry" className="btn btn-primary">
          Start a project
        </Link>
      </div>
    </div>
  );
}
