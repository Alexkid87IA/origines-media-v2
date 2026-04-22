import s from "./Triad.module.css";

/* ------------------------------------------------------------------ */
/*  Triad — "La selection du jour"                                     */
/*  Hero full-bleed + 2 sidebar cards (asymmetric magazine spread).    */
/* ------------------------------------------------------------------ */

export default function Triad() {
  return (
    <section
      className={s.triad}
      aria-labelledby="triad-heading"
    >
      {/* --- Header --- */}
      <header className={s.head}>
        <span className={s.label} id="triad-heading">
          La s&eacute;lection du jour
        </span>
        <span className={s.date}>21 avril 2026</span>
      </header>

      {/* --- Grid: hero + sidebar --- */}
      <div className={s.grid}>
        {/* ===== Hero card ===== */}
        <article
          className={s.hero}
          itemScope
          itemType="https://schema.org/Article"
          style={
            {
              "--cat-color": "#7B5CD6",
              "--cat-dark": "#4A2FA8",
              "--tex-a": "#A78BE8",
              "--tex-b": "#7B5CD6",
            } as React.CSSProperties
          }
        >
          <a
            href="/article/pourquoi-on-remet-toujours-a-demain"
            className={s.heroLink}
            itemProp="url"
          >
            <figure
              className={s.heroCover}
              itemProp="image"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <div className={s.coverTexture} aria-hidden="true" />
              <div className={s.heroGradient} aria-hidden="true" />
              <meta
                itemProp="caption"
                content="Illustration — procrastination et motivation"
              />
            </figure>

            <span className={s.heroBadge}>&Agrave; lire &middot; 3 min</span>

            <div className={s.heroBody}>
              <span className={s.chip} itemProp="articleSection">
                Psychologie
              </span>
              <h3 className={s.heroH} itemProp="headline">
                Pourquoi on <em>remet</em> toujours &agrave; demain.
              </h3>
              <footer className={s.heroMeta}>
                <span
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <span itemProp="name">&Eacute;milie Roux</span>
                </span>
                <span className={s.metaSep} aria-hidden="true">
                  &middot;
                </span>
                <time itemProp="datePublished" dateTime="2026-04-21">
                  Aujourd&rsquo;hui
                </time>
              </footer>
            </div>
          </a>
        </article>

        {/* ===== Sidebar ===== */}
        <div className={s.sidebar}>
          {/* --- Sidebar 1: Video (Societe) --- */}
          <article
            className={s.side}
            itemScope
            itemType="https://schema.org/VideoObject"
            style={
              {
                "--cat-color": "#E67839",
                "--cat-dark": "#B04E15",
                "--tex-a": "#F5A878",
                "--tex-b": "#E67839",
              } as React.CSSProperties
            }
          >
            <a
              href="/video/on-dort-mal-short"
              className={s.sideLink}
              itemProp="url"
            >
              <meta itemProp="uploadDate" content="2026-04-20" />
              <meta itemProp="duration" content="PT4M12S" />
              <meta
                itemProp="name"
                content="Video — Le grand sommeil francais en 4 minutes"
              />
              <figure
                className={s.sideCover}
                itemProp="thumbnail"
                itemScope
                itemType="https://schema.org/ImageObject"
              >
                <div className={s.coverTexture} aria-hidden="true" />
                <div className={s.sideGradient} aria-hidden="true" />
                <meta
                  itemProp="caption"
                  content="Video verticale — enquete sommeil"
                />
              </figure>

              <span className={s.sideBadge}>
                &Agrave; regarder &middot; 4 min
              </span>

              <span className={s.sidePlay} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>

              <div className={s.sideBody}>
                <span className={s.chip} itemProp="about">
                  Soci&eacute;t&eacute;
                </span>
                <h3 className={s.sideH} itemProp="headline">
                  Le grand sommeil fran&ccedil;ais, <em>en 4 minutes</em>.
                </h3>
                <footer className={s.sideMeta}>
                  <span>Studio Origines</span>
                  <span className={s.metaSep} aria-hidden="true">
                    &middot;
                  </span>
                  <time dateTime="2026-04-20">Hier</time>
                </footer>
              </div>
            </a>
          </article>

          {/* --- Sidebar 2: Histoire communaute (Famille) --- */}
          <article
            className={s.side}
            itemScope
            itemType="https://schema.org/SocialMediaPosting"
            style={
              {
                "--cat-color": "#C99B1E",
                "--cat-dark": "#8A6700",
                "--tex-a": "#E8C872",
                "--tex-b": "#C99B1E",
              } as React.CSSProperties
            }
          >
            <a
              href="/histoire/la-lettre-que-j-ai-jamais-envoyee"
              className={s.sideLink}
              itemProp="url"
            >
              <figure
                className={s.sideCover}
                itemProp="image"
                itemScope
                itemType="https://schema.org/ImageObject"
              >
                <div className={s.coverTexture} aria-hidden="true" />
                <div className={s.sideGradient} aria-hidden="true" />
                <meta
                  itemProp="caption"
                  content="Histoire de lecteur — lettre non envoyee"
                />
              </figure>

              <span className={s.sideBadge}>
                &Agrave; &eacute;couter &middot; 7 min
              </span>

              <div className={s.sideBody}>
                <span className={s.chip} itemProp="articleSection">
                  Famille
                </span>
                <h3 className={s.sideH} itemProp="headline">
                  La lettre que je n&rsquo;ai <em>jamais</em> envoy&eacute;e.
                </h3>
                <footer className={s.sideMeta}>
                  <span>Mathilde, 34 ans</span>
                  <span className={s.metaSep} aria-hidden="true">
                    &middot;
                  </span>
                  <time itemProp="datePublished" dateTime="2026-04-19">
                    Il y a 2 jours
                  </time>
                </footer>
              </div>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
