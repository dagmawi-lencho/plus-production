"use client";

import { usePathname, useRouter } from "next/navigation";
import { formatBirr, packages } from "@/lib/site";

export function Packages() {
  const router = useRouter();
  const pathname = usePathname();

  function choose(id: string) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pathname === "/" || pathname === "/contact") {
      router.push(`${pathname}?package=${id}#inquiry`, { scroll: false });
      document.getElementById("inquiry")?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
      });
      return;
    }
    router.push(`/contact?package=${id}#inquiry`);
  }

  return (
    <div className="package-sheet">
      {packages.map((item) => (
        <article
          key={item.id}
          className={`pkg ${item.emphasis ? "is-emphasis" : ""}`}
          id={item.id}
        >
          <header>
            <h3>{item.name}</h3>
            <p className="pkg-price">
              <span>ETB</span>
              <strong>{formatBirr(item.price)}</strong>
              <em>/ month</em>
            </p>
          </header>
          <ul>
            {item.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <button type="button" className="btn btn-primary" onClick={() => choose(item.id)}>
            {item.cta}
          </button>
        </article>
      ))}
    </div>
  );
}
