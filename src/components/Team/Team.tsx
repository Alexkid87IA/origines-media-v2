import styles from "./Team.module.css";

interface AuthorData {
  href: string;
  initials: string;
  name: string;
  role: string;
  statCount: string;
  statLabel: string;
  topic: string;
  catColor: string;
  catDark: string;
}

const AUTHORS: AuthorData[] = [
  {
    href: "/auteur/camille-dufresne",
    initials: "CD",
    name: "Camille Dufresne",
    role: "Reporter terrain",
    statCount: "42",
    statLabel: "récits",
    topic: "Voyage",
    catColor: "#E67839",
    catDark: "#B04E15",
  },
  {
    href: "/auteur/emilie-roux",
    initials: "ER",
    name: "Émilie Roux",
    role: "Plume portrait",
    statCount: "28",
    statLabel: "portraits",
    topic: "Psychologie",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
  },
  {
    href: "/auteur/leo-marchand",
    initials: "LM",
    name: "Léo Marchand",
    role: "Enquêtes société",
    statCount: "31",
    statLabel: "enquêtes",
    topic: "Société",
    catColor: "#3E7DD6",
    catDark: "#1A4FA0",
  },
  {
    href: "/auteur/mathilde-aubry",
    initials: "MA",
    name: "Mathilde Aubry",
    role: "Essayiste",
    statCount: "19",
    statLabel: "essais",
    topic: "Famille",
    catColor: "#C99B1E",
    catDark: "#8A6700",
  },
  {
    href: "/auteur/julien-serres",
    initials: "JS",
    name: "Julien Serres",
    role: "Critique & recos",
    statCount: "57",
    statLabel: "recos",
    topic: "Culture",
    catColor: "#2E94B5",
    catDark: "#0A6383",
  },
];

export default function Team() {
  return (
    <aside className={styles.team} aria-labelledby="team-heading">
      <div className={styles.teamHead}>
        <div>
          <span className={styles.teamKicker}>
            <span className={styles.teamKickerDot} aria-hidden="true" />
            La rédaction &middot; 12 signatures
          </span>
          <h2 id="team-heading" className={styles.teamTitle}>
            Ceux qui <em>écrivent</em> chaque jour.
          </h2>
        </div>
        <a className={styles.teamAll} href="/rédaction" aria-label="Voir toute la rédaction">
          Toute la rédaction
          <span className={styles.teamAllArrow} aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <ul className={styles.teamGrid} aria-label="Auteurs à suivre">
        {AUTHORS.map((author) => (
          <li
            key={author.href}
            className={styles.teamAuthor}
            itemScope
            itemType="https://schema.org/Person"
            style={{ "--cat-color": author.catColor, "--cat-dark": author.catDark } as React.CSSProperties}
          >
            <a href={author.href} className={styles.teamAuthorLink} itemProp="url">
              <span className={styles.teamMono} aria-hidden="true">{author.initials}</span>
              <span className={styles.teamAuthorName} itemProp="name">{author.name}</span>
              <span className={styles.teamAuthorRole} itemProp="jobTitle">{author.role}</span>
              <span className={styles.teamAuthorStats}>
                <span className={styles.teamAuthorStat}>
                  <strong>{author.statCount}</strong> {author.statLabel}
                </span>
                <span className={styles.teamMetaSep} aria-hidden="true">&middot;</span>
                <span className={styles.teamAuthorStat}>{author.topic}</span>
              </span>
              <span className={styles.teamAuthorFollow}>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  width="11"
                  height="11"
                  aria-hidden="true"
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
                Suivre
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
