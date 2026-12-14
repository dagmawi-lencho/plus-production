"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { PortfolioCategory, PortfolioItem } from "@/lib/site";

type Props = {
  items: PortfolioItem[];
  categories: readonly PortfolioCategory[];
};

export function PortfolioExplorer({ items, categories }: Props) {
  const [filter, setFilter] = useState<PortfolioCategory>("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const finePointer = useRef(false);

  const visible =
    filter === "All" ? items : items.filter((item) => item.category === filter);

  useEffect(() => {
    finePointer.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const match = items.find((item) => item.id === id);
    if (match) setActive(match);
  }, [items]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);

  function close() {
    dialogRef.current?.close();
    setActive(null);
  }

  return (
    <div className="portfolio">
      <div className="filters" role="tablist" aria-label="Filter work by category">
        {categories.map((category) => {
          const count =
            category === "All"
              ? items.length
              : items.filter((item) => item.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={filter === category}
              className={filter === category ? "is-active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="empty-archive">
          No pieces in this category yet. The archive is updated as new work is delivered.
        </p>
      ) : (
        <ul className="portfolio-grid">
          {visible.map((item, index) => (
            <li key={item.id} className={tileClass(index, item)} id={item.id}>
              <Tile item={item} finePointer={finePointer} onOpen={() => setActive(item)} />
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={active ? active.title : "Project"}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {active ? (
          <div className="lightbox-inner">
            <button type="button" className="lightbox-close" onClick={close}>
              Close
            </button>
            <div className={`lightbox-media is-${active.ratio}`}>
              {active.kind === "video" ? (
                <video
                  key={active.src}
                  src={active.src}
                  poster={active.poster}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 80vw"
                />
              )}
            </div>
            <div className="lightbox-meta">
              <p>{active.category}</p>
              <h2>{active.title}</h2>
              {active.description ? <p>{active.description}</p> : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

function tileClass(index: number, item: PortfolioItem) {
  if (item.ratio === "story") return "tile span-4";
  if (item.ratio === "landscape") return "tile span-8";
  if (index % 5 === 0) return "tile span-7";
  if (index % 5 === 1) return "tile span-5";
  return "tile span-4";
}

function Tile({
  item,
  onOpen,
  finePointer,
}: {
  item: PortfolioItem;
  onOpen: () => void;
  finePointer: RefObject<boolean>;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  function playPreview() {
    if (!finePointer.current || item.kind !== "video") return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => undefined);
  }

  function stopPreview() {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  }

  return (
    <button
      type="button"
      className="tile-button"
      onClick={onOpen}
      onMouseEnter={playPreview}
      onMouseLeave={stopPreview}
      onFocus={playPreview}
      onBlur={stopPreview}
    >
      <span className={`tile-frame ratio-${item.ratio}`}>
        <Image
          src={item.kind === "video" ? item.poster || item.src : item.src}
          alt=""
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 34vw"
        />
        {item.kind === "video" && item.poster ? (
          <video
            ref={videoRef}
            src={item.src}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
          />
        ) : null}
      </span>
      <span className="tile-meta">
        <span>{item.category}</span>
        <span>{item.title}</span>
      </span>
      <span className="sr-only">Open {item.title}</span>
    </button>
  );
}
