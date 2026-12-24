import type { Metadata } from "next";
import { ContactSection, TermsList } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with PLUS PRODUCTION in Addis Ababa. Call +251 97 323 4567 or send an inquiry on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page">
      <ContactSection />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">Terms</p>
          <h2 className="terms-title">Terms &amp; conditions</h2>
          <TermsList />
        </div>
      </section>
    </div>
  );
}
