"use client";

import { usePathname, useRouter } from "next/navigation";
import { formatBirr, packageGroups, packages } from "@/lib/site";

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
    <div className="package-groups">
      {packageGroups.map((group) => {
        const items = packages.filter((item) => item.group === group.id);
        return (
          <section
            key={group.id}
            className="package-group"
            aria-labelledby={`packages-${group.id}`}
          >
            <h3 className="package-group-title" id={`packages-${group.id}`}>
              {group.title} packages
            </h3>
            <div className={`package-sheet ${items.length === 4 ? "is-four" : ""}`}>
              {items.map((item) => (
                <article
                  key={item.id}
                  className={`pkg ${item.emphasis ? "is-emphasis" : ""}`}
                  id={item.id}
                >
                  <header>
                    <h4>{item.name}</h4>
                    <p className="pkg-price">
                      <span>ETB</span>
                      <strong>{formatBirr(item.price)}</strong>
                      {item.priceNote ? <em>{item.priceNote}</em> : null}
                    </p>
                  </header>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => choose(item.id)}
                  >
                    {item.cta}
                  </button>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
