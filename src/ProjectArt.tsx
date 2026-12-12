import type { Venture } from "./copy";

type ProjectArtProps = {
  venture: Venture;
};

export function ProjectArt({ venture }: ProjectArtProps) {
  switch (venture.art) {
    case "agro":
      return (
        <div className="project-art agromine" aria-hidden="true">
          <div className="field-lines" />
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="agro-wordmark">
            AgroMine
            <span>DRONES</span>
          </div>
          <svg className="drone-art" viewBox="0 0 220 150" fill="none">
            <path d="M74 53L147 100M147 53L74 100" stroke="#dddcc6" strokeWidth="7" />
            <rect x="93" y="62" width="35" height="28" rx="9" fill="#e8e7d2" />
            <ellipse cx="70" cy="50" rx="29" ry="9" stroke="#e8e7d2" strokeWidth="2" />
            <ellipse cx="151" cy="50" rx="29" ry="9" stroke="#e8e7d2" strokeWidth="2" />
            <ellipse cx="70" cy="104" rx="29" ry="9" stroke="#e8e7d2" strokeWidth="2" />
            <ellipse cx="151" cy="104" rx="29" ry="9" stroke="#e8e7d2" strokeWidth="2" />
          </svg>
        </div>
      );
    case "fresh":
      return (
        <div className="project-art freshpetals" aria-hidden="true">
          <div className="architecture-lines" />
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
        <div className="project-art vetacv" aria-hidden="true">
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="veta-wordmark">
            Veta<span>CV</span>
            <svg className="veta-star" viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 2V38M2 20H38M7 7L33 33M7 33L33 7" stroke="currentColor" strokeWidth="3" />
            </svg>
          </div>
          <div className="cv-paper">
            <div className="cv-avatar" />
            <div className="cv-lines">
              <i />
              <i />
              <i />
            </div>
            <span className="cv-check">
              <CheckMark />
            </span>
          </div>
          <div className="veta-chip">
            <CheckMark />
            {venture.artFoot}
          </div>
        </div>
      );
    case "navigator":
      return (
        <div className="project-art navigator" aria-hidden="true">
          <div className="project-art-label">{venture.artLabel}</div>
          <div className="navigator-wordmark">
            Risk Reward
            <br />
            <span>Navigator</span>
          </div>
          <div className="compass-art">
            <div />
            <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M13 5H19V11" />
              <path d="M19 5L5 19" />
            </svg>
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
