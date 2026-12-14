import { useEffect, useRef } from "react";
import type { SiteCopy } from "./copy";
import { Icon } from "./icons";

type ConnectionMapProps = {
  map: SiteCopy["map"];
};

const globeBase = `${import.meta.env.BASE_URL}hero-globe/hero-globe-art`;

export function ConnectionMap({ map }: ConnectionMapProps) {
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
    <div className="hero-visual">
      <div className="connection-map" role="img" aria-label={map.aria}>
        <div className="map-topline">
          <span className="status-dot" />
          <span>{map.topline}</span>
          <Icon name="earth" size={16} />
        </div>
        <div className="map-stage" style={{ backgroundImage: `url("${globeBase}-poster.jpg")` }}>
          <video
            ref={videoRef}
            className="map-loop"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={`${globeBase}-poster.jpg`}
          >
            <source src={`${globeBase}.webm`} type="video/webm" />
            <source src={`${globeBase}.mp4`} type="video/mp4" />
          </video>
          <span className="map-leader map-leader-harare" />
          <span className="map-leader map-leader-china" />
          <span className="map-place map-harare">
            <span className="map-city">{map.harare}</span>
            <span className="map-caption">{map.zim}</span>
          </span>
          <span className="map-place map-china">
            <span className="map-city">{map.china}</span>
          </span>
          <span className="map-place map-partner">
            <span className="map-caption">{map.partner}</span>
          </span>
        </div>
        <div className="map-bottom">
          <Icon name="pin" size={15} />
          <span>{map.ground}</span>
          <span className="map-coordinate">17.83° S · 31.05° E</span>
        </div>
      </div>
      <div className="visual-note">
        <span className="note-line" />
        {map.note}
        <span className="note-number">01 / 04</span>
      </div>
    </div>
  );
}
