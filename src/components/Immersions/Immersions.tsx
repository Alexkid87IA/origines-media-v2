"use client";

import styles from "./Immersions.module.css";

/* ------------------------------------------------------------------ */
/*  Lock icon SVG (paywall)                                            */
/* ------------------------------------------------------------------ */
const LockIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    width="10"
    height="10"
    aria-hidden="true"
  >
    <rect x="3" y="7" width="10" height="7" rx="1" />
    <path d="M5 7V5a3 3 0 0 1 6 0v2" />
  </svg>
);

/* Star icon (free access) */
const StarIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    width="10"
    height="10"
    aria-hidden="true"
  >
    <path d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5z" />
  </svg>
);

/* Bookmark icon (CTA) */
const BookmarkIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    width="11"
    height="11"
    aria-hidden="true"
  >
    <path d="M4 3v10l4-2 4 2V3z" />
  </svg>
);

/* Lock icon for subscribe pitch */
const LockIconLarge = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    width="13"
    height="13"
    aria-hidden="true"
  >
    <rect x="3" y="7" width="18" height="14" rx="1" />
    <path d="M8 7V5a4 4 0 0 1 8 0v2" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function Immersions() {
  return (
    <section
      className={styles.immersions}
      aria-labelledby="immersions-heading"
    >
      {/* Chapter mark */}
      <div className={`${styles.chapterMark} mono`}>
        <span className={styles.cNum}>Ch.05</span>
        <span className={styles.cSep}>/</span>
        <span className={styles.cLabel}>Immersions</span>
      </div>

      {/* ---- Header ---- */}
      <header className={styles.immersionsHead}>
        <div className={styles.immersionsLabel}>
          <span className={styles.immersionsKicker}>
            <span className={styles.immersionsKickerDot} aria-hidden="true" />
            Immersions &middot; Grand format
          </span>
          <h2 id="immersions-heading" className={styles.immersionsTitle}>
            Ce qu&rsquo;on a <em>&#233;crit longuement</em>.
          </h2>
          <p className={styles.immersionsDeck}>
            Des enqu&ecirc;tes au long cours, des portraits immersifs, des essais.
            On prend le temps &mdash; 1&nbsp;800 &agrave; 4&nbsp;000 mots &mdash; et parfois plusieurs mois
            pass&eacute;s sur le terrain. C&rsquo;est notre signature.
          </p>
        </div>
        <a
          className={styles.immersionsAll}
          href="/immersions"
          aria-label="Toutes les immersions"
        >
          Toutes les immersions
          <span className={styles.immersionsAllArrow} aria-hidden="true">
            &rarr;
          </span>
        </a>
      </header>

      {/* ---- Grid: featured + stack ---- */}
      <div className={styles.immersionsGrid}>
        {/* --- Featured card --- */}
        <article
          className={`${styles.immersionCard} ${styles.immersionCardFeatured}`}
          itemScope
          itemType="https://schema.org/Article"
          style={
            { "--cat-color": "#E67839", "--cat-dark": "#B04E15" } as React.CSSProperties
          }
        >
          <a
            href="/immersions/six-mois-famille-cisse"
            className={styles.immersionLink}
            itemProp="url"
          >
            <div className={styles.immersionStamp}>
              <span className={styles.immersionStampNum}>N&deg; 128</span>
              <span className={styles.immersionStampDate}>Avril 2026</span>
            </div>

            <div className={styles.immersionBody}>
              <div className={styles.immersionMeta}>
                <span className={styles.immersionChip} itemProp="articleSection">
                  Soci&eacute;t&eacute;
                </span>
                <span className={styles.immersionFormat}>
                  Enqu&ecirc;te &middot; 34 min
                </span>
                <span className={styles.immersionPaywall}>
                  <LockIcon />
                  Abonn&eacute;
                </span>
              </div>

              <h3 className={styles.immersionH} itemProp="headline">
                Six mois dans une famille qui <em>ne se parlait plus</em>.
              </h3>

              <p className={styles.immersionDeckText} itemProp="description">
                Pendant six mois, nous avons suivi les Ciss&eacute; &mdash; quatre personnes
                qui vivaient sous le m&ecirc;me toit et n&rsquo;avaient pas &eacute;chang&eacute; un mot
                depuis 2019. R&eacute;cit d&rsquo;une fracture ordinaire, et de ce qui a fini
                par la r&eacute;parer.
              </p>

              {/* Pull quote */}
              <blockquote className={styles.immersionPullquote}>
                <p>
                  &laquo;&nbsp;Au d&eacute;but, elle ne voulait pas qu&rsquo;on enregistre.{" "}
                  <em>Puis elle a demand&eacute; qu&rsquo;on filme.</em>&nbsp;&raquo;
                </p>
              </blockquote>

              <footer className={styles.immersionFooter}>
                <div className={styles.immersionByline}>
                  <span
                    itemProp="author"
                    itemScope
                    itemType="https://schema.org/Person"
                  >
                    Par{" "}
                    <span itemProp="name">Camille Dufresne</span> &amp;{" "}
                    <span itemProp="name">L&eacute;o Marchand</span>
                  </span>
                  <span
                    className={styles.immersionBylineSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <time itemProp="datePublished" dateTime="2026-04-18">
                    Publi&eacute; le 18 avril 2026
                  </time>
                </div>
                <div className={styles.immersionStats}>
                  <span className={styles.immersionStat}>
                    <strong>4&nbsp;200</strong> mots
                  </span>
                  <span
                    className={styles.immersionStatSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <span className={styles.immersionStat}>
                    <strong>182</strong> jours de terrain
                  </span>
                  <span
                    className={styles.immersionStatSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <span className={styles.immersionStat}>
                    <strong>12</strong> interviews
                  </span>
                </div>
                <span className={styles.immersionCta}>
                  <BookmarkIcon />
                  Lire l&rsquo;immersion
                  <span
                    className={styles.immersionCtaArrow}
                    aria-hidden="true"
                  >
                    &rarr;
                  </span>
                </span>
              </footer>
            </div>
          </a>
        </article>

        {/* --- Stack: 2 secondary cards --- */}
        <div className={styles.immersionsStack}>
          {/* Secondary 1 -- Portrait immersif */}
          <article
            className={styles.immersionCard}
            itemScope
            itemType="https://schema.org/Article"
            style={
              { "--cat-color": "#7B5CD6", "--cat-dark": "#4A2FA8" } as React.CSSProperties
            }
          >
            <a
              href="/immersions/portrait-esther-mandelstam"
              className={styles.immersionLink}
              itemProp="url"
            >
              <div className={`${styles.immersionStamp} ${styles.immersionStampSm}`}>
                <span className={styles.immersionStampNum}>N&deg; 127</span>
              </div>
              <div className={`${styles.immersionBody} ${styles.immersionBodySm}`}>
                <div className={styles.immersionMeta}>
                  <span className={styles.immersionChip} itemProp="articleSection">
                    Psychologie
                  </span>
                  <span className={styles.immersionFormat}>
                    Portrait &middot; 22 min
                  </span>
                  <span className={`${styles.immersionPaywall} ${styles.immersionPaywallFree}`}>
                    <StarIcon />
                    En acc&egrave;s libre
                  </span>
                </div>
                <h3 className={`${styles.immersionH} ${styles.immersionHSm}`} itemProp="headline">
                  Celle qui a gard&eacute; <em>les lettres de tous</em>.
                </h3>
                <p className={styles.immersionDeckSm} itemProp="description">
                  Esther Mandelstam, 94 ans, vit &agrave; Belleville dans un
                  appartement rempli de bo&icirc;tes. &Agrave; l&rsquo;int&eacute;rieur&nbsp;: 82 lettres
                  qui n&rsquo;ont jamais &eacute;t&eacute; envoy&eacute;es.
                </p>
                <footer className={styles.immersionFooterSm}>
                  <span>Par &Eacute;milie Roux</span>
                  <span
                    className={styles.immersionBylineSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <time dateTime="2026-04-15">15 avril</time>
                  <span
                    className={styles.immersionBylineSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <span>2&nbsp;800 mots</span>
                </footer>
              </div>
            </a>
          </article>

          {/* Secondary 2 -- Essai */}
          <article
            className={styles.immersionCard}
            itemScope
            itemType="https://schema.org/Article"
            style={
              { "--cat-color": "#5A66D6", "--cat-dark": "#2A34A0" } as React.CSSProperties
            }
          >
            <a
              href="/immersions/essai-silence-moderne"
              className={styles.immersionLink}
              itemProp="url"
            >
              <div className={`${styles.immersionStamp} ${styles.immersionStampSm}`}>
                <span className={styles.immersionStampNum}>N&deg; 126</span>
              </div>
              <div className={`${styles.immersionBody} ${styles.immersionBodySm}`}>
                <div className={styles.immersionMeta}>
                  <span className={styles.immersionChip} itemProp="articleSection">
                    Spiritualit&eacute;
                  </span>
                  <span className={styles.immersionFormat}>
                    Essai &middot; 18 min
                  </span>
                  <span className={styles.immersionPaywall}>
                    <LockIcon />
                    Abonn&eacute;
                  </span>
                </div>
                <h3 className={`${styles.immersionH} ${styles.immersionHSm}`} itemProp="headline">
                  Le silence est le dernier <em>luxe collectif</em>.
                </h3>
                <p className={styles.immersionDeckSm} itemProp="description">
                  Nous avons perdu l&rsquo;art de ne rien dire. Essai sur la
                  disparition d&rsquo;un espace mental &mdash; et sur ceux qui, encore,
                  r&eacute;sistent.
                </p>
                <footer className={styles.immersionFooterSm}>
                  <span>Par Mathilde Aubry</span>
                  <span
                    className={styles.immersionBylineSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <time dateTime="2026-04-12">12 avril</time>
                  <span
                    className={styles.immersionBylineSep}
                    aria-hidden="true"
                  >
                    &middot;
                  </span>
                  <span>2&nbsp;100 mots</span>
                </footer>
              </div>
            </a>
          </article>
        </div>
      </div>

      {/* ---- Footer: sub-types + subscribe CTA ---- */}
      <footer className={styles.immersionsFooter}>
        <div className={styles.immersionsSubtypes}>
          <span className={styles.immersionsSubtypesLabel}>
            Parcourir par type
          </span>
          <div className={styles.immersionsSubtypesChips}>
            <a
              href="/immersions?type=enquetes"
              className={styles.immersionsSubtypeChip}
              style={{ "--chip-color": "#B04E15" } as React.CSSProperties}
            >
              <span className={styles.immersionsSubtypeChipDot} />
              Enqu&ecirc;tes au long cours
              <span className={styles.immersionsSubtypeChipCount}>18</span>
            </a>
            <a
              href="/immersions?type=portraits"
              className={styles.immersionsSubtypeChip}
              style={{ "--chip-color": "#7B5CD6" } as React.CSSProperties}
            >
              <span className={styles.immersionsSubtypeChipDot} />
              Portraits immersifs
              <span className={styles.immersionsSubtypeChipCount}>24</span>
            </a>
            <a
              href="/immersions?type=essais"
              className={styles.immersionsSubtypeChip}
              style={{ "--chip-color": "#5A66D6" } as React.CSSProperties}
            >
              <span className={styles.immersionsSubtypeChipDot} />
              Essais
              <span className={styles.immersionsSubtypeChipCount}>9</span>
            </a>
            <a
              href="/immersions?type=reportages"
              className={styles.immersionsSubtypeChip}
              style={{ "--chip-color": "#2E9B74" } as React.CSSProperties}
            >
              <span className={styles.immersionsSubtypeChipDot} />
              Reportages de terrain
              <span className={styles.immersionsSubtypeChipCount}>12</span>
            </a>
          </div>
        </div>

        <div className={styles.immersionsSubscribe}>
          <p className={styles.immersionsSubscribePitch}>
            <LockIconLarge />
            <span>
              Les immersions les plus longues sont{" "}
              <strong>r&eacute;serv&eacute;es aux abonn&eacute;s</strong>.
            </span>
          </p>
          <a href="/abonnement" className={styles.immersionsSubscribeCta}>
            <span>S&rsquo;abonner &middot; 7&nbsp;&euro;/mois</span>
            <span
              className={styles.immersionsSubscribeCtaArrow}
              aria-hidden="true"
            >
              &rarr;
            </span>
          </a>
        </div>
      </footer>
    </section>
  );
}
