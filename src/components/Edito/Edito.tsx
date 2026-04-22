import s from "./Edito.module.css";

/* ------------------------------------------------------------------ */
/*  Edito — "La lettre du dimanche"                                    */
/*  Weekly editorial signed by Alex. Blockquote in Fraunces italic     */
/*  + monogram signature + archive of the last 3 letters.              */
/* ------------------------------------------------------------------ */

export default function Edito() {
  return (
    <article
      className={s.edito}
      itemScope
      itemType="https://schema.org/OpinionNewsArticle"
      aria-labelledby="edito-heading"
    >
      <meta itemProp="inLanguage" content="fr-FR" />
      <meta itemProp="datePublished" content="2026-04-21T07:00:00+02:00" />
      <meta
        itemProp="publisher"
        content="https://origines.media/#organization"
      />

      <div className={s.inner}>
        {/* --- Header: kicker + numero + date --- */}
        <header className={s.kickerRow}>
          <span className={s.kicker}>
            <span className={s.kickerLine} aria-hidden="true" />
            <span className={s.kickerLabel}>Lettre du dimanche</span>
            <span className={s.kickerNum}>N&deg; 42</span>
          </span>
          <time className={s.date} dateTime="2026-04-21">
            <span className={s.dateDay}>Dimanche</span>
            <span className={s.dateFull}>21 avril 2026</span>
          </time>
        </header>

        {/* --- Title --- */}
        <h2 id="edito-heading" className={s.title} itemProp="headline">
          Ce qu&rsquo;on a failli <em>ne pas dire</em>.
        </h2>

        {/* --- Blockquote extract --- */}
        <blockquote className={s.extract} itemProp="description">
          <p className={s.text}>
            Cette semaine, j&rsquo;ai failli ne pas &eacute;crire cette
            lettre. Et puis <em>on m&rsquo;a envoy&eacute; une histoire</em>{" "}
            &mdash; celle d&rsquo;une femme qui a pass&eacute; dix ans
            &agrave; ranger ses propres mots dans une bo&icirc;te, sans
            savoir qu&rsquo;on allait les lire.
          </p>
          <p className={`${s.text} ${s.textTwo}`}>
            C&rsquo;est l&agrave; qu&rsquo;on a compris pourquoi on fait{" "}
            <em>tout &ccedil;a</em>.
          </p>
        </blockquote>

        {/* --- Footer: signature + CTA --- */}
        <footer className={s.foot}>
          <div className={s.sign}>
            <span className={s.signLine} aria-hidden="true" />
            <span
              className={s.signAuthor}
              itemProp="author"
              itemScope
              itemType="https://schema.org/Person"
            >
              <span className={s.signMono} aria-hidden="true">
                AQ
              </span>
              <span className={s.signText}>
                <span className={s.signName} itemProp="name">
                  Alex Quilghini
                </span>
                <span className={s.signRole} itemProp="jobTitle">
                  Fondateur d&rsquo;Origines
                </span>
              </span>
            </span>
          </div>
          <a
            href="/lettre/42"
            className={s.cta}
            itemProp="url"
            aria-label="Lire la Lettre du dimanche N&deg; 42 en entier"
          >
            <span>Lire la lettre en entier</span>
            <span className={s.ctaArrow} aria-hidden="true">
              &rarr;
            </span>
          </a>
        </footer>

        {/* --- Mini archive: 3 dernieres lettres --- */}
        <nav
          className={s.archive}
          aria-label="Dernieres lettres du dimanche"
        >
          <span className={s.archiveLabel}>
            Aussi dans les derni&egrave;res lettres
          </span>
          <ol className={s.archiveList}>
            <li>
              <a href="/lettre/41">
                <span className={s.archiveNum}>N&deg; 41</span>
                <span className={s.archiveTitle}>
                  Pourquoi on n&rsquo;&eacute;crit pas plus vite.
                </span>
                <time dateTime="2026-04-14">14 avril</time>
              </a>
            </li>
            <li>
              <a href="/lettre/40">
                <span className={s.archiveNum}>N&deg; 40</span>
                <span className={s.archiveTitle}>
                  Ce que j&rsquo;ai appris en &eacute;coutant 1 287 lecteurs.
                </span>
                <time dateTime="2026-04-07">7 avril</time>
              </a>
            </li>
            <li>
              <a href="/lettre/39">
                <span className={s.archiveNum}>N&deg; 39</span>
                <span className={s.archiveTitle}>
                  On a arr&ecirc;t&eacute; les notifications push.
                </span>
                <time dateTime="2026-03-31">31 mars</time>
              </a>
            </li>
          </ol>
          <a href="/lettres" className={s.archiveAll}>
            Toutes les lettres
            <span aria-hidden="true">&rarr;</span>
          </a>
        </nav>
      </div>
    </article>
  );
}
