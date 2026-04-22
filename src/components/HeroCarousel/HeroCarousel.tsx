"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./HeroCarousel.module.css";

/* ------------------------------------------------------------------ */
/*  Category palette — Brand Bible tokens                              */
/* ------------------------------------------------------------------ */

interface CatPalette {
  label: string;
  light: string;
  mid: string;
  dark: string;
}

const CATS: Record<string, CatPalette> = {
  psychologie:  { label: "Psychologie",      light: "#A78BE8", mid: "#7B5CD6", dark: "#4A2FA8" },
  societe:      { label: "Societe",          light: "#F5A878", mid: "#E67839", dark: "#B04E15" },
  famille:      { label: "Famille",          light: "#E8C872", mid: "#C99B1E", dark: "#8A6700" },
  voyage:       { label: "Voyage",           light: "#6FC9A6", mid: "#2E9B74", dark: "#0A6848" },
  spiritualite: { label: "Spiritualite",     light: "#9098E8", mid: "#5A66D6", dark: "#2A34A0" },
  carriere:     { label: "Carriere",         light: "#7AA8E8", mid: "#3E7DD6", dark: "#1A4FA0" },
  art:          { label: "Art & Creativite", light: "#E88AB8", mid: "#D64C90", dark: "#A01A5F" },
  sante:        { label: "Sante",            light: "#8FD088", mid: "#5AA352", dark: "#2A6F22" },
  tech:         { label: "Tech",             light: "#6FC5DE", mid: "#2E94B5", dark: "#0A6383" },
  business:     { label: "Business",         light: "#5FCED0", mid: "#1EA0A3", dark: "#006D70" },
};

/* ------------------------------------------------------------------ */
/*  Slide data                                                         */
/* ------------------------------------------------------------------ */

interface Slide {
  category: string;
  meta: string;
  title: string;
  deck: string;
  author: string;
  readtime: string;
  href: string;
  caption: string;
  image: string;
  coverStart: number;
  coverFocusX: number;
  coverFocusY: number;
  coverZoom: number;
}

const SLIDES: Slide[] = [
  {
    category: "psychologie",
    meta: "Enquete \u00B7 N\u00B009",
    title: "Pourquoi on ne finit jamais rien.",
    deck: "Derriere ce qu\u2019on appelle un manque de motivation se cache autre chose\u00A0: un cerveau qui tourne trop vite, et une honte qu\u2019on ne sait pas nommer.",
    author: "Emilie Roux",
    readtime: "Lecture 24 min",
    href: "/article/pourquoi-on-ne-finit-jamais-rien",
    caption: "Portrait \u00B7 Emilie Roux pour Origines",
    image: "/covers/cover-01.jpg",
    coverStart: 46,
    coverFocusX: 70,
    coverFocusY: 38,
    coverZoom: 115,
  },
  {
    category: "voyage",
    meta: "Recit \u00B7 N\u00B004",
    title: "2\u00A0200 kilometres pour cesser d\u2019avoir peur.",
    deck: "Trois mois sur la via Francigena, seul, avec une question en tete. On revient rarement d\u2019une longue marche tel qu\u2019on en est parti.",
    author: "Camille Dufresne",
    readtime: "Lecture 18 min",
    href: "/article/2200-kilometres",
    caption: "Photo \u00B7 Camille Dufresne",
    image: "/covers/cover-02.jpg",
    coverStart: 46,
    coverFocusX: 50,
    coverFocusY: 45,
    coverZoom: 115,
  },
  {
    category: "societe",
    meta: "Enquete \u00B7 N\u00B007",
    title: "On dort mal. Et on ne sait plus depuis quand.",
    deck: "La moitie des Francais se plaignent de leur sommeil. Les scientifiques cherchent pourquoi. Plongee dans une epidemie silencieuse.",
    author: "Leo Marchand",
    readtime: "Lecture 22 min",
    href: "/article/on-dort-mal",
    caption: "Illustration \u00B7 Studio Origines",
    image: "/covers/cover-03.jpg",
    coverStart: 46,
    coverFocusX: 55,
    coverFocusY: 40,
    coverZoom: 115,
  },
  {
    category: "spiritualite",
    meta: "Portrait \u00B7 N\u00B009",
    title: "Trois jours de silence a l\u2019abbaye de Citeaux.",
    deck: "Ne rien dire pendant 72 heures, ca fait quoi exactement. Immersion chez ceux qui ont choisi le retrait comme une autre facon d\u2019etre present.",
    author: "Camille Dufresne",
    readtime: "Lecture 14 min",
    href: "/article/silence-abbaye",
    caption: "Reportage \u00B7 Abbaye de Citeaux",
    image: "/covers/cover-04.jpg",
    coverStart: 46,
    coverFocusX: 55,
    coverFocusY: 40,
    coverZoom: 115,
  },
  {
    category: "famille",
    meta: "Recit \u00B7 N\u00B012",
    title: "Ma mere ne veut plus qu\u2019on se voie.",
    deck: "La rupture entre parents et enfants adultes progresse en silence. Trois histoires, trois manieres de l\u2019accepter \u2014 ou pas.",
    author: "Mathilde Aubry",
    readtime: "Lecture 16 min",
    href: "/article/rupture-mere-fille",
    caption: "Portrait \u00B7 Mathilde Aubry",
    image: "/covers/cover-05.jpg",
    coverStart: 46,
    coverFocusX: 50,
    coverFocusY: 45,
    coverZoom: 115,
  },
];

/* ------------------------------------------------------------------ */
/*  SEO hidden slides (crawlable but visually hidden)                  */
/* ------------------------------------------------------------------ */

const SEO_SLIDES = [
  {
    href: "/article/2200-kilometres",
    headline: "2 200 kilometres pour cesser d\u2019avoir peur.",
    section: "Voyage",
    author: "Camille Dufresne",
    date: "2026-04-20",
    dateLabel: "20 avril 2026",
  },
  {
    href: "/article/on-dort-mal",
    headline: "On dort mal. Et on ne sait plus depuis quand.",
    section: "Societe",
    author: "Leo Marchand",
    date: "2026-04-19",
    dateLabel: "19 avril 2026",
  },
  {
    href: "/article/silence-abbaye",
    headline: "Trois jours de silence a l\u2019abbaye de Citeaux.",
    section: "Spiritualite",
    author: "Camille Dufresne",
    date: "2026-04-18",
    dateLabel: "18 avril 2026",
  },
  {
    href: "/article/rupture-mere-fille",
    headline: "Ma mere ne veut plus qu\u2019on se voie.",
    section: "Famille",
    author: "Mathilde Aubry",
    date: "2026-04-17",
    dateLabel: "17 avril 2026",
  },
];

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const AUTOPLAY_MS = 8000;
const TRANSITION_MS = 420;

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  /* Current slide data */
  const slide = SLIDES[currentIndex];
  const cat = CATS[slide.category] ?? CATS.psychologie;

  /* ---- Render helper: format counter ---- */
  const pad = (n: number) => String(n).padStart(2, "0");

  /* ---- Slide transition (420ms fade) ---- */
  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentIndex || isTransitioning) return;
      const total = SLIDES.length;
      const target = ((nextIndex % total) + total) % total;

      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentIndex(target);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(false);
          });
        });
      }, TRANSITION_MS);
    },
    [currentIndex, isTransitioning]
  );

  const next = useCallback(() => goToSlide(currentIndex + 1), [goToSlide, currentIndex]);
  const prev = useCallback(() => goToSlide(currentIndex - 1), [goToSlide, currentIndex]);

  /* ---- Autoplay ---- */
  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIdx = (prev + 1) % SLIDES.length;
        /* We trigger a transition inline here to avoid stale closures */
        return nextIdx;
      });
    }, AUTOPLAY_MS);
  }, [stopAutoplay]);

  /*
   * Note: autoplay via setInterval directly setting setCurrentIndex
   * won't trigger the fade transition. We use a ref-based approach instead.
   */
  const autoNextRef = useRef(next);
  autoNextRef.current = next;

  const startAutoplayWithTransition = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      autoNextRef.current();
    }, AUTOPLAY_MS);
  }, [stopAutoplay]);

  const restartAutoplay = useCallback(() => {
    stopAutoplay();
    startAutoplayWithTransition();
  }, [stopAutoplay, startAutoplayWithTransition]);

  /* Start autoplay on mount */
  useEffect(() => {
    startAutoplayWithTransition();
    return stopAutoplay;
  }, [startAutoplayWithTransition, stopAutoplay]);

  /* Pause on visibility change */
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplayWithTransition();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [stopAutoplay, startAutoplayWithTransition]);

  /* Keyboard navigation (only when hero is in view) */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const grid = gridRef.current;
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      const heroInView = rect.bottom > 0 && rect.top < window.innerHeight;
      if (!heroInView) return;

      if (e.key === "ArrowLeft") {
        prev();
        restartAutoplay();
      }
      if (e.key === "ArrowRight") {
        next();
        restartAutoplay();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev, restartAutoplay]);

  /* ---- Cover CSS variables ---- */
  const coverStyle: React.CSSProperties = {
    "--cover-src": `url('${slide.image}')`,
    "--cover-start": `${slide.coverStart}%`,
    "--cover-focus-x": `${slide.coverFocusX}%`,
    "--cover-focus-y": `${slide.coverFocusY}%`,
    "--cover-zoom": `${slide.coverZoom}%`,
  } as React.CSSProperties;

  /* ---- Class helpers ---- */
  const gridClasses = [
    styles.heroGrid,
    isTransitioning ? styles.isTransitioning : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={styles.hero}
    >
      {/* Watermark */}
      <div className={styles.watermark} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/logo-black.png" alt="" />
      </div>

      <div className="container">
        {/* Chapter mark */}
        <div className={`${styles.chapterMark} mono`}>
          <span className={styles.cNum}>Ch.01</span>
          <span className={styles.cSep}>/</span>
          <span className={styles.cLabel}>La une du jour</span>

          <div
            className={styles.slideNav}
            role="group"
            aria-label="Navigation carrousel"
          >
            <button
              className={styles.slideBtn}
              type="button"
              aria-label="Une precedente"
              onClick={() => { prev(); restartAutoplay(); }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <span className={styles.slideCounter}>
              <span className={styles.num}>{pad(currentIndex + 1)}</span>
              <span className={styles.slash}>/</span>
              <span className={styles.tot}>{pad(SLIDES.length)}</span>
            </span>

            <button
              className={styles.slideBtn}
              type="button"
              aria-label="Une suivante"
              onClick={() => { next(); restartAutoplay(); }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>

            {/* Progress dots */}
            <span className={styles.slideDots} aria-hidden="true">
              {SLIDES.map((_, i) => (
                <span
                  key={i}
                  className={`${styles.dot} ${i === currentIndex ? styles.isActive : ""}`}
                  data-i={i}
                  onClick={() => { goToSlide(i); restartAutoplay(); }}
                />
              ))}
            </span>
          </div>
        </div>

        {/* Hero grid */}
        <div
          className={gridClasses}
          ref={gridRef}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplayWithTransition}
        >
          {/* Cover image as background */}
          <div
            className={styles.heroCover}
            role="img"
            aria-label="Couverture"
            style={coverStyle}
          >
            <span className={styles.coverVignette} />
            <span className={styles.coverCaption}>{slide.caption}</span>
          </div>

          {/* Text block */}
          <div className={styles.heroTitleBlock}>
            <div
              className={styles.heroKicker}
              style={{ "--kicker-color": cat.mid } as React.CSSProperties}
            >
              <span className={styles.catTag}>{cat.label}</span>
              <span className={styles.dotSep} />
              <span className={styles.meta}>{slide.meta}</span>
            </div>

            <h1
              className={styles.heroTitle}
              style={{ "--kicker-color": cat.dark } as React.CSSProperties}
            >
              {slide.title}
            </h1>

            <p className={styles.heroDeck}>
              {slide.deck}
            </p>

            <div className={styles.heroFooter}>
              <div className={styles.heroByline}>
                <span>
                  Par <strong>{slide.author}</strong>
                </span>
                <span className={styles.bylineDot} />
                <span>{slide.readtime}</span>
              </div>
              <a className={styles.heroRead} href={slide.href}>
                Lire l&apos;enquete
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* SEO-crawlable hidden slides */}
        <div className={styles.seoHiddenSlides} aria-hidden="true">
          {SEO_SLIDES.map((s) => (
            <article
              key={s.href}
              itemScope
              itemType="https://schema.org/NewsArticle"
            >
              <a href={s.href} itemProp="url">
                <h3 itemProp="headline">{s.headline}</h3>
                <meta itemProp="articleSection" content={s.section} />
                <meta itemProp="author" content={s.author} />
                <time itemProp="datePublished" dateTime={s.date}>
                  {s.dateLabel}
                </time>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
