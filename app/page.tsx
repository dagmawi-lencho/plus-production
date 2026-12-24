import Link from "next/link";
import { Hero } from "@/components/hero";
import { Packages } from "@/components/packages";
import {
  ContactSection,
  Feedback,
  Leadership,
  Partners,
  Process,
  ServiceIndex,
  VisionMission,
  WhyPlus,
  WorkPreview,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkPreview />
      <Leadership />
      <VisionMission />
      <ServiceIndex />
      <WhyPlus />
      <section className="section" id="packages">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">
                <span>07</span> Packages
              </p>
              <h2>
                Our
                <br />
                packages.
              </h2>
            </div>
            <Link href="/packages" className="btn-text">
              Compare packages
            </Link>
          </div>
          <Packages />
          <p className="package-note">
            Prices are in Ethiopian Birr. Every package follows the
            studio terms, including the payment schedule and revision policy.{" "}
            <Link href="/terms">Read the terms</Link>.
          </p>
        </div>
      </section>
      <Process />
      <Feedback />
      <Partners />
      <ContactSection />
    </>
  );
}
