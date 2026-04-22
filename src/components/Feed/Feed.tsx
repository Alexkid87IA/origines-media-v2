"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import s from "./Feed.module.css";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Verticale =
  | "psychologie"
  | "societe"
  | "famille"
  | "voyage"
  | "spiritualite"
  | "carriere"
  | "art"
  | "sante"
  | "tech"
  | "business";

type SortMode = "recent" | "oldest" | "popular" | "alpha" | "shuffle";

interface FeedItemData {
  id: number;
  verticale: Verticale;
  date: string;
  popularity: number;
  title: string;
  href: string;
  imgSrc: string;
  imgAlt: string;
  timeLabel: string;
  format: string;
  headline: string;
  headlineEm: string;
  excerpt: string;
  author: string;
  readTime: string;
  catColor: string;
  catDark: string;
  isPaywall?: boolean;
  isVideo?: boolean;
  schemaType: string;
}

interface FilterDef {
  key: string;
  label: string;
  count: number;
  chipColor?: string;
}

interface PillDef {
  label: string;
  cssVar: string;
}

/* ------------------------------------------------------------------ */
/*  Static data — extracted from HTML                                  */
/* ------------------------------------------------------------------ */

const TOTAL_ARTICLES = 151;

const FILTERS: FilterDef[] = [
  { key: "all", label: "Tous", count: 151 },
  { key: "psychologie", label: "Psychologie", count: 21, chipColor: "#7B5CD6" },
  { key: "societe", label: "Société", count: 13, chipColor: "#E67839" },
  { key: "famille", label: "Famille", count: 13, chipColor: "#C99B1E" },
  { key: "voyage", label: "Voyage", count: 14, chipColor: "#2E9B74" },
  { key: "spiritualite", label: "Spiritualité", count: 13, chipColor: "#5A66D6" },
  { key: "carriere", label: "Carrière", count: 13, chipColor: "#3E7DD6" },
  { key: "art", label: "Art & Créativité", count: 13, chipColor: "#D64C90" },
  { key: "sante", label: "Santé", count: 25, chipColor: "#5AA352" },
  { key: "tech", label: "Tech", count: 13, chipColor: "#2E94B5" },
  { key: "business", label: "Business", count: 13, chipColor: "#1EA0A3" },
];

const PILLS: PillDef[] = [
  { label: "Psychologie", cssVar: "var(--c-psychologie)" },
  { label: "Société", cssVar: "var(--c-societe)" },
  { label: "Famille", cssVar: "var(--c-famille)" },
  { label: "Voyage", cssVar: "var(--c-voyage)" },
  { label: "Spiritualité", cssVar: "var(--c-spiritualite)" },
  { label: "Carrière", cssVar: "var(--c-carriere)" },
  { label: "Art", cssVar: "var(--c-art)" },
  { label: "Santé", cssVar: "var(--c-sante)" },
  { label: "Tech", cssVar: "var(--c-tech)" },
  { label: "Business", cssVar: "var(--c-business)" },
];

const FEED_ITEMS: FeedItemData[] = [
  {
    id: 1,
    verticale: "voyage",
    date: "2026-04-21T14:20",
    popularity: 5800,
    title: "2 200 kilomètres",
    href: "/article/2200-kilometres",
    imgSrc: "/covers/cover-02.jpg",
    imgAlt: "2 200 kilomètres à pied sur la via Francigena — récit Voyage",
    timeLabel: "il y a 2 min",
    format: "Récit · Voyage",
    headline: "2 200 kilomètres pour cesser ",
    headlineEm: "d'avoir peur",
    excerpt: "Un matin, elle est partie. Sac à dos, pas de retour prévu. 87 jours plus tard, elle avait traversé trois pays — et compris quelque chose.",
    author: "Camille Dufresne",
    readTime: "18 min",
    catColor: "#2E9B74",
    catDark: "#0A6848",
    schemaType: "Article",
  },
  {
    id: 2,
    verticale: "societe",
    date: "2026-04-21T13:48",
    popularity: 12400,
    title: "Le grand sommeil français",
    href: "/video/sommeil-enquete",
    imgSrc: "/covers/cover-03.jpg",
    imgAlt: "Le grand sommeil français — enquête vidéo Société",
    timeLabel: "il y a 34 min",
    format: "Vidéo · Société",
    headline: "Le ",
    headlineEm: "grand sommeil",
    excerpt: "On dort de moins en moins, mais personne n'en parle. Enquête sur un silence collectif.",
    author: "Studio Origines",
    readTime: "24:15",
    catColor: "#E67839",
    catDark: "#B04E15",
    isVideo: true,
    schemaType: "VideoObject",
  },
  {
    id: 3,
    verticale: "famille",
    date: "2026-04-21T12:22",
    popularity: 3200,
    title: "La lettre que je nai jamais envoyee",
    href: "/histoire/la-lettre-que-j-ai-jamais-envoyee",
    imgSrc: "/histoires/histoire_relations_famille.png",
    imgAlt: "La lettre que je n'ai jamais envoyée — histoire lecteur Famille",
    timeLabel: "il y a 2 h",
    format: "Histoire · Famille",
    headline: "La ",
    headlineEm: "lettre",
    excerpt: "Elle l'a écrite il y a dix ans. Elle ne l'a jamais envoyée. Aujourd'hui, elle la publie ici.",
    author: "Mathilde, 34 ans",
    readTime: "12 min",
    catColor: "#C99B1E",
    catDark: "#8A6700",
    schemaType: "SocialMediaPosting",
  },
  {
    id: 4,
    verticale: "societe",
    date: "2026-04-20T16:22",
    popularity: 9100,
    title: "Six mois dans une famille",
    href: "/immersions/six-mois-famille-cisse",
    imgSrc: "/covers/cover-05.jpg",
    imgAlt: "Six mois dans une famille qui ne se parlait plus — immersion Société",
    timeLabel: "hier, 16:22",
    format: "Immersion · Société",
    headline: "Six mois dans une famille qui ",
    headlineEm: "ne se parlait plus",
    excerpt: "Les Cissé ne se parlaient plus depuis trois ans. Nos reporters ont vécu avec eux. Voici ce qu'ils ont vu.",
    author: "Camille + Léo",
    readTime: "34 min",
    catColor: "#E67839",
    catDark: "#B04E15",
    isPaywall: true,
    schemaType: "Article",
  },
  {
    id: 5,
    verticale: "psychologie",
    date: "2026-04-20T09:14",
    popularity: 4827,
    title: "Ledition du dimanche",
    href: "/newsletter/n-42",
    imgSrc: "/covers/cover-01.jpg",
    imgAlt: "L'édition du dimanche — newsletter N° 42",
    timeLabel: "hier, 09:14",
    format: "Newsletter · N° 42",
    headline: "",
    headlineEm: "L'édition",
    excerpt: "Chaque dimanche, le meilleur de la semaine en un seul email. Lecture, musique, et un mot de la rédac.",
    author: "La rédaction",
    readTime: "6 min",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
    schemaType: "Article",
  },
  {
    id: 6,
    verticale: "art",
    date: "2026-04-19T10:00",
    popularity: 2800,
    title: "Les lettres de Drancy",
    href: "/recommandations/lettre-a-drancy",
    imgSrc: "/recos/reco_livre.png",
    imgAlt: "Les lettres de Drancy d'Esther Mandelstam — recommandation livre",
    timeLabel: "il y a 2 j",
    format: "Reco · Livre",
    headline: "Les lettres de ",
    headlineEm: "Drancy",
    excerpt: "82 lettres jamais envoyées, exhumées dans un grenier parisien. Un recueil bouleversant.",
    author: "Choisi par Camille D.",
    readTime: "★ Coup de cœur",
    catColor: "#D64C90",
    catDark: "#A01A5F",
    schemaType: "Review",
  },
  {
    id: 7,
    verticale: "tech",
    date: "2026-04-18T14:00",
    popularity: 6400,
    title: "Le retour du numerique lent",
    href: "/article/numerique-lent",
    imgSrc: "/covers/cover-04.jpg",
    imgAlt: "Le retour du numérique lent — article Tech",
    timeLabel: "il y a 3 j",
    format: "Article · Tech",
    headline: "Le retour du ",
    headlineEm: "numérique lent",
    excerpt: "Moins d'écrans, plus de présence. Un mouvement grandit — et il ne vient pas d'où on croit.",
    author: "Léo Marchand",
    readTime: "5 min",
    catColor: "#2E94B5",
    catDark: "#0A6383",
    schemaType: "Article",
  },
  {
    id: 8,
    verticale: "sante",
    date: "2026-04-17T09:30",
    popularity: 8200,
    title: "Respirer dabord",
    href: "/video/respiration-short",
    imgSrc: "/recos/reco_activite.png",
    imgAlt: "Respirer, d'abord — short Santé",
    timeLabel: "il y a 4 j",
    format: "Short · Santé",
    headline: "",
    headlineEm: "Respirer",
    excerpt: "Trois exercices. Deux minutes. Un short à revoir quand tout va trop vite.",
    author: "Studio Origines",
    readTime: "1:32",
    catColor: "#5AA352",
    catDark: "#2A6F22",
    isVideo: true,
    schemaType: "VideoObject",
  },
  {
    id: 9,
    verticale: "spiritualite",
    date: "2026-04-16T12:00",
    popularity: 3900,
    title: "Le silence dernier luxe collectif",
    href: "/article/silence-moderne",
    imgSrc: "/recos/reco_culture.png",
    imgAlt: "Le silence moderne — essai Spiritualité",
    timeLabel: "il y a 5 j",
    format: "Essai · Spiritualité",
    headline: "Le silence, le dernier ",
    headlineEm: "luxe collectif",
    excerpt: "On ne l'achète pas, mais on le perd chaque jour un peu plus. Essai sur ce qui disparaît sans bruit.",
    author: "Mathilde Aubry",
    readTime: "18 min",
    catColor: "#5A66D6",
    catDark: "#2A34A0",
    schemaType: "Article",
  },
  {
    id: 10,
    verticale: "carriere",
    date: "2026-04-15T10:45",
    popularity: 11500,
    title: "Jai demissionne a 29 ans",
    href: "/article/demission-29-ans",
    imgSrc: "/recos/reco_produit.png",
    imgAlt: "J'ai démissionné à 29 ans — portrait Carrière",
    timeLabel: "il y a 6 j",
    format: "Portrait · Carrière",
    headline: "J'ai démissionné à ",
    headlineEm: "29 ans",
    excerpt: "Pas de plan B, pas de filet. Juste une certitude : ce n'était plus possible. Portrait d'un saut dans le vide.",
    author: "Léo Marchand",
    readTime: "14 min",
    catColor: "#3E7DD6",
    catDark: "#1A4FA0",
    schemaType: "Article",
  },
  {
    id: 11,
    verticale: "art",
    date: "2026-04-14T15:00",
    popularity: 7300,
    title: "Soulages la lumiere du noir",
    href: "/video/soulages-vitraux",
    imgSrc: "/recos/reco_musique.png",
    imgAlt: "Les derniers vitraux de Pierre Soulages — portrait Art",
    timeLabel: "il y a 7 j",
    format: "Vidéo · Art",
    headline: "Soulages, ",
    headlineEm: "la lumière",
    excerpt: "Ses derniers vitraux capturent ce que la peinture ne pouvait plus dire. Documentaire inédit.",
    author: "Studio Origines",
    readTime: "9:12",
    catColor: "#D64C90",
    catDark: "#A01A5F",
    isVideo: true,
    schemaType: "VideoObject",
  },
  {
    id: 12,
    verticale: "business",
    date: "2026-04-13T11:00",
    popularity: 5100,
    title: "Le travail a-t-il encore du sens",
    href: "/article/travail-sens",
    imgSrc: "/recos/reco_podcast.png",
    imgAlt: "Le travail a-t-il encore un sens — enquête Business",
    timeLabel: "il y a 8 j",
    format: "Enquête · Business",
    headline: "Le travail a-t-il encore ",
    headlineEm: "du sens",
    excerpt: "Entre bullshit jobs et quête de vocation, enquête sur un malaise générationnel.",
    author: "Léo Marchand",
    readTime: "22 min",
    catColor: "#1EA0A3",
    catDark: "#006D70",
    schemaType: "Article",
  },
  {
    id: 13,
    verticale: "psychologie",
    date: "2026-04-12T09:00",
    popularity: 14200,
    title: "Pourquoi on ne finit jamais rien",
    href: "/article/procrastination-honte",
    imgSrc: "/recos/reco_livre.png",
    imgAlt: "Procrastination — article Psychologie",
    timeLabel: "il y a 9 j",
    format: "Article · Psychologie",
    headline: "Pourquoi on ne finit ",
    headlineEm: "jamais rien",
    excerpt: "Ce n'est pas de la paresse. C'est autre chose — et la psychologie commence à comprendre quoi.",
    author: "Émilie Roux",
    readTime: "24 min",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
    schemaType: "Article",
  },
  {
    id: 14,
    verticale: "famille",
    date: "2026-04-11T16:30",
    popularity: 6800,
    title: "Ma mere ne veut plus quon se voie",
    href: "/article/rupture-mere-fille",
    imgSrc: "/histoires/histoire_emotions_bienetre.png",
    imgAlt: "Rupture mère-fille — portrait Famille",
    timeLabel: "il y a 10 j",
    format: "Portrait · Famille",
    headline: "Ma mère ne veut ",
    headlineEm: "plus qu'on se voie",
    excerpt: "Un jour, le téléphone a cessé de sonner. L'histoire d'une rupture qu'on ne choisit pas.",
    author: "Mathilde Aubry",
    readTime: "16 min",
    catColor: "#C99B1E",
    catDark: "#8A6700",
    schemaType: "Article",
  },
  {
    id: 15,
    verticale: "sante",
    date: "2026-04-09T10:00",
    popularity: 4200,
    title: "Ce que lalimentation change au sommeil",
    href: "/article/nourriture-sommeil",
    imgSrc: "/recos/reco_destination.png",
    imgAlt: "Alimentation et sommeil — reportage Santé",
    timeLabel: "il y a 12 j",
    format: "Reportage · Santé",
    headline: "Ce que l'alimentation change ",
    headlineEm: "au sommeil",
    excerpt: "On sait que le café empêche de dormir. Mais le reste ? Ce que la science dit vraiment.",
    author: "Émilie Roux",
    readTime: "11 min",
    catColor: "#5AA352",
    catDark: "#2A6F22",
    schemaType: "Article",
  },
  {
    id: 16,
    verticale: "voyage",
    date: "2026-04-07T14:00",
    popularity: 9800,
    title: "La ou la mer eclaire les montagnes",
    href: "/article/lofoten-lumiere",
    imgSrc: "/recos/reco_activite.png",
    imgAlt: "Îles Lofoten — récit Voyage",
    timeLabel: "il y a 14 j",
    format: "Récit · Voyage",
    headline: "Là où la mer ",
    headlineEm: "éclaire",
    excerpt: "Quarante heures de train depuis Oslo. Des cabanes rouges, une lumière qui ne ressemble à rien.",
    author: "Camille Dufresne",
    readTime: "16 min",
    catColor: "#2E9B74",
    catDark: "#0A6848",
    schemaType: "Article",
  },
];

/* Full headline text after the <em> — extracted from the HTML */
const HEADLINE_SUFFIX: Record<number, string> = {
  1: ".",               // 2 200 kilomètres pour cesser <em>d'avoir peur</em>.
  2: " français.",      // Le <em>grand sommeil</em> français.
  3: " que je n'ai jamais envoyée.", // La <em>lettre</em> que je n'ai jamais envoyée.
  4: ".",               // Six mois dans une famille qui <em>ne se parlait plus</em>.
  5: " du dimanche.",   // <em>L'édition</em> du dimanche.
  6: ", E. Mandelstam.", // Les lettres de <em>Drancy</em>, E. Mandelstam.
  7: ".",               // Le retour du <em>numérique lent</em>.
  8: ", d'abord.",      // <em>Respirer</em>, d'abord.
  9: ".",               // Le silence, le dernier <em>luxe collectif</em>.
  10: ", sans plan B.", // J'ai démissionné à <em>29 ans</em>, sans plan B.
  11: " du noir.",      // Soulages, <em>la lumière</em> du noir.
  12: " ?",             // Le travail a-t-il encore <em>du sens</em> ?
  13: ".",              // Pourquoi on ne finit <em>jamais rien</em>.
  14: ".",              // Ma mère ne veut <em>plus qu'on se voie</em>.
  15: ".",              // Ce que l'alimentation change <em>au sommeil</em>.
  16: " les montagnes.", // Là où la mer <em>éclaire</em> les montagnes.
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Fisher-Yates shuffle */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** NFD accent normalization for alphabetical sort */
function normalize(str: string): string {
  return (str || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Feed() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [enteringIds, setEnteringIds] = useState<Set<number>>(new Set());
  const prevFilterRef = useRef("all");

  /* ── Sort logic ── */
  const sortedItems = useMemo(() => {
    const items = [...FEED_ITEMS];
    switch (sortMode) {
      case "recent":
        return items.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      case "oldest":
        return items.sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
      case "popular":
        return items.sort((a, b) => b.popularity - a.popularity);
      case "alpha":
        return items.sort((a, b) =>
          normalize(a.title).localeCompare(normalize(b.title), "fr")
        );
      case "shuffle":
        return shuffle(items);
      default:
        return items;
    }
  }, [sortMode]);

  /* ── Filter logic ── */
  const visibleItems = useMemo(
    () =>
      activeFilter === "all"
        ? sortedItems
        : sortedItems.filter((item) => item.verticale === activeFilter),
    [sortedItems, activeFilter]
  );

  const visibleCount = visibleItems.length;

  /* ── Filter label ── */
  const filterLabelText = useMemo(() => {
    if (activeFilter === "all") return "Toutes catégories";
    const found = FILTERS.find((f) => f.key === activeFilter);
    return found?.label ?? "Toutes catégories";
  }, [activeFilter]);

  /* ── Handle filter click ── */
  const handleFilterClick = useCallback(
    (filterKey: string) => {
      if (filterKey === activeFilter) return;
      const prev = activeFilter;
      prevFilterRef.current = prev;
      setActiveFilter(filterKey);

      // Mark items that are newly entering (were hidden, now shown)
      const prevVisible = new Set(
        (prev === "all"
          ? FEED_ITEMS
          : FEED_ITEMS.filter((item) => item.verticale === prev)
        ).map((item) => item.id)
      );
      const nextVisible =
        filterKey === "all"
          ? FEED_ITEMS
          : FEED_ITEMS.filter((item) => item.verticale === filterKey);

      const newlyVisible = new Set(
        nextVisible.filter((item) => !prevVisible.has(item.id)).map((item) => item.id)
      );

      if (newlyVisible.size > 0) {
        setEnteringIds(newlyVisible);
        // Clear entering state after animation completes
        setTimeout(() => {
          setEnteringIds(new Set());
        }, 500);
      }
    },
    [activeFilter]
  );

  /* ── Handle sort change ── */
  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSortMode(e.target.value as SortMode);
    },
    []
  );

  /* ── Visible item IDs set for quick lookup ── */
  const visibleIds = useMemo(
    () => new Set(visibleItems.map((item) => item.id)),
    [visibleItems]
  );

  return (
    <section
      className={s.feed}
      aria-labelledby="feed-heading"
    >
      {/* Chapter mark — Brand Bible pattern */}
      <div className={s.feedChapter} aria-hidden="true">
        <span className={s.feedChapterNum}>02</span>
        <span className={s.feedChapterRule} />
        <span>Dernières publications</span>
      </div>

      <header className={s.feedHead}>
        <div className={s.feedLabel}>
          <span className={s.feedKicker}>
            <span className={s.feedKickerPulse} aria-hidden="true" />
            Explorer ·{" "}
            <span>{visibleCount}</span> articles affichés sur{" "}
            <span>{TOTAL_ARTICLES}</span>
          </span>
          <h2 id="feed-heading" className={s.feedTitle}>
            Nos articles, <em>chaque univers</em>.
          </h2>
          <p className={s.feedDeck}>
            Naviguez par thématique, ou laissez-vous guider au hasard.
          </p>
        </div>
        <a
          className={s.feedAll}
          href="/articles"
          aria-label="Voir tous les articles"
        >
          Tous les articles
          <span className={s.feedAllCount}>{TOTAL_ARTICLES}</span>
          <span className={s.feedAllArrow} aria-hidden="true">
            →
          </span>
        </a>
      </header>

      {/* Filtres verticales — 10 catégories + "Tous" */}
      <nav className={s.feedFilters} aria-label="Filtrer par univers">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={`${s.feedFilter}${
              activeFilter === filter.key ? ` ${s.feedFilterActive}` : ""
            }`}
            data-filter={filter.key}
            onClick={() => handleFilterClick(filter.key)}
            style={
              filter.chipColor
                ? ({ "--chip-color": filter.chipColor } as React.CSSProperties)
                : undefined
            }
          >
            <span
              className={`${s.feedFilterDot}${
                filter.key === "all" ? ` ${s.feedFilterDotAll}` : ""
              }`}
            />
            {filter.label}
            <span className={s.feedFilterCount}>{filter.count}</span>
          </button>
        ))}
      </nav>

      {/* Toolbar : compteur + sélecteur de tri */}
      <div className={s.feedToolbar}>
        <span className={s.feedToolbarCount}>
          <strong>{visibleCount}</strong> articles
          <span className={s.feedToolbarSep} aria-hidden="true">
            ·
          </span>
          <span className={s.feedFilterLabel}>{filterLabelText}</span>
        </span>
        <div className={s.feedSort}>
          <label htmlFor="feed-sort-select" className={s.feedSortLabel}>
            Trier par
          </label>
          <div className={s.feedSortWrap}>
            <select
              id="feed-sort-select"
              className={s.feedSortSelect}
              aria-label="Trier les articles par"
              value={sortMode}
              onChange={handleSortChange}
            >
              <option value="recent">Plus récents</option>
              <option value="oldest">Plus anciens</option>
              <option value="popular">Plus populaires</option>
              <option value="alpha">A → Z</option>
              <option value="shuffle">Au hasard</option>
            </select>
            <svg
              className={s.feedSortChevron}
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              width="12"
              height="12"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </div>
        </div>
      </div>

      <ol
        className={s.feedGrid}
        aria-label="Articles du site"
      >
        {sortedItems.map((item) => {
          const visible = visibleIds.has(item.id);
          const entering = enteringIds.has(item.id);
          const suffix = HEADLINE_SUFFIX[item.id] ?? ".";

          return (
            <li
              key={item.id}
              className={`${s.feedItem}${
                item.isPaywall ? ` ${s.feedItemPaywall}` : ""
              }${!visible ? ` ${s.isFilteredOut}` : ""}${
                entering ? ` ${s.feedEntering}` : ""
              }`}
              style={
                {
                  "--cat-color": item.catColor,
                  "--cat-dark": item.catDark,
                  ...(entering
                    ? {
                        animationDelay: `${
                          visibleItems.indexOf(item) * 40
                        }ms`,
                      }
                    : {}),
                } as React.CSSProperties
              }
              itemScope
              itemType={`https://schema.org/${item.schemaType}`}
            >
              <a href={item.href} className={s.feedLink} itemProp="url">
                <figure className={s.feedThumb} itemProp="image">
                  <img
                    src={item.imgSrc}
                    alt={item.imgAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  {item.isVideo && (
                    <span className={s.feedThumbBadge} aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="8"
                        height="8"
                      >
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    </span>
                  )}
                  {item.isPaywall && (
                    <span className={s.feedThumbLock} aria-hidden="true">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        width="9"
                        height="9"
                      >
                        <rect x="3" y="7" width="10" height="7" rx="1" />
                        <path d="M5 7V5a3 3 0 0 1 6 0v2" />
                      </svg>
                    </span>
                  )}
                </figure>
                <div className={s.feedBody}>
                  <div className={s.feedMeta}>
                    <span className={s.feedDot} aria-hidden="true" />
                    <time
                      className={s.feedTime}
                      itemProp={
                        item.schemaType === "VideoObject"
                          ? "uploadDate"
                          : "datePublished"
                      }
                      dateTime={item.date}
                    >
                      {item.timeLabel}
                    </time>
                    <span className={s.feedSep} aria-hidden="true">
                      ·
                    </span>
                    <span className={s.feedFormat}>{item.format}</span>
                  </div>
                  <h3
                    className={s.feedH}
                    itemProp={
                      item.schemaType === "VideoObject" ||
                      item.schemaType === "Review"
                        ? "name"
                        : "headline"
                    }
                  >
                    {item.headline}
                    <em>{item.headlineEm}</em>
                    {suffix}
                  </h3>
                  {item.excerpt && (
                    <p className={s.feedExcerpt}>{item.excerpt}</p>
                  )}
                  <footer className={s.feedFoot}>
                    <span
                      itemProp="author"
                      itemScope
                      itemType="https://schema.org/Person"
                    >
                      <span itemProp="name">{item.author}</span>
                    </span>
                    <span className={s.feedSep} aria-hidden="true">
                      ·
                    </span>
                    <span>{item.readTime}</span>
                    <span className={s.feedFootRead} aria-hidden="true">
                      Lire →
                    </span>
                  </footer>
                </div>
              </a>
            </li>
          );
        })}

        {/* CTA cassure — bande encre + pastilles univers */}
        <li className={s.feedGridCta}>
          <a href="/articles" className={s.feedGridCtaLink}>
            {/* Colonne gauche : nombre monumental */}
            <span className={s.feedGridCtaLeft}>
              <span className={s.feedGridCtaNum}>{TOTAL_ARTICLES}</span>
              <span className={s.feedGridCtaItalic}>histoires à explorer</span>
            </span>

            {/* Colonne droite : univers + action */}
            <span className={s.feedGridCtaRight}>
              <span className={s.feedGridCtaUniversLabel}>10 univers</span>
              <span className={s.feedGridCtaPills}>
                {PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={s.feedGridCtaPill}
                    style={{ "--pill": pill.cssVar } as React.CSSProperties}
                  >
                    {pill.label}
                  </span>
                ))}
              </span>
              <span className={s.feedGridCtaRule} aria-hidden="true" />
              <span className={s.feedGridCtaAction}>
                <span className={s.feedGridCtaLabel}>Tous les articles</span>
                <svg
                  className={s.feedGridCtaArrow}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </a>
        </li>
      </ol>

      {/* Message "aucun résultat" affiché si filtre vide */}
      {visibleCount === 0 && (
        <p className={s.feedEmpty}>
          Aucun article pour cet univers dans la sélection du mois.{" "}
          <a href="/articles">Voir tous les articles →</a>
        </p>
      )}
    </section>
  );
}
