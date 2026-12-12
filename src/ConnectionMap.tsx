import type { SiteCopy } from "./copy";
import { Icon } from "./icons";

type ConnectionMapProps = {
  map: SiteCopy["map"];
};

export function ConnectionMap({ map }: ConnectionMapProps) {
  return (
    <div className="hero-visual">
      <div className="connection-map" role="img" aria-label={map.aria}>
        <div className="map-topline">
          <span className="status-dot" />
          <span>{map.topline}</span>
          <Icon name="earth" size={16} />
        </div>
        <svg className="map-art" viewBox="0 0 460 390" fill="none" aria-hidden="true">
          <defs>
            <pattern id="map-grid" width="27" height="27" patternUnits="userSpaceOnUse">
              <path d="M27 0H0V27" stroke="#ddd8cb" strokeWidth=".6" />
            </pattern>
            <pattern id="land-dots" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.2" fill="#b7b6a3" />
            </pattern>
          </defs>
          <rect width="460" height="390" fill="url(#map-grid)" />
          <circle cx="230" cy="195" r="163" stroke="#d8d4c6" />
          <ellipse cx="230" cy="195" rx="95" ry="163" stroke="#ded9cd" />
          <path d="M69 168H391M72 245H388M95 106H365M115 310H345" stroke="#ded9cd" />
          <path
            d="M107 129L126 115L145 118L164 132L179 139L194 145L209 163L215 184L204 210L193 218L190 247L178 273L161 288L150 263L146 237L129 221L122 197L110 184L92 184L84 170L90 150Z"
            fill="url(#land-dots)"
          />
          <path
            d="M156 117L163 104L179 105L185 89L199 83L206 65L227 68L232 85L254 82L266 91L290 76L316 90L340 101L365 100L378 121L365 138L347 144L343 168L328 182L307 188L297 173L279 183L262 165L249 150L234 156L226 141L210 142L196 126L177 129Z"
            fill="url(#land-dots)"
          />
          <path
            d="M243 153L259 166L270 193L259 208L246 192L238 173ZM300 197L316 211L318 229L340 248L330 256L309 242L292 221ZM362 275L386 266L405 285L400 305L374 312L354 298Z"
            fill="url(#land-dots)"
          />
          <path d="M169 257C160 140 249 98 318 150" stroke="#bb512f" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="169" cy="257" r="19" fill="#bb512f" fillOpacity=".08" />
          <circle cx="169" cy="257" r="10" fill="#bb512f" fillOpacity=".12" />
          <circle cx="169" cy="257" r="4.5" fill="#bb512f" />
          <circle cx="318" cy="150" r="15" fill="#bb512f" fillOpacity=".08" />
          <circle cx="318" cy="150" r="4.5" fill="#bb512f" />
          <path d="M220 140L231 126L229 137L240 138Z" fill="#bb512f" />
          <path d="M176 257H208M325 150H345" stroke="#bb512f" />
          <text x="215" y="261" className="map-city">
            {map.harare}
          </text>
          <text x="348" y="138" className="map-city">
            {map.china}
          </text>
          <text x="215" y="278" className="map-caption">
            {map.zim}
          </text>
          <text x="278" y="174" className="map-caption">
            {map.partner}
          </text>
        </svg>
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
