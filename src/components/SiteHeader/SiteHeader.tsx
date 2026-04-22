"use client";

import Image from "next/image";
import { useScrolled } from "@/hooks/useScrollDirection";
import styles from "./SiteHeader.module.css";

/* ---------- nav data ---------- */
interface DropdownItem {
  href: string;
  label: string;
  color: string;
}

interface NavSection {
  href: string;
  label: string;
  num: string;
  dataC: string;
  colorClass: string;
  dropdownLabel: string;
  allLabel: string;
  items: DropdownItem[];
}

const NAV_ITEMS: NavSection[] = [
  {
    href: "/articles",
    label: "Articles",
    num: "01",
    dataC: "articles",
    colorClass: styles.navLinkArticles,
    dropdownLabel: "Par univers",
    allLabel: "Tous les articles",
    items: [
      { href: "/articles?verticale=psychologie", label: "Psychologie", color: "#7B5CD6" },
      { href: "/articles?verticale=societe", label: "Societe", color: "#E67839" },
      { href: "/articles?verticale=famille", label: "Famille", color: "#C99B1E" },
      { href: "/articles?verticale=voyage", label: "Voyage", color: "#2E9B74" },
      { href: "/articles?verticale=spiritualite", label: "Spiritualite", color: "#5A66D6" },
      { href: "/articles?verticale=carriere", label: "Carriere", color: "#3E7DD6" },
      { href: "/articles?verticale=art-creativite", label: "Art & Creativite", color: "#D64C90" },
      { href: "/articles?verticale=sante", label: "Sante", color: "#5AA352" },
      { href: "/articles?verticale=tech", label: "Tech", color: "#2E94B5" },
      { href: "/articles?verticale=business", label: "Business", color: "#1EA0A3" },
    ],
  },
  {
    href: "/videos",
    label: "Videos",
    num: "02",
    dataC: "videos",
    colorClass: styles.navLinkVideos,
    dropdownLabel: "Par format",
    allLabel: "Toutes les videos",
    items: [
      { href: "/videos?format=reportages", label: "Reportages", color: "#2E94B5" },
      { href: "/videos?format=temoignages", label: "Temoignages", color: "#7B5CD6" },
      { href: "/videos?format=youtube", label: "Concept YouTube", color: "#E67839" },
      { href: "/videos?format=shorts", label: "Shorts", color: "#D64C90" },
      { href: "/videos?format=live", label: "Live", color: "#5AA352" },
      { href: "/videos?format=vlogs", label: "Vlogs", color: "#C99B1E" },
      { href: "/videos?format=decryptages", label: "Decryptages", color: "#5A66D6" },
      { href: "/videos?format=debats", label: "Debats", color: "#B04E15" },
      { href: "/videos?format=portraits", label: "Portraits", color: "#1EA0A3" },
      { href: "/videos?format=news", label: "News", color: "#3E7DD6" },
    ],
  },
  {
    href: "/histoires",
    label: "Histoires",
    num: "03",
    dataC: "histoires",
    colorClass: styles.navLinkHistoires,
    dropdownLabel: "Par thematique",
    allLabel: "Toutes les histoires",
    items: [
      { href: "/histoires?categorie=emotions", label: "Emotions & Bien-etre", color: "#D64C90" },
      { href: "/histoires?categorie=developpement", label: "Developpement", color: "#5AA352" },
      { href: "/histoires?categorie=parcours", label: "Parcours & Resilience", color: "#7B5CD6" },
      { href: "/histoires?categorie=relations", label: "Relations & Famille", color: "#C99B1E" },
      { href: "/histoires?categorie=sante", label: "Sante mentale", color: "#2E94B5" },
      { href: "/histoires?categorie=epreuves", label: "Epreuves & Inspiration", color: "#5A66D6" },
    ],
  },
  {
    href: "/immersions",
    label: "Immersions",
    num: "04",
    dataC: "immersions",
    colorClass: styles.navLinkImmersions,
    dropdownLabel: "Grands formats editoriaux",
    allLabel: "Toutes les immersions",
    items: [
      { href: "/immersions?type=enquetes", label: "Enquetes au long cours", color: "#B04E15" },
      { href: "/immersions?type=portraits", label: "Portraits immersifs", color: "#7B5CD6" },
      { href: "/immersions?type=essais", label: "Essais", color: "#5A66D6" },
      { href: "/immersions?type=reportages", label: "Reportages de terrain", color: "#2E9B74" },
      { href: "/immersions?type=confidences", label: "Confidences", color: "#C99B1E" },
    ],
  },
  {
    href: "/recommandations",
    label: "Recos",
    num: "05",
    dataC: "recos",
    colorClass: styles.navLinkRecos,
    dropdownLabel: "Par type",
    allLabel: "Toutes les recos",
    items: [
      { href: "/recommandations?type=livre", label: "Livres", color: "#D64C90" },
      { href: "/recommandations?type=film", label: "Films & Series", color: "#7B5CD6" },
      { href: "/recommandations?type=musique", label: "Musique", color: "#5A66D6" },
      { href: "/recommandations?type=podcast", label: "Podcasts", color: "#1EA0A3" },
      { href: "/recommandations?type=reseaux-sociaux", label: "Reseaux sociaux", color: "#2E94B5" },
      { href: "/recommandations?type=youtube", label: "YouTube", color: "#B04E15" },
      { href: "/recommandations?type=activite", label: "Activites", color: "#5AA352" },
      { href: "/recommandations?type=destination", label: "Destinations", color: "#3E7DD6" },
      { href: "/recommandations?type=culture", label: "Culture", color: "#D64C90" },
      { href: "/recommandations?type=produit", label: "Produits", color: "#C99B1E" },
    ],
  },
  {
    href: "/boutique",
    label: "Boutique",
    num: "06",
    dataC: "boutique",
    colorClass: styles.navLinkBoutique,
    dropdownLabel: "Nos programmes",
    allLabel: "Voir la boutique",
    items: [
      { href: "/boutique/kit-introspection", label: "Kit d'Introspection \u2014 Gratuit", color: "#5AA352" },
      { href: "/boutique/masterclass-storytelling", label: "Masterclass Storytelling", color: "#E67839" },
      { href: "/boutique/guide-mindset", label: "Guide Mindset", color: "#7B5CD6" },
      { href: "/boutique/programme-complet", label: "Programme Complet", color: "#D64C90" },
    ],
  },
];

export default function SiteHeader() {
  const scrolled = useScrolled();

  const headerClasses = [
    styles.header,
    scrolled ? styles.scrolled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClasses}>
      <div className="container">
        <div className={styles.row}>
          {/* ---- Logo ---- */}
          <a href="#" className={styles.logo} aria-label="Origines — Accueil">
            <span className={styles.logoLockup} aria-hidden="true">
              {/* State A: square logo */}
              <span className={`${styles.state} ${styles.stateSquare}`}>
                <Image
                  src="/logos/logo-black.png"
                  alt=""
                  width={44}
                  height={44}
                  priority
                />
              </span>
              {/* State B: target O + wordmark */}
              <span className={`${styles.state} ${styles.stateTarget}`}>
                <span className={styles.oMark}>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="10" />
                    <circle cx="50" cy="50" r="8" fill="currentColor" />
                  </svg>
                </span>
                <span className={styles.wordmark}>Origines</span>
              </span>
            </span>

            <div className={styles.logoText}>
              <span className={`${styles.sub} ${styles.subA}`} aria-hidden="true">
                Media &middot; Edition quotidienne
              </span>
              <span className={`${styles.sub} ${styles.subB}`} aria-hidden="true">
                Prod &middot; Videos hebdomadaires
              </span>
              <span className="sr-only">
                Media, edition quotidienne. Prod, videos hebdomadaires.
              </span>
            </div>
          </a>

          {/* ---- Nav ---- */}
          <nav className={styles.nav} aria-label="Navigation principale">
            {NAV_ITEMS.map((section) => (
              <div key={section.dataC} className={styles.navItem}>
                <a
                  href={section.href}
                  className={`${styles.navLink} ${section.colorClass}`}
                >
                  <span className={styles.num}>{section.num}</span>
                  {section.label}
                </a>
                <div
                  className={styles.navDropdown}
                  role="menu"
                  aria-label={`${section.label} — ${section.dropdownLabel.toLowerCase()}`}
                >
                  <span className={styles.navDropdownLabel}>
                    {section.dropdownLabel}
                  </span>
                  {section.items.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      style={{ "--item-color": item.color } as React.CSSProperties}
                    >
                      {item.label}
                    </a>
                  ))}
                  <a href={section.href} className={styles.navDropdownAll}>
                    {section.allLabel}
                  </a>
                </div>
              </div>
            ))}
          </nav>

          {/* ---- Actions ---- */}
          <div className={styles.headerActions}>
            {/* Full CTA (desktop >= 1080px) */}
            <button className={styles.cta} type="button">
              <span>Racontez votre histoire</span>
              <svg
                className={styles.arrow}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
              <span className={styles.kbd}>&#x21B5;</span>
            </button>

            {/* Icon-only CTA (narrow screens < 1080px) */}
            <button
              className={styles.ctaIcon}
              type="button"
              aria-label="Racontez votre histoire"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M16.5 3.5 20 7l-9.5 9.5L5 17l0.5-5.5 11-8Z" />
                <path d="M14 6l3 3" />
              </svg>
            </button>

            {/* Mobile menu (<= 880px) */}
            <button
              className={styles.menuBtn}
              type="button"
              aria-label="Ouvrir le menu"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
