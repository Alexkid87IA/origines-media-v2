import styles from "./Shop.module.css";

/* ---- Reusable SVG icons ---- */

const BagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="11" height="11">
    <path d="M3 7h18l-2 13H5z" /><path d="M8 7V4a4 4 0 0 1 8 0v3" />
  </svg>
);

const StarSmall = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10" aria-hidden="true">
    <path d="M12 2l2.5 7.5H22l-6 4.5 2.3 7.5L12 17l-6.3 4.5 2.3-7.5-6-4.5h7.5z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11" aria-hidden="true">
    <path d="M3 8l3.5 3.5L13 5" />
  </svg>
);

const BestsellerStar = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" width="10" height="10" aria-hidden="true">
    <path d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5z" />
  </svg>
);

/* ---- SVG marks for product visuals ---- */

const CirclesMark = () => (
  <svg viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="2" opacity="0.3" />
    <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="2" opacity="0.5" />
    <circle cx="60" cy="60" r="12" fill="currentColor" />
  </svg>
);

const LinesMark = () => (
  <svg viewBox="0 0 120 120" fill="none">
    <rect x="28" y="30" width="64" height="60" rx="2" stroke="currentColor" strokeWidth="2" opacity="0.3" />
    <rect x="38" y="40" width="44" height="2" fill="currentColor" opacity="0.6" />
    <rect x="38" y="48" width="44" height="2" fill="currentColor" opacity="0.5" />
    <rect x="38" y="56" width="32" height="2" fill="currentColor" opacity="0.4" />
    <rect x="38" y="64" width="44" height="2" fill="currentColor" opacity="0.5" />
    <rect x="38" y="72" width="28" height="2" fill="currentColor" opacity="0.4" />
  </svg>
);

const HeartMark = () => (
  <svg viewBox="0 0 120 120" fill="none">
    <path d="M60 25c-15 0-28 12-28 28 0 18 28 42 28 42s28-24 28-42c0-16-13-28-28-28z" stroke="currentColor" strokeWidth="2" opacity="0.4" />
    <circle cx="60" cy="52" r="10" fill="currentColor" opacity="0.6" />
  </svg>
);

const CheckMark = () => (
  <svg viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="2" opacity="0.3" />
    <path d="M40 60l14 14 28-28" stroke="currentColor" strokeWidth="3" opacity="0.6" />
  </svg>
);

/* ---- Assurance icons ---- */

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
    <path d="M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6z" /><path d="M9 12l2 2 4-4" />
  </svg>
);

const BoxIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
    <path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M12 3v18" /><path d="M3 8l9 5 9-5" />
  </svg>
);

const DollarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
    <path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14.5a3.5 3.5 0 0 1 0 7H7" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
  </svg>
);

export default function Shop() {
  return (
    <section className={styles.shop} aria-labelledby="shop-heading">
      {/* ---- Header ---- */}
      <header className={styles.shopHead}>
        <div className={styles.shopLabel}>
          <span className={styles.shopKicker}>
            <span className={styles.shopKickerIcon} aria-hidden="true">
              <BagIcon />
            </span>
            Boutique &amp; Academy &middot; 4 programmes
          </span>
          <h2 id="shop-heading" className={styles.shopTitle}>
            Prolonger la lecture, <em>en pratique</em>.
          </h2>
          <p className={styles.shopDeck}>
            Des kits, des masterclass, des guides produits par la r&eacute;dac &mdash;
            pour ceux qui veulent aller plus loin que la lecture.
            Aucun interm&eacute;diaire, aucun abonnement cach&eacute;&nbsp;: vous achetez, vous gardez.
          </p>
        </div>
        <a className={styles.shopAll} href="/boutique" aria-label="Voir toute la boutique">
          Voir toute la boutique
          <span className={styles.shopAllArrow} aria-hidden="true">&rarr;</span>
        </a>
      </header>

      {/* ---- Grille 4 produits ---- */}
      <div className={styles.shopGrid}>

        {/* Kit Introspection -- Gratuit (featured) */}
        <article
          className={`${styles.shopCard} ${styles.shopCardFree}`}
          itemScope
          itemType="https://schema.org/Product"
          style={{ "--cat-color": "#7B5CD6", "--cat-dark": "#4A2FA8" } as React.CSSProperties}
        >
          <a href="/boutique/kit-introspection" className={styles.shopCardLink} itemProp="url">
            <figure className={styles.shopCardVisual}>
              <span className={styles.shopCardVisualBg} aria-hidden="true" />
              <span className={styles.shopCardVisualMark} aria-hidden="true">
                <CirclesMark />
              </span>
              <span className={`${styles.shopCardBadge} ${styles.shopCardBadgeFree}`}>
                <StarSmall />
                Gratuit
              </span>
            </figure>

            <div className={styles.shopCardBody}>
              <span className={styles.shopCardType} itemProp="category">Kit &middot; 24 pages</span>
              <h3 className={styles.shopCardH} itemProp="name">
                Kit d&apos;<em>introspection</em>.
              </h3>
              <p className={styles.shopCardDesc} itemProp="description">
                Un cahier de 24 pages &agrave; t&eacute;l&eacute;charger, avec 30 exercices guid&eacute;s
                pour commencer un vrai travail sur soi. Le point d&apos;entr&eacute;e id&eacute;al
                avant d&apos;explorer nos formations payantes.
              </p>
              <ul className={styles.shopCardBenefits}>
                <li><CheckIcon /> 30 exercices pratiques</li>
                <li><CheckIcon /> PDF imprimable</li>
                <li><CheckIcon /> T&eacute;l&eacute;chargement imm&eacute;diat</li>
              </ul>
              <div className={styles.shopCardFooter} itemProp="offers" itemScope itemType="https://schema.org/Offer">
                <meta itemProp="price" content="0" />
                <meta itemProp="priceCurrency" content="EUR" />
                <meta itemProp="availability" content="https://schema.org/InStock" />
                <span className={`${styles.shopCardPrice} ${styles.shopCardPriceFree}`}>Gratuit</span>
                <span className={styles.shopCardCta}>
                  T&eacute;l&eacute;charger
                  <span className={styles.shopCardCtaArrow} aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </div>
          </a>
        </article>

        {/* Stack des 3 programmes payants */}
        <div className={styles.shopPaidStack}>

          {/* Masterclass Storytelling */}
          <article
            className={`${styles.shopCard} ${styles.shopCardPaid}`}
            itemScope
            itemType="https://schema.org/Product"
            style={{ "--cat-color": "#D64C90", "--cat-dark": "#A01A5F" } as React.CSSProperties}
          >
            <a href="/boutique/masterclass-storytelling" className={styles.shopCardLink} itemProp="url">
              <figure className={`${styles.shopCardVisual} ${styles.shopCardVisualSm}`}>
                <span className={styles.shopCardVisualBg} aria-hidden="true" />
                <span className={styles.shopCardVisualMark} aria-hidden="true">
                  <LinesMark />
                </span>
                <span className={`${styles.shopCardBadge} ${styles.shopCardBadgePromo}`}>
                  &minus;40%
                </span>
              </figure>
              <div className={styles.shopCardBody}>
                <span className={styles.shopCardType}>Masterclass &middot; 3h</span>
                <h3 className={`${styles.shopCardH} ${styles.shopCardHSm}`} itemProp="name">
                  L&apos;art du <em>storytelling</em>.
                </h3>
                <p className={`${styles.shopCardDesc} ${styles.shopCardDescSm}`} itemProp="description">
                  Structurer une histoire qui tient, donner envie d&apos;&eacute;couter
                  jusqu&apos;au bout. Masterclass vid&eacute;o + workbook.
                </p>
                <div className={styles.shopCardFooter} itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="EUR" />
                  <meta itemProp="availability" content="https://schema.org/InStock" />
                  <div className={styles.shopCardPrices}>
                    <span className={styles.shopCardPriceStrike}>49&nbsp;&euro;</span>
                    <span className={styles.shopCardPrice} itemProp="price" content="29">29&nbsp;&euro;</span>
                  </div>
                  <span className={styles.shopCardCta}>
                    Voir le cours
                    <span className={styles.shopCardCtaArrow} aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </div>
            </a>
          </article>

          {/* Guide Mindset */}
          <article
            className={`${styles.shopCard} ${styles.shopCardPaid}`}
            itemScope
            itemType="https://schema.org/Product"
            style={{ "--cat-color": "#5AA352", "--cat-dark": "#2A6F22" } as React.CSSProperties}
          >
            <a href="/boutique/guide-mindset" className={styles.shopCardLink} itemProp="url">
              <figure className={`${styles.shopCardVisual} ${styles.shopCardVisualSm}`}>
                <span className={styles.shopCardVisualBg} aria-hidden="true" />
                <span className={styles.shopCardVisualMark} aria-hidden="true">
                  <HeartMark />
                </span>
                <span className={`${styles.shopCardBadge} ${styles.shopCardBadgeNew}`}>
                  Nouveau
                </span>
              </figure>
              <div className={styles.shopCardBody}>
                <span className={styles.shopCardType}>Guide &middot; 78 pages</span>
                <h3 className={`${styles.shopCardH} ${styles.shopCardHSm}`} itemProp="name">
                  Guide <em>mindset</em>.
                </h3>
                <p className={`${styles.shopCardDesc} ${styles.shopCardDescSm}`} itemProp="description">
                  Douze exercices pour changer la fa&ccedil;on dont on se parle &agrave; soi.
                  PDF + audio m&eacute;ditations guid&eacute;es.
                </p>
                <div className={styles.shopCardFooter} itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="EUR" />
                  <meta itemProp="availability" content="https://schema.org/InStock" />
                  <div className={styles.shopCardPrices}>
                    <span className={styles.shopCardPrice} itemProp="price" content="19">19&nbsp;&euro;</span>
                  </div>
                  <span className={styles.shopCardCta}>
                    Lire un extrait
                    <span className={styles.shopCardCtaArrow} aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </div>
            </a>
          </article>

          {/* Programme Complet -- Best-seller */}
          <article
            className={`${styles.shopCard} ${styles.shopCardPaid} ${styles.shopCardHero}`}
            itemScope
            itemType="https://schema.org/Product"
            style={{ "--cat-color": "#3E7DD6", "--cat-dark": "#1A4FA0" } as React.CSSProperties}
          >
            <a href="/boutique/programme-complet" className={styles.shopCardLink} itemProp="url">
              <figure className={`${styles.shopCardVisual} ${styles.shopCardVisualSm}`}>
                <span className={styles.shopCardVisualBg} aria-hidden="true" />
                <span className={styles.shopCardVisualMark} aria-hidden="true">
                  <CheckMark />
                </span>
                <span className={`${styles.shopCardBadge} ${styles.shopCardBadgeBestseller}`}>
                  <BestsellerStar />
                  Best-seller
                </span>
              </figure>
              <div className={styles.shopCardBody}>
                <span className={styles.shopCardType}>Pass int&eacute;gral &middot; Acc&egrave;s &agrave; vie</span>
                <h3 className={`${styles.shopCardH} ${styles.shopCardHSm}`} itemProp="name">
                  Programme <em>complet</em>.
                </h3>
                <p className={`${styles.shopCardDesc} ${styles.shopCardDescSm}`} itemProp="description">
                  Tous nos guides et masterclass en un seul pass. Mises &agrave; jour
                  &agrave; vie, communaut&eacute; priv&eacute;e, 2 live par mois avec la r&eacute;dac.
                </p>
                <div className={styles.shopCardFooter} itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="EUR" />
                  <meta itemProp="availability" content="https://schema.org/InStock" />
                  <div className={styles.shopCardPrices}>
                    <span className={styles.shopCardPriceStrike}>147&nbsp;&euro;</span>
                    <span className={styles.shopCardPrice} itemProp="price" content="79">79&nbsp;&euro;</span>
                  </div>
                  <span className={styles.shopCardCta}>
                    Tout d&eacute;bloquer
                    <span className={styles.shopCardCtaArrow} aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </div>
            </a>
          </article>
        </div>
      </div>

      {/* ---- Footer rassurance ---- */}
      <footer className={styles.shopFooter}>
        <div className={styles.shopAssurances}>
          <div className={styles.shopAssurance}>
            <ShieldIcon />
            <span><strong>Paiement s&eacute;curis&eacute;</strong><br />Stripe &middot; TVA incluse</span>
          </div>
          <div className={styles.shopAssurance}>
            <BoxIcon />
            <span><strong>Acc&egrave;s &agrave; vie</strong><br />Pas d&apos;abonnement cach&eacute;</span>
          </div>
          <div className={styles.shopAssurance}>
            <DollarIcon />
            <span><strong>Satisfait ou rembours&eacute;</strong><br />30 jours, sans question</span>
          </div>
          <div className={styles.shopAssurance}>
            <ClockIcon />
            <span><strong>T&eacute;l&eacute;chargement instantan&eacute;</strong><br />Tout est &agrave; vous en 30 sec</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
