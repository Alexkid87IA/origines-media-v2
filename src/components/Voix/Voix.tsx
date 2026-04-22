import styles from "./Voix.module.css";

/* ── Data ── */

interface SecondaryCard {
  href: string;
  category: string;
  readtime: string;
  quote: React.ReactNode;
  author: string;
  date: string;
  datetime: string;
  catColor: string;
  catDark: string;
}

const SECONDARY_CARDS: SecondaryCard[] = [
  {
    href: "/histoire/procrastination-honte",
    category: "Émotions & Bien-être",
    readtime: "7 min",
    quote: (
      <>
        Ce n&rsquo;est pas la paresse. C&rsquo;est la <em>honte</em>. Et je ne l&rsquo;ai
        compris qu&rsquo;à 38 ans, en thérapie.
      </>
    ),
    author: "Sarah, 38 ans",
    date: "Hier",
    datetime: "2026-04-20",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
  },
  {
    href: "/histoire/partir-seul-a-50",
    category: "Parcours & Résilience",
    readtime: "9 min",
    quote: (
      <>
        À 52 ans, après le divorce, j&rsquo;ai vendu la maison.
        Je suis partie <em>seule</em>. Et quelque chose s&rsquo;est réparé.
      </>
    ),
    author: "Hélène, 52 ans",
    date: "Il y a 4 jours",
    datetime: "2026-04-17",
    catColor: "#2E9B74",
    catDark: "#0A6848",
  },
  {
    href: "/histoire/la-depression-de-mon-frere",
    category: "Santé mentale",
    readtime: "11 min",
    quote: (
      <>
        Mon frère ne parle presque plus. Je ne sais plus comment{" "}
        <em>entrer</em> dans sa chambre — alors j&rsquo;ai décidé d&rsquo;écrire.
      </>
    ),
    author: "Théo, 29 ans",
    date: "Il y a 6 jours",
    datetime: "2026-04-15",
    catColor: "#2E94B5",
    catDark: "#0A6383",
  },
];

interface ThemeChip {
  href: string;
  label: string;
  count: number;
  chipColor: string;
}

const THEME_CHIPS: ThemeChip[] = [
  { href: "/histoires?categorie=emotions", label: "Émotions & Bien-être", count: 94, chipColor: "#7B5CD6" },
  { href: "/histoires?categorie=developpement", label: "Développement", count: 78, chipColor: "#5AA352" },
  { href: "/histoires?categorie=parcours", label: "Parcours & Résilience", count: 67, chipColor: "#2E9B74" },
  { href: "/histoires?categorie=relations", label: "Relations & Famille", count: 109, chipColor: "#C99B1E" },
  { href: "/histoires?categorie=sante", label: "Santé mentale", count: 41, chipColor: "#2E94B5" },
  { href: "/histoires?categorie=epreuves", label: "Épreuves & Inspiration", count: 23, chipColor: "#5A66D6" },
];

/* ── Component ── */

export default function Voix() {
  return (
    <section className={styles.voix} aria-labelledby="voix-heading">

      <header className={styles.voixHead}>
        <div className={styles.voixLabel}>
          <span className={styles.voixKicker}>
            <span className={styles.voixKickerDot} aria-hidden="true" />
            Vos histoires &middot; 412 publiées
          </span>
          <h2 id="voix-heading" className={styles.voixTitle}>
            La parole est <em>à vous</em>.
          </h2>
          <p className={styles.voixDeck}>
            Des récits écrits par des lecteurs, publiés avec eux.
            Des voix qui se ressemblent, qui se cherchent, qui se reconnaissent.
          </p>
        </div>
        <a className={styles.voixAll} href="/histoires" aria-label="Parcourir toutes les histoires">
          Toutes les histoires
          <span className={styles.voixAllArrow} aria-hidden="true">&rarr;</span>
        </a>
      </header>

      {/* ====== FEATURED : 1 grande citation magazine ====== */}
      <article
        className={styles.voixFeatured}
        itemScope
        itemType="https://schema.org/SocialMediaPosting"
        style={{ "--cat-color": "#C99B1E", "--cat-dark": "#8A6700" } as React.CSSProperties}
      >
        <a href="/histoire/la-lettre-que-j-ai-jamais-envoyee" className={styles.voixFeaturedLink} itemProp="url">
          <div className={styles.voixFeaturedStamp}>
            <span className={styles.voixFeaturedStampLabel}>Histoire de la semaine</span>
            <span className={styles.voixFeaturedStampNum}>N&deg; 412</span>
          </div>

          <blockquote className={styles.voixFeaturedQuote}>
            <span className={styles.voixFeaturedMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 7c-2 0-4 1-4 4v6h6v-6H6c0-1.5.5-2 1.5-3zm10 0c-2 0-4 1-4 4v6h6v-6h-3c0-1.5.5-2 1.5-3z" />
              </svg>
            </span>
            <p className={styles.voixFeaturedText} itemProp="headline">
              J&rsquo;ai écrit cette lettre à 22 ans. Je ne l&rsquo;ai postée qu&rsquo;à <em>34</em>.
              Et ma mère ne l&rsquo;a jamais lue.
            </p>
          </blockquote>

          <footer className={styles.voixFeaturedFoot}>
            <div className={styles.voixFeaturedAuthor}>
              <span className={styles.voixFeaturedAuthorLine} />
              <cite className={styles.voixFeaturedAuthorName} itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name">Mathilde, 34 ans</span>
              </cite>
            </div>
            <div className={styles.voixFeaturedMeta}>
              <span className={styles.voixChip} itemProp="articleSection">Relations &amp; Famille</span>
              <span className={styles.voixMetaSep} aria-hidden="true">&middot;</span>
              <time itemProp="datePublished" dateTime="2026-04-19">Publiée il y a 2 jours</time>
              <span className={styles.voixMetaSep} aria-hidden="true">&middot;</span>
              <span>12 min de lecture</span>
            </div>
            <span className={styles.voixFeaturedCta}>
              Lire l&rsquo;histoire complète
              <span className={styles.voixFeaturedCtaArrow} aria-hidden="true">&rarr;</span>
            </span>
          </footer>
        </a>
      </article>

      {/* ====== 3 CITATIONS SECONDAIRES ====== */}
      <div className={styles.voixRowHead}>
        <h3 className={styles.voixRowTitle}>Également cette semaine</h3>
        <span className={styles.voixRowCount}>3 voix sur 412</span>
      </div>

      <ul className={styles.voixGrid} aria-label="Autres histoires de la semaine">
        {SECONDARY_CARDS.map((card) => (
          <li
            key={card.href}
            className={styles.voixCard}
            itemScope
            itemType="https://schema.org/SocialMediaPosting"
            style={{ "--cat-color": card.catColor, "--cat-dark": card.catDark } as React.CSSProperties}
          >
            <a href={card.href} className={styles.voixCardLink} itemProp="url">
              <div className={styles.voixCardMeta}>
                <span className={styles.voixChip} itemProp="articleSection">{card.category}</span>
                <span className={styles.voixCardReadtime}>{card.readtime}</span>
              </div>
              <blockquote className={styles.voixCardQuote}>
                <p className={styles.voixCardText} itemProp="headline">
                  {card.quote}
                </p>
              </blockquote>
              <footer className={styles.voixCardFoot}>
                <span className={styles.voixCardAuthorLine} />
                <span className={styles.voixCardAuthor} itemProp="author" itemScope itemType="https://schema.org/Person">
                  <span itemProp="name">{card.author}</span>
                </span>
                <span className={styles.voixMetaSep} aria-hidden="true">&middot;</span>
                <time itemProp="datePublished" dateTime={card.datetime}>{card.date}</time>
              </footer>
            </a>
          </li>
        ))}
      </ul>

      {/* ====== SUB-NAV : 6 thématiques en chips ====== */}
      <nav className={styles.voixThemes} aria-label="Parcourir par thématique">
        <span className={styles.voixThemesLabel}>Parcourir par thématique</span>
        <div className={styles.voixThemesChips}>
          {THEME_CHIPS.map((chip) => (
            <a
              key={chip.href}
              href={chip.href}
              className={styles.voixThemeChip}
              style={{ "--chip-color": chip.chipColor } as React.CSSProperties}
            >
              <span className={styles.voixThemeChipDot} />
              {chip.label}
              <span className={styles.voixThemeChipCount}>{chip.count}</span>
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}
