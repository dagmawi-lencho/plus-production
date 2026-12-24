"use client";

import { useEffect, useRef, useState } from "react";
import { homeReel } from "@/lib/site";

export function ReelGrid() {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [withSound, setWithSound] = useState<number | null>(null);

  useEffect(() => {
    const list = videos.current.filter((video): video is HTMLVideoElement => Boolean(video));
    list.forEach((video) => {
      video.muted = true;
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        }
      },
      { threshold: 0.35 }
    );
    list.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, []);

  function toggleSound(index: number) {
    const next = withSound === index ? null : index;
    videos.current.forEach((video, i) => {
      if (!video) return;
      video.muted = i !== next;
      if (i === next) video.play().catch(() => {});
    });
    setWithSound(next);
  }

  return (
    <ul className="reel-grid">
      {homeReel.map((item, index) => (
        <li key={item.id} className="reel-tile">
          <video
            ref={(node) => {
              videos.current[index] = node;
            }}
            src={item.src}
            poster={item.poster}
            aria-label={item.label}
            muted
            loop
            playsInline
            preload="none"
          />
          <button
            type="button"
            className="reel-sound"
            aria-pressed={withSound === index}
            aria-label={withSound === index ? `Mute ${item.label}` : `Play ${item.label} with sound`}
            onClick={() => toggleSound(index)}
          >
            <SoundIcon on={withSound === index} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4z" />
      {on ? (
        <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" />
      ) : (
        <path d="M17 9.5l5 5M22 9.5l-5 5" fill="none" />
      )}
    </svg>
  );
}
