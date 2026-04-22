import Image from "next/image";
import styles from "./Recos.module.css";

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="11" height="11">
    <path d="M12 2l2.5 7.5H22l-6 4.5 2.3 7.5L12 17l-6.3 4.5 2.3-7.5-6-4.5h7.5z" />
  </svg>
);

const RatingStar = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
    <path d="M12 2l2.5 7.5H22l-6 4.5 2.3 7.5L12 17l-6.3 4.5 2.3-7.5-6-4.5h7.5z" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="11" height="11">
    <path d="M12 21s-7-4-10-9c-2-3 0-8 4-8 2 0 3 1 4 2 1-1 2-2 4-2 4 0 6 5 4 8-3 5-10 9-10 9z" />
  </svg>
);

const SECONDARY_RECOS = [
  {
    href: "/recommandations/podcast-le-code-a-change",
    catColor: "#2E94B5",
    catDark: "#0A6383",
    imageSrc: "/recos/reco_podcast.png",
    imageAlt: "Podcast recommand\u00e9 \u2014 Le code a chang\u00e9",
    typeIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="10" height="10" aria-hidden="true">
        <path d="M12 1v12" /><circle cx="12" cy="17" r="4" />
        <path d="M6 6c-1 1.5-1.5 3-1.5 5s.5 3.5 1.5 5" />
        <path d="M18 6c1 1.5 1.5 3 1.5 5s-.5 3.5-1.5 5" />
      </svg>
    ),
    typeLabel: "Podcast",
    series: "Le code a chang\u00e9 \u00b7 France Inter",
    title: <>Quand l&apos;IA écrit à notre place.</>,
    excerpt:
      "Xavier de La Porte re\u00e7oit une linguiste. On en ressort un peu moins s\u00fbr de nous, et c\u2019est peut-\u00eatre ce qu\u2019il fallait.",
    reviewer: "Par L\u00e9o M.",
    meta: "42 min",
  },
  {
    href: "/recommandations/film-perfect-days",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
    imageSrc: "/recos/reco_film_serie.png",
    imageAlt: "Film recommand\u00e9 \u2014 Perfect Days de Wim Wenders",
    typeIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="10" height="10" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="M7 3v2M17 3v2M7 19v2M17 19v2M3 9h2M3 15h2M19 9h2M19 15h2" />
      </svg>
    ),
    typeLabel: "Film",
    series: "Perfect Days \u00b7 Wim Wenders \u00b7 2023",
    title: (
      <>
        L&apos;éloge de la <em>répétition</em>.
      </>
    ),
    excerpt:
      "Un nettoyeur de toilettes de Tokyo. Deux heures de presque rien. Un des films les plus doux qu\u2019on ait vus cette ann\u00e9e.",
    reviewer: "Par \u00c9milie R.",
    meta: "2h 03",
  },
  {
    href: "/recommandations/destination-lofoten",
    catColor: "#2E9B74",
    catDark: "#0A6848",
    imageSrc: "/recos/reco_destination.png",
    imageAlt: "Destination recommand\u00e9e \u2014 \u00eeles Lofoten",
    typeIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="10" height="10" aria-hidden="true">
        <path d="M12 2c4 0 7 3 7 7 0 5-7 13-7 13S5 14 5 9c0-4 3-7 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
    typeLabel: "Destination",
    series: "\u00celes Lofoten \u00b7 Norv\u00e8ge",
    title: (
      <>
        Là où la mer <em>éclaire</em> les montagnes.
      </>
    ),
    excerpt:
      "Quarante heures de train depuis Oslo. Des cabanes rouges, une lumi\u00e8re qui ne ressemble \u00e0 rien. On repart chang\u00e9.",
    reviewer: "Par Camille D.",
    meta: "4 jours min.",
  },
];

const TYPE_CHIPS = [
  { href: "/recommandations?type=musique", color: "#5A66D6", label: "Musique", count: "18" },
  { href: "/recommandations?type=youtube", color: "#E67839", label: "YouTube", count: "24" },
  { href: "/recommandations?type=culture", color: "#C99B1E", label: "Culture", count: "9" },
  { href: "/recommandations?type=activite", color: "#5AA352", label: "Activit\u00e9s", count: "12" },
  { href: "/recommandations?type=reseaux-sociaux", color: "#1EA0A3", label: "Comptes \u00e0 suivre", count: "7" },
  { href: "/recommandations?type=produit", color: "#3E7DD6", label: "Objets & produits", count: "6" },
  { href: "/recommandations?type=livres", color: "#D64C90", label: "Livres", count: "32" },
];

export default function Recos() {
  return (
    <section className={styles.recos} aria-labelledby="recos-heading">
      {/* ---- Header ---- */}
      <header className={styles.recosHead}>
        <div className={styles.recosLabel}>
          <span className={styles.recosKicker}>
            <span className={styles.recosKickerStars} aria-hidden="true">
              <StarIcon />
            </span>
            Recos de la r&eacute;dac &middot; 147 curations
          </span>
          <h2 id="recos-heading" className={styles.recosTitle}>
            Ce qu&apos;on a <em>aim&eacute;</em> cette semaine.
          </h2>
          <p className={styles.recosDeck}>
            Des livres, des podcasts, des lieux, des films &mdash; s&eacute;lectionn&eacute;s un par un
            par la r&eacute;dac. Aucun deal, aucune pub&nbsp;: juste ce qui nous a touch&eacute;.
          </p>
        </div>
        <a className={styles.recosAll} href="/recommandations" aria-label="Parcourir toutes les recommandations">
          Toutes les recos
          <span className={styles.recosAllArrow} aria-hidden="true">&rarr;</span>
        </a>
      </header>

      {/* ---- Coup de coeur featured ---- */}
      <article
        className={styles.recoFeatured}
        itemScope
        itemType="https://schema.org/Review"
        style={{ "--cat-color": "#D64C90", "--cat-dark": "#A01A5F" } as React.CSSProperties}
      >
        <a href="/recommandations/lettre-a-drancy" className={styles.recoFeaturedLink} itemProp="url">
          <figure className={styles.recoFeaturedVisual}>
            <Image
              src="/recos/reco_livre.png"
              alt="Coup de c\u0153ur \u2014 livre recommand\u00e9 par la r\u00e9daction d\u2019Origines"
              fill
              sizes="(max-width: 880px) 420px, 40vw"
              style={{ objectFit: "cover" }}
              loading="lazy"
              itemProp="image"
            />
            <span className={styles.recoFeaturedBadge} aria-hidden="true">
              <HeartIcon />
              Coup de c&oelig;ur
            </span>
          </figure>
          <div className={styles.recoFeaturedBody}>
            <div className={styles.recoFeaturedMeta}>
              <span className={styles.recoChip}>Livre</span>
              <span className={styles.recoType}>Art &amp; Cr&eacute;ativit&eacute;</span>
            </div>
            <h3 className={styles.recoFeaturedH} itemProp="name">
              Les lettres de Drancy, <em>Esther Mandelstam</em>.
            </h3>
            <p className={styles.recoFeaturedDeck} itemProp="reviewBody">
              Un recueil de 82 lettres jamais envoy&eacute;es, exhum&eacute;es en 2023 dans un grenier
              parisien. On lit &ccedil;a comme on regarderait une photo en noir et blanc qui aurait
              quelque chose &agrave; nous dire &mdash; et qui en a effectivement beaucoup.
            </p>
            <div className={styles.recoFeaturedFooter}>
              <div className={styles.recoRating} itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
                <meta itemProp="ratingValue" content="5" />
                <meta itemProp="bestRating" content="5" />
                <span className={styles.recoRatingStars} aria-label="Note 5 sur 5">
                  <RatingStar /><RatingStar /><RatingStar /><RatingStar /><RatingStar />
                </span>
                <span className={styles.recoRatingLabel}>5/5</span>
              </div>
              <span className={styles.recoMetaSep} aria-hidden="true">&middot;</span>
              <span className={styles.recoReviewer} itemProp="author" itemScope itemType="https://schema.org/Person">
                Choisi par <span itemProp="name">Camille D.</span>
              </span>
              <span className={styles.recoMetaSep} aria-hidden="true">&middot;</span>
              <time itemProp="datePublished" dateTime="2026-04-20">Hier</time>
            </div>
            <span className={styles.recoFeaturedCta}>
              Lire notre critique
              <span className={styles.recoFeaturedCtaArrow} aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </a>
      </article>

      {/* ---- Sub-header 3 recos ---- */}
      <div className={styles.recosSecondaryHead}>
        <h3 className={styles.recosSecondaryTitle}>Aussi cette semaine</h3>
        <span className={styles.recosSecondaryCount}>3 nouvelles recos</span>
      </div>

      {/* ---- Grille 3 recos ---- */}
      <div className={styles.recosGrid}>
        {SECONDARY_RECOS.map((reco) => (
          <article
            key={reco.href}
            className={styles.recoCard}
            itemScope
            itemType="https://schema.org/Review"
            style={{ "--cat-color": reco.catColor, "--cat-dark": reco.catDark } as React.CSSProperties}
          >
            <a href={reco.href} className={styles.recoCardLink} itemProp="url">
              <figure className={styles.recoCardVisual}>
                <Image
                  src={reco.imageSrc}
                  alt={reco.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 880px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                  loading="lazy"
                />
                <span className={styles.recoCardTypeTag}>
                  {reco.typeIcon}
                  {reco.typeLabel}
                </span>
              </figure>
              <div className={styles.recoCardBody}>
                <span className={styles.recoCardSeries}>{reco.series}</span>
                <h3 className={styles.recoCardH} itemProp="name">
                  {reco.title}
                </h3>
                <p className={styles.recoCardExcerpt}>{reco.excerpt}</p>
                <div className={styles.recoCardFooter}>
                  <span>{reco.reviewer}</span>
                  <span className={styles.recoMetaSep} aria-hidden="true">&middot;</span>
                  <span>{reco.meta}</span>
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>

      {/* ---- Types chips ---- */}
      <div className={styles.recosTypes}>
        <span className={styles.recosTypesLabel}>Explorer par type</span>
        <nav className={styles.recosTypesChips} aria-label="Types de recommandations">
          {TYPE_CHIPS.map((chip) => (
            <a
              key={chip.href}
              href={chip.href}
              className={styles.recosTypeChip}
              style={{ "--chip-color": chip.color } as React.CSSProperties}
            >
              <span className={styles.recosTypeChipDot} />
              {chip.label}
              <span className={styles.recosTypeChipCount}>{chip.count}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
