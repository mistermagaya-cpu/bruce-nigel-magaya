import { useEffect, useRef } from "react";
import type { Venture, VentureArt } from "./copy";

type ProjectArtProps = {
  venture: Venture;
};

function loopSlug(art: VentureArt): string {
  switch (art) {
    case "agro":
      return "agromine";
    case "fresh":
      return "freshpetals";
    case "veta":
      return "vetacv";
    case "navigator":
      return "rrn";
    default: {
      const exhaustive: never = art;
      throw new Error(`Unhandled venture art: ${String(exhaustive)}`);
    }
  }
}

function loopAsset(art: VentureArt, kind: "webm" | "mp4" | "poster"): string {
  const slug = loopSlug(art);
  const file = kind === "poster" ? `${slug}-art-poster.jpg` : `${slug}-art.${kind}`;
  return `${import.meta.env.BASE_URL}venture-loops/${slug}/${file}`;
}

function VentureLoop({ art }: { art: VentureArt }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="venture-loop"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={loopAsset(art, "poster")}
    >
      <source src={loopAsset(art, "webm")} type="video/webm" />
      <source src={loopAsset(art, "mp4")} type="video/mp4" />
    </video>
  );
}

export function ProjectArt({ venture }: ProjectArtProps) {
  const poster = loopAsset(venture.art, "poster");
  switch (venture.art) {
    case "agro":
      return (
        <div className="project-art agromine" style={{ backgroundImage: `url("${poster}")` }} aria-hidden="true">
          <VentureLoop art={venture.art} />
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="agro-wordmark">
            AgroMine
            <span>DRONES</span>
          </div>
        </div>
      );
    case "fresh":
      return (
        <div className="project-art freshpetals" style={{ backgroundImage: `url("${poster}")` }} aria-hidden="true">
          <VentureLoop art={venture.art} />
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="fresh-wordmark">
            <span className="fresh-symbol">FP</span>
            <span>
              FRESH PETALS
              <small>CONTRACTORS</small>
            </span>
          </div>
          <div className="art-bottom">
            {venture.artFoot}
            <ArrowMark />
          </div>
        </div>
      );
    case "veta":
      return (
        <div className="project-art vetacv" style={{ backgroundImage: `url("${poster}")` }} aria-hidden="true">
          <VentureLoop art={venture.art} />
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="veta-wordmark">
            Veta<span>CV</span>
            <svg className="veta-star" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 2V38M2 20H38M7 7L33 33M7 33L33 7" stroke="currentColor" strokeWidth="3" />
            </svg>
          </div>
          <div className="veta-chip">
            <CheckMark />
            {venture.artFoot}
          </div>
        </div>
      );
    case "navigator":
      return (
        <div className="project-art navigator" style={{ backgroundImage: `url("${poster}")` }} aria-hidden="true">
          <VentureLoop art={venture.art} />
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="navigator-wordmark">
            Risk Reward
            <br />
            <span>Navigator</span>
          </div>
          <div className="art-bottom">
            {venture.artFoot}
            <ArrowMark />
          </div>
        </div>
      );
    default: {
      const exhaustive: never = venture.art;
      throw new Error(`Unhandled venture art: ${String(exhaustive)}`);
    }
  }
}

function ArrowMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
