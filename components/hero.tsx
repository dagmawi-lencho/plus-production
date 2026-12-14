"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { heroMedia, site } from "@/lib/site";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    video.muted = true;
    const pending = video.play();
    if (pending) {
      pending.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [failed]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={heroMedia.poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-poster"
        />
        {heroMedia.video && !failed ? (
          <video
            ref={videoRef}
            className="hero-video"
            src={heroMedia.video}
            poster={heroMedia.poster}
            muted
            loop
            playsInline
            preload="metadata"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
        ) : null}
        <div className="hero-shade" />
      </div>

      <div className="hero-content wrap">
        <div className="hero-copy">
          <p className="hero-place">{site.location}</p>
          <h1>
            <span className="line">
              <span>We create</span>
            </span>
            <span className="line">
              <span>
                stories<span className="dot">.</span>
              </span>
            </span>
            <span className="line">
              <span>That build</span>
            </span>
            <span className="line">
              <span>
                brands<span className="dot">.</span>
              </span>
            </span>
          </h1>
          <p className="hero-position">{site.positioning}</p>
          <p className="hero-lede">
            We transform ideas into powerful visual experiences that help
            businesses connect, engage, and grow.
          </p>
          <div className="hero-actions">
            <Link href="/portfolio" className="btn btn-primary">
              Explore our work
            </Link>
            <Link href="/contact#inquiry" className="btn btn-ghost">
              Start a project
            </Link>
          </div>
        </div>

        <div className="hero-tools">
          {heroMedia.video && !failed ? (
            <button type="button" className="btn btn-ghost hero-play" onClick={togglePlayback}>
              {playing ? "Pause" : "Play"}
            </button>
          ) : null}
          <a className="scroll-hint" href="#work">
            <span>Scroll</span>
            <i />
          </a>
        </div>
      </div>
    </section>
  );
}
