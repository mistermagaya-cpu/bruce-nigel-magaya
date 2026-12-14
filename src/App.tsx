import { useEffect, useRef, useState, type RefObject } from "react";
import { ConnectionMap } from "./ConnectionMap";
import {
  advisoryUrl,
  copy,
  isLocale,
  type Locale,
  type SiteCopy,
} from "./copy";
import { Icon } from "./icons";
import { PressureHeadline } from "./PressureHeadline";
import { ProjectArt } from "./ProjectArt";

const LOCALE_KEY = "bnm-locale";

function readLocale(): Locale {
  try {
    const stored = localStorage.getItem(LOCALE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* private mode */
  }
  return "en";
}

function marked(text: string) {
  const mark = text.endsWith("。") ? "。" : text.endsWith(".") ? "." : "";
  const body = mark ? text.slice(0, -1) : text;
  return (
    <>
      {body}
      {mark ? <span className="accent-period">{mark}</span> : null}
    </>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readLocale);
  const [menuOpen, setMenuOpen] = useState(false);
  const text = copy[locale];

  useEffect(() => {
    document.title = text.meta.title;
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", text.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", text.meta.title);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", text.meta.description);
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale, text]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1180) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className={locale === "zh" ? "site zh" : "site"}>
      <a className="skip-link" href="#main">
        {text.nav.skip}
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label={text.nav.home}>
            <span className="brand-symbol" aria-hidden="true">
              B
              <Icon name="arrow" size={12} strokeWidth={2.4} />
            </span>
            <span className="brand-text">
              <span className="brand-name">{text.nav.brand}</span>
              <small>
                {text.nav.subtitleLead}
                <span aria-hidden="true"> ·</span>
                <span className="brand-tail">{text.nav.subtitleTail}</span>
              </small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main">
            <a href="#focus-areas">{text.nav.focus}</a>
            <a href="#ventures">{text.nav.ventures}</a>
            <a href="#governance">{text.nav.governance}</a>
            <a href={advisoryUrl} target="_blank" rel="noopener noreferrer">
              {text.nav.advisory}
            </a>
          </nav>
          <div className="header-actions">
            <LanguageSwitch locale={locale} onChange={setLocale} />
            <a className="header-cta" href="#contact">
              {text.nav.cta}
              <Icon name="arrow" size={15} />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? text.nav.closeMenu : text.nav.openMenu}</span>
              <Icon name={menuOpen ? "close" : "menu"} size={18} />
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
            <a href="#focus-areas" onClick={closeMenu}>
              {text.nav.focus}
            </a>
            <a href="#ventures" onClick={closeMenu}>
              {text.nav.ventures}
            </a>
            <a href="#governance" onClick={closeMenu}>
              {text.nav.governance}
            </a>
            <a href={advisoryUrl} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              {text.nav.advisory}
            </a>
            <a className="button button-primary" href="#contact" onClick={closeMenu}>
              {text.nav.cta}
              <Icon name="arrow" size={15} />
            </a>
          </nav>
        ) : null}
      </header>
      {menuOpen ? (
        <button type="button" className="nav-backdrop" aria-label={text.nav.closeMenu} onClick={closeMenu} />
      ) : null}
      <main id="main">
        <Hero text={text} locale={locale} />
        <Pillars text={text} />
        <Ventures text={text} />
        <Bridge text={text} />
        <Contact text={text} />
      </main>
      <footer className="site-footer wrap">
        <div className="footer-brand">
          {text.nav.brand}
          <span>{text.footer.note}</span>
        </div>
        <a href="#top">
          {text.footer.top}
          <Icon name="arrow" size={15} />
        </a>
      </footer>
    </div>
  );
}

function LanguageSwitch({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  return (
    <div className="language-switch" role="group" aria-label="Language / 语言">
      <button type="button" aria-pressed={locale === "en"} className={locale === "en" ? "active" : undefined} onClick={() => onChange("en")}>
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button type="button" lang="zh-CN" aria-pressed={locale === "zh"} className={locale === "zh" ? "active" : undefined} onClick={() => onChange("zh")}>
        中文
      </button>
    </div>
  );
}

function HeroTitle({
  locale,
  text,
  containerRef,
}: {
  locale: Locale;
  text: string;
  containerRef: RefObject<HTMLDivElement | null>;
}) {
  switch (locale) {
    case "en":
      return <PressureHeadline text={text} containerRef={containerRef} />;
    case "zh":
      return marked(text);
    default: {
      const exhaustive: never = locale;
      throw new Error(`Unhandled locale: ${String(exhaustive)}`);
    }
  }
}

function Hero({ text, locale }: { text: SiteCopy; locale: Locale }) {
  const copyRef = useRef<HTMLDivElement>(null);
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy" ref={copyRef}>
        <div className="eyebrow hero-eyebrow">
          <span className="status-dot" />
          {text.hero.eyebrow}
        </div>
        <h1 id="hero-title" className={locale === "en" ? "pressure-title" : undefined}>
          <HeroTitle locale={locale} text={text.hero.headline} containerRef={copyRef} />
        </h1>
        <p className="hero-description">{text.hero.sub}</p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#focus-areas">
            {text.hero.primary}
            <Icon name="arrow" size={16} />
          </a>
          <a className="button button-secondary" href={advisoryUrl} target="_blank" rel="noopener noreferrer">
            {text.hero.secondary}
          </a>
        </div>
      </div>
      <ConnectionMap map={text.map} />
      <dl className="metrics">
        {text.metrics.map((metric) => (
          <div key={metric.id}>
            <dt className={metric.value.length > 16 ? "metric-long" : undefined}>{metric.value}</dt>
            <dd>{metric.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Pillars({ text }: { text: SiteCopy }) {
  return (
    <section id="focus-areas" className="services-section section wrap" aria-labelledby="focus-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow section-index">{text.pillars.kicker}</span>
          <h2 id="focus-title">{marked(text.pillars.title)}</h2>
        </div>
        <p>{text.pillars.lede}</p>
      </div>
      <div className="services-grid">
        {text.pillars.items.map((item) => (
          <article key={item.id} id={item.id === "governance" ? "governance" : undefined} className="service">
            <div className="service-top">
              <Icon name={item.icon} size={25} strokeWidth={1.4} />
              <span>{item.n}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Ventures({ text }: { text: SiteCopy }) {
  return (
    <section id="ventures" className="work-section section wrap" aria-labelledby="ventures-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow section-index">{text.ventures.kicker}</span>
          <h2 id="ventures-title">{marked(text.ventures.title)}</h2>
        </div>
        <p>{text.ventures.lede}</p>
      </div>
      <div className="projects-grid">
        {text.ventures.items.map((venture) =>
          venture.demoVideo ? (
            <article key={venture.id} className="project">
              <video
                className="project-demo-video"
                controls
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source
                  src={`${import.meta.env.BASE_URL}${venture.demoVideo}`}
                  type="video/webm"
                />
                Your browser does not support WebM video.
              </video>
              <ProjectInfo venture={venture} linked openLabel={text.ventures.open} />
            </article>
          ) : (
            <a
              key={venture.id}
              className="project"
              href={venture.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                venture.cta
                  ? `${venture.name}. ${venture.cta}. ${text.ventures.open}`
                  : `${venture.name}. ${text.ventures.open}`
              }
            >
              <ProjectArt venture={venture} />
              <ProjectInfo venture={venture} openLabel={text.ventures.open} />
            </a>
          ),
        )}
      </div>
    </section>
  );
}

function ProjectInfo({
  venture,
  linked = false,
  openLabel,
}: {
  venture: SiteCopy["ventures"]["items"][number];
  linked?: boolean;
  openLabel: string;
}) {
  return (
    <div className="project-info">
      <div className="project-title">
        <h3>{venture.name}</h3>
        {linked ? (
          <a
            className="project-arrow"
            href={venture.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${venture.name}. ${openLabel}`}
          >
            <Icon name="arrow" size={18} />
          </a>
        ) : (
          <span className="project-arrow">
            <Icon name="arrow" size={18} />
          </span>
        )}
      </div>
      <span className="project-tag">{venture.tag}</span>
      <p>{venture.body}</p>
      {venture.cta ? <span className="project-cta">{venture.cta}</span> : null}
      <span className="project-domain">
        {venture.domain}
        <Icon name="arrow" size={12} />
      </span>
    </div>
  );
}

function Bridge({ text }: { text: SiteCopy }) {
  return (
    <section className="bridge wrap" aria-labelledby="bridge-title">
      <div className="bridge-card">
        <div>
          <h2 id="bridge-title">{text.bridge.title}</h2>
          <p>
            {text.bridge.before}
            <strong>{text.bridge.brand}</strong>
            {text.bridge.after}
          </p>
        </div>
        <a className="button button-primary" href={advisoryUrl} target="_blank" rel="noopener noreferrer">
          {text.bridge.cta}
        </a>
      </div>
    </section>
  );
}

function Contact({ text }: { text: SiteCopy }) {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">{text.contact.kicker}</span>
          <h2 id="contact-title">{marked(text.contact.title)}</h2>
        </div>
        <div className="contact-details">
          {text.contact.channels.map((channel) => {
            const inner = (
              <>
                <span>{channel.label}</span>
                <strong>{channel.value}</strong>
                <Icon name={channel.href ? "arrow" : "pin"} size={16} />
              </>
            );
            if (!channel.href) {
              return (
                <div key={channel.id} className="channel">
                  {inner}
                </div>
              );
            }
            const external = channel.href.startsWith("http");
            return (
              <a
                key={channel.id}
                className="channel"
                href={channel.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
