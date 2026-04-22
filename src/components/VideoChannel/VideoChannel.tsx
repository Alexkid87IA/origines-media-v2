"use client";

import { useState, useRef, useCallback } from "react";
import styles from "./VideoChannel.module.css";

/* ------------------------------------------------------------------ */
/*  Static data — extracted verbatim from homepage-v2.html             */
/* ------------------------------------------------------------------ */

type Filter = {
  slug: string;
  label: string;
  color?: string;
};

const FILTERS: Filter[] = [
  { slug: "all", label: "Tous" },
  { slug: "transmission", label: "Transmission", color: "#7B5CD6" },
  { slug: "etat-d-esprit", label: "\u00C9tat d\u2019esprit", color: "#2E94B5" },
  { slug: "il-etait-une-fois", label: "Il \u00E9tait une fois", color: "#C99B1E" },
  { slug: "secrets-pro", label: "Secrets pro.", color: "#3E7DD6" },
  { slug: "la-lettre", label: "La lettre", color: "#E67839" },
  { slug: "imagine", label: "Imagine", color: "#D64C90" },
];

type VideoCard = {
  href: string;
  img: string;
  duration: string;
  title: string;
  author: string;
  role: string;
  collection: string;
};

const VIDEOS: VideoCard[] = [
  {
    href: "/video/sommeil-enquete",
    img: "/videos/vid-01.jpg",
    duration: "24 min",
    title: "Le grand sommeil fran\u00E7ais.",
    author: "L\u00E9o Marchand",
    role: "Journaliste \u00B7 Studio Origines",
    collection: "il-etait-une-fois",
  },
  {
    href: "/video/procrastination-short",
    img: "/videos/vid-02.jpg",
    duration: "2 min",
    title: "Ce que cache la procrastination.",
    author: "Clara Lef\u00E8vre",
    role: "Psychologue clinicienne",
    collection: "etat-d-esprit",
  },
  {
    href: "/video/sens-du-silence",
    img: "/videos/vid-03.jpg",
    duration: "32 min",
    title: "Le sens du silence.",
    author: "Fr\u00E8re Samuel",
    role: "Moine b\u00E9n\u00E9dictin \u00B7 Auteur",
    collection: "transmission",
  },
  {
    href: "/video/ia-lente",
    img: "/videos/vid-04.jpg",
    duration: "8 min",
    title: "Le retour du num\u00E9rique lent.",
    author: "Nora Belkacem",
    role: "Designer \u00E9thique \u00B7 Slow Tech Lab",
    collection: "secrets-pro",
  },
  {
    href: "/video/heritage-silence-short",
    img: "/videos/vid-05.jpg",
    duration: "1 min",
    title: "Un h\u00E9ritage en silence.",
    author: "Marie Duclos",
    role: "T\u00E9moignage",
    collection: "transmission",
  },
  {
    href: "/video/demission-29-ans",
    img: "/videos/vid-06.jpg",
    duration: "18 min",
    title: "J\u2019ai d\u00E9missionn\u00E9 \u00E0 29 ans.",
    author: "Thomas Renard",
    role: "Ex-cadre \u00B7 Voyageur",
    collection: "secrets-pro",
  },
  {
    href: "/video/honte-et-parole",
    img: "/videos/vid-07.jpg",
    duration: "14 min",
    title: "La honte, en nous, sans nous.",
    author: "Dr. H\u00E9l\u00E8ne Moreau",
    role: "Psychiatre \u00B7 CHU Lyon",
    collection: "etat-d-esprit",
  },
  {
    href: "/video/soulages-vitraux",
    img: "/videos/vid-08.jpg",
    duration: "9 min",
    title: "Soulages, la lumi\u00E8re du noir.",
    author: "Anne-Sophie Vidal",
    role: "Historienne de l\u2019art",
    collection: "imagine",
  },
  {
    href: "/video/ennui-modernite",
    img: "/videos/vid-09.jpg",
    duration: "11 min",
    title: "Pourquoi on ne sait plus s\u2019ennuyer.",
    author: "Dr. Paul Girard",
    role: "Neuroscientifique \u00B7 CNRS",
    collection: "etat-d-esprit",
  },
  {
    href: "/video/ecole-du-dehors",
    img: "/videos/vid-10.jpg",
    duration: "15 min",
    title: "L\u2019\u00E9cole du dehors.",
    author: "Isabelle Peloux",
    role: "P\u00E9dagogue \u00B7 Fondatrice",
    collection: "la-lettre",
  },
];

/* ------------------------------------------------------------------ */
/*  Collections data                                                    */
/* ------------------------------------------------------------------ */

type Collection = {
  slug: string;
  label: string;
  color: string;
  description: string;
  episodeCount: number;
  posters: [string, string, string, string];
};

const COLLECTIONS: Collection[] = [
  {
    slug: "transmission",
    label: "Transmission",
    color: "#7B5CD6",
    description: "Ce qu\u2019on re\u00E7oit, ce qu\u2019on transmet, ce qu\u2019on transforme.",
    episodeCount: 24,
    posters: ["/videos/vid-03.jpg", "/videos/vid-05.jpg", "/covers/cover-01.jpg", "/recos/reco_livre.png"],
  },
  {
    slug: "etat-d-esprit",
    label: "\u00C9tat d\u2019esprit",
    color: "#2E94B5",
    description: "Explorer les m\u00E9canismes invisibles de notre vie int\u00E9rieure.",
    episodeCount: 18,
    posters: ["/videos/vid-02.jpg", "/videos/vid-07.jpg", "/videos/vid-09.jpg", "/recos/reco_podcast.png"],
  },
  {
    slug: "il-etait-une-fois",
    label: "Il \u00E9tait une fois",
    color: "#C99B1E",
    description: "Les histoires oubli\u00E9es qui \u00E9clairent le pr\u00E9sent.",
    episodeCount: 15,
    posters: ["/videos/vid-01.jpg", "/covers/cover-02.jpg", "/recos/reco_culture.png", "/recos/reco_film_serie.png"],
  },
  {
    slug: "secrets-pro",
    label: "Secrets pro.",
    color: "#3E7DD6",
    description: "Dans les coulisses des m\u00E9tiers qui fa\u00E7onnent le monde.",
    episodeCount: 21,
    posters: ["/videos/vid-04.jpg", "/videos/vid-06.jpg", "/covers/cover-03.jpg", "/recos/reco_produit.png"],
  },
  {
    slug: "la-lettre",
    label: "La lettre",
    color: "#E67839",
    description: "Des mots lus \u00E0 voix haute, des lettres qui r\u00E9sonnent.",
    episodeCount: 12,
    posters: ["/videos/vid-10.jpg", "/covers/cover-04.jpg", "/recos/reco_musique.png", "/recos/reco_social.png"],
  },
  {
    slug: "imagine",
    label: "Imagine",
    color: "#D64C90",
    description: "L\u2019art, la cr\u00E9ation et le regard qui d\u00E9place.",
    episodeCount: 9,
    posters: ["/videos/vid-08.jpg", "/covers/cover-05.jpg", "/recos/reco_activite.png", "/recos/reco_destination.png"],
  },
];

/* ------------------------------------------------------------------ */
/*  Arrow icons for carousel nav                                        */
/* ------------------------------------------------------------------ */
const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Play icon SVG (shared)                                             */
/* ------------------------------------------------------------------ */
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function VideoChannel() {
  const [activeFilter, setActiveFilter] = useState("all");
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(`.${styles.vcCollCard}`);
    if (!card) return;
    const gap = 20;
    const scrollAmount = (card.offsetWidth + gap) * direction;
    track.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }, []);

  return (
    <section className={styles.vc} aria-labelledby="vc-heading">
      {/* Chapter mark */}
      <div className={`${styles.chapterMark} mono`}>
        <span className={styles.cNum}>Ch.04</span>
        <span className={styles.cSep}>/</span>
        <span className={styles.cLabel}>Nos vid&eacute;os</span>
      </div>

      {/* Header */}
      <header className={styles.vcHead}>
        <div className={styles.vcLabel}>
          <span className={styles.vcKicker}>
            <span className={styles.vcKickerIcon} aria-hidden="true">
              <PlayIcon />
            </span>
            La Cha&icirc;ne &middot; 127 vid&eacute;os &middot; 6 collections
          </span>
          <h2 id="vc-heading" className={styles.vcTitle}>
            Regarder, <em>comprendre</em>.
          </h2>
          <p className={styles.vcDeck}>
            Documentaires, interviews, courts-m&eacute;trages &mdash; des vid&eacute;os qui
            prennent le temps d&rsquo;aller au fond des choses.
          </p>
        </div>
        <a href="/videos" className={styles.vcAll}>
          Toute la cha&icirc;ne <span aria-hidden="true">&rarr;</span>
        </a>
      </header>

      {/* Collection filters */}
      <nav className={styles.vcFilters} aria-label="Filtrer par collection">
        {FILTERS.map((f) => (
          <button
            key={f.slug}
            className={`${styles.vcFilter}${activeFilter === f.slug ? ` ${styles.isActive}` : ""}`}
            style={f.color ? ({ "--f-color": f.color } as React.CSSProperties) : undefined}
            onClick={() => setActiveFilter(f.slug)}
          >
            {f.label}
          </button>
        ))}
      </nav>

      {/* Video grid 5x2 */}
      <div className={styles.vcGrid}>
        {VIDEOS.map((v) => {
          const visible = activeFilter === "all" || v.collection === activeFilter;
          return (
            <article
              key={v.href}
              className={styles.vcCard}
              data-collection={v.collection}
              style={{ display: visible ? undefined : "none" }}
            >
              <a href={v.href} className={styles.vdsLink}>
                <figure className={styles.vcCardThumb}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.img}
                    alt=""
                    className={styles.vcCardImg}
                    loading="lazy"
                  />
                  <span className={styles.vcCardPlay} aria-hidden="true">
                    <PlayIcon />
                  </span>
                  <span className={styles.vcCardDur}>{v.duration}</span>
                </figure>
                <div className={styles.vcCardBody}>
                  <h3 className={styles.vcCardH}>{v.title}</h3>
                  <p className={styles.vcCardAuthor}>{v.author}</p>
                  <p className={styles.vcCardRole}>{v.role}</p>
                </div>
              </a>
            </article>
          );
        })}
      </div>

      {/* Collections carousel */}
      <div className={styles.vcCollections}>
        <div className={styles.vcCollectionsHead}>
          <h3 className={styles.vcCollectionsTitle}>Nos collections</h3>
          <div className={styles.vcCollectionsNav}>
            <button
              className={styles.vcCollNavBtn}
              onClick={() => scrollCarousel(-1)}
              aria-label="Collection précédente"
            >
              <ArrowLeft />
            </button>
            <button
              className={styles.vcCollNavBtn}
              onClick={() => scrollCarousel(1)}
              aria-label="Collection suivante"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className={styles.vcCollectionsTrack} ref={trackRef}>
          {COLLECTIONS.map((c) => (
            <article
              key={c.slug}
              className={styles.vcCollCard}
              style={{ "--coll-color": c.color } as React.CSSProperties}
            >
              <div className={styles.vcCollPosters}>
                {c.posters.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className={styles.vcCollPosterImg}
                    loading="lazy"
                  />
                ))}
              </div>
              <div className={styles.vcCollBody}>
                <span className={styles.vcCollCount}>{c.episodeCount} épisodes</span>
                <h4 className={styles.vcCollName}>{c.label}</h4>
                <p className={styles.vcCollDesc}>{c.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
