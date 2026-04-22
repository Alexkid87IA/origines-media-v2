import styles from "./ShareStory.module.css";

export default function ShareStory() {
  return (
    <aside className={styles.sharestory} aria-labelledby="sharestory-heading">
      {/* Large decorative quotation mark */}
      <span className={styles.sharestoryDeco} aria-hidden="true">
        &ldquo;
      </span>

      <div className={styles.sharestoryInner}>

        {/* Left : pitch éditorial */}
        <div className={styles.sharestoryPitch}>
          <div className={styles.sharestoryKicker}>
            <span className={styles.sharestoryKickerDot} aria-hidden="true" />
            Vos histoires &middot; 1&nbsp;287 reçues en 2026
          </div>

          <h2 id="sharestory-heading" className={styles.sharestoryH}>
            Vous avez une histoire<br />
            <em>qui mérite d&rsquo;être entendue</em>&nbsp;?
          </h2>

          <p className={styles.sharestoryDeck}>
            Un récit, un témoignage, un moment-pivot. Quelque chose que vous n&rsquo;avez
            jamais dit à voix haute. On vous lit, on vous appelle, et si l&rsquo;histoire
            le demande — on la publie avec vous.
          </p>

          {/* Process étapes — timeline verticale */}
          <ol className={styles.sharestorySteps} aria-label="Processus">
            <li className={styles.sharestoryStep}>
              <span className={styles.sharestoryStepIndicator}>
                <span className={styles.sharestoryStepNum}>01</span>
                <span className={styles.sharestoryStepLine} aria-hidden="true" />
              </span>
              <span className={styles.sharestoryStepText}>
                <span className={styles.sharestoryStepTitle}>Vous écrivez</span>
                <span className={styles.sharestoryStepDesc}>
                  10 minutes suffisent. Aucune forme imposée.
                </span>
              </span>
            </li>
            <li className={styles.sharestoryStep}>
              <span className={styles.sharestoryStepIndicator}>
                <span className={styles.sharestoryStepNum}>02</span>
                <span className={styles.sharestoryStepLine} aria-hidden="true" />
              </span>
              <span className={styles.sharestoryStepText}>
                <span className={styles.sharestoryStepTitle}>On vous lit</span>
                <span className={styles.sharestoryStepDesc}>
                  Un membre de la rédac vous répond sous 5&nbsp;jours.
                </span>
              </span>
            </li>
            <li className={styles.sharestoryStep}>
              <span className={styles.sharestoryStepIndicator}>
                <span className={styles.sharestoryStepNum}>03</span>
              </span>
              <span className={styles.sharestoryStepText}>
                <span className={styles.sharestoryStepTitle}>On publie ensemble</span>
                <span className={styles.sharestoryStepDesc}>
                  Anonyme ou signé — vous décidez.
                </span>
              </span>
            </li>
          </ol>

          {/* CTAs */}
          <div className={styles.sharestoryCtas}>
            <a
              href="/share-story"
              className={`${styles.sharestoryCta} ${styles.sharestoryCtaPrimary}`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                width="14"
                height="14"
                aria-hidden="true"
              >
                <path d="M16.5 3.5 20 7l-9.5 9.5L5 17l0.5-5.5 11-8Z" />
                <path d="M14 6l3 3" />
              </svg>
              <span>Raconter mon histoire</span>
              <span className={styles.sharestoryCtaArrow} aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="/histoires"
              className={`${styles.sharestoryCta} ${styles.sharestoryCtaGhost}`}
            >
              <span>Lire celles déjà publiées</span>
              <span className={styles.sharestoryCtaCount}>412</span>
            </a>
          </div>

          <p className={styles.sharestoryTrust}>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path d="M8 1l6 3v4c0 4-3 6.5-6 7-3-.5-6-3-6-7V4l6-3z" />
            </svg>
            <span>Confidentialité garantie &middot; Aucun partage &middot; Anonymat possible</span>
          </p>
        </div>

        {/* Right : citation d'histoire publiée + mini preuve */}
        <div className={styles.sharestoryProof}>
          <blockquote className={styles.sharestoryQuote}>
            <span className={styles.sharestoryQuoteMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 7c-2 0-4 1-4 4v6h6v-6H6c0-1.5.5-2 1.5-3zm10 0c-2 0-4 1-4 4v6h6v-6h-3c0-1.5.5-2 1.5-3z" />
              </svg>
            </span>
            <p className={styles.sharestoryQuoteText}>
              Je n&rsquo;avais jamais parlé de cette année à personne. Écrire à{" "}
              <em>Origines</em>, c&rsquo;était comme le dire une fois pour toutes —
              et après, pouvoir passer à autre chose.
            </p>
            <footer className={styles.sharestoryQuoteFooter}>
              <cite className={styles.sharestoryQuoteAuthor}>Mathilde, 34 ans</cite>
              <span className={styles.sharestoryQuoteSep} aria-hidden="true">&middot;</span>
              <span className={styles.sharestoryQuoteSource}>Histoire publiée en avril</span>
            </footer>
          </blockquote>

          {/* Mini stats sous la citation */}
          <dl className={styles.sharestoryStats}>
            <div className={styles.sharestoryStat}>
              <dt>1&nbsp;287</dt>
              <dd>histoires reçues cette année</dd>
            </div>
            <div className={styles.sharestoryStat}>
              <dt>5 j</dt>
              <dd>réponse moyenne</dd>
            </div>
            <div className={styles.sharestoryStat}>
              <dt>412</dt>
              <dd>publiées depuis 2022</dd>
            </div>
          </dl>
        </div>

      </div>
    </aside>
  );
}
