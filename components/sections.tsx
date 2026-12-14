import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { InquiryForm } from "@/components/inquiry-form";
import {
  aboutCopy,
  ceo,
  featuredWork,
  mission,
  partners,
  processSteps,
  services,
  site,
  strengths,
  terms,
  vision,
} from "@/lib/site";

export function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: ReactNode;
  lede?: string;
}) {
  return (
    <header className="page-header">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function WorkPreview() {
  const pieces = featuredWork();
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span>02</span> Portfolio
            </p>
            <h2>
              Selected work.
              <br />
              Creativity in every frame.
            </h2>
          </div>
          <Link href="/portfolio" className="btn-text">
            Explore our work
          </Link>
        </div>
        <div className="work-grid">
          {pieces.map((item) => (
            <Link key={item.id} href={`/portfolio#${item.id}`} className="still">
              <span className="still-frame">
                <Image
                  src={item.kind === "video" ? item.poster || item.src : item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 40vw"
                />
              </span>
              <span className="still-meta">
                <span>{item.category}</span>
                <span>{item.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Leadership({ heading = "The creative vision behind Plus." }: { heading?: string }) {
  return (
    <section className="section" id="about">
      <div className="wrap leadership">
        <figure className="leadership-media">
          <Image
            src={ceo.image}
            alt={ceo.imageAlt}
            fill
            sizes="(max-width: 800px) 100vw, 52vw"
          />
          <figcaption className="portrait-caption">
            {ceo.name ? <span>{ceo.name}</span> : null}
            <span>{ceo.role}</span>
          </figcaption>
        </figure>
        <div className="leadership-copy">
          <p className="kicker">
            <span>03</span> The studio
          </p>
          <h2>{heading}</h2>
          {aboutCopy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="leadership-place">{site.location}</p>
        </div>
      </div>
    </section>
  );
}

export function VisionMission() {
  return (
    <section className="section vision-section" id="vision">
      <div className="wrap">
        <p className="kicker">
          <span>04</span> Direction
        </p>
        <div className="vision">
          <article>
            <h2>Vision</h2>
            <p>{vision}</p>
          </article>
          <article>
            <h2>Mission</h2>
            <p>{mission}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ServiceIndex() {
  return (
    <section className="section" id="services">
      <div className="wrap services-layout">
        <div className="services-intro">
          <p className="kicker">
            <span>05</span> Services
          </p>
          <h2>
            What we
            <br />
            make.
          </h2>
          <Link href="/services" className="btn-text">
            All services
          </Link>
        </div>
        <div className="service-index">
          {services.map((service, index) => (
            <Link key={service.id} href={`/services#${service.id}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <strong>{service.title}</strong>
                <em>{service.summary}</em>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <div className="service-list">
      {services.map((service, index) => (
        <article key={service.id} id={service.id} className="service-block">
          <div className="service-copy">
            <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
            <Link
              href={`/contact?service=${service.id}#inquiry`}
              className="btn-text"
            >
              Start with this
            </Link>
          </div>
          {service.still ? (
            <div className="service-still">
              <Image
                src={service.still.src}
                alt={service.still.alt}
                fill
                sizes="(max-width: 800px) 100vw, 42vw"
              />
            </div>
          ) : (
            <div className="service-mark" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export function WhyPlus() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span>06</span> Why Plus
            </p>
            <h2>
              Why Plus
              <br />
              Production.
            </h2>
          </div>
        </div>
        <ol className="why-list">
          {strengths.map((item, index) => (
            <li key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" id="process">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span>08</span> Process
            </p>
            <h2>
              From concept
              <br />
              to creation.
            </h2>
          </div>
        </div>
        <ol className="process-track">
          {processSteps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="section" id="partners">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">
              <span>09</span> Partners
            </p>
            <h2>Our partners.</h2>
          </div>
        </div>
        <ul className="partner-list">
          {partners.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TermsList() {
  return (
    <ol className="terms">
      {terms.map((term) => (
        <li key={term}>{term}</li>
      ))}
    </ol>
  );
}

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">
            <span>10</span> Contact
          </p>
          <h2>
            Let&apos;s create
            <br />
            something
            <br />
            extraordinary.
          </h2>
          <p className="lede">Have a story to tell? Tell us what you want to make.</p>
          <ul className="contact-list">
            <li>
              <span>Studio</span>
              <strong>PLUS PRODUCTION</strong>
            </li>
            <li>
              <span>Location</span>
              <strong>{site.location}</strong>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                Message the studio
              </a>
            </li>
          </ul>
        </div>
        <Suspense fallback={<p className="lede">Loading the inquiry form…</p>}>
          <InquiryForm />
        </Suspense>
      </div>
    </section>
  );
}
