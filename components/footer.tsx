import Link from "next/link";
import { nav, services, site } from "@/lib/site";
import { PlusProductionLogo } from "@/components/logo";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.socials.filter((item) => item.href);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <PlusProductionLogo size="footer" />
          <p className="footer-slogan">{site.slogan}</p>
          <p className="footer-note">
            Premium social media and video production agency in Addis Ababa.
          </p>
        </div>

        <div>
          <p className="footer-label">Navigate</p>
          <ul className="footer-links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/terms">Terms</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Services</p>
          <ul className="footer-links">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services#${service.id}`}>{service.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-label">Contact</p>
          <ul className="footer-links">
            <li>{site.location}</li>
            <li>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            {site.email ? (
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            ) : null}
            {site.website ? (
              <li>
                <a href={site.website}>{site.website.replace(/^https?:\/\//, "")}</a>
              </li>
            ) : null}
          </ul>
          {socials.length > 0 ? (
            <ul className="footer-social">
              {socials.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {year} PLUS PRODUCTION. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
