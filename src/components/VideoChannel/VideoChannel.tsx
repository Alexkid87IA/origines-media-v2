import s from "./VideoChannel.module.css";

/* ------------------------------------------------------------------ */
/*  Data — 6 programmes, 3 vidéos chacun                               */
/* ------------------------------------------------------------------ */

interface ProgrammeVideo {
  href: string;
  title: string;
  duration: string;
}

interface Programme {
  id: string;
  name: string;
  tagline: string;
  color: string;
  img: string;
  videos: ProgrammeVideo[];
}

const PROGRAMMES: Programme[] = [
  {
    id: "il-etait-une-fois",
    name: "Il était une fois",
    tagline: "Grandes enquêtes et documentaires de fond.",
    color: "#8B7355",
    img: "/videos/vid-01.jpg",
    videos: [
      { href: "/video/sommeil-enquete", title: "Le grand sommeil français.", duration: "24 min" },
      { href: "/video/village-qui-a-dit-non", title: "Le village qui a dit non.", duration: "28 min" },
      { href: "/video/riviere-oubliee", title: "La rivière qu'on a oubliée.", duration: "19 min" },
    ],
  },
  {
    id: "etat-d-esprit",
    name: "État d'esprit",
    tagline: "Comprendre ce qui se joue en nous.",
    color: "#5B7BA5",
    img: "/videos/vid-02.jpg",
    videos: [
      { href: "/video/procrastination-short", title: "Ce que cache la procrastination.", duration: "2 min" },
      { href: "/video/honte-et-parole", title: "La honte, en nous, sans nous.", duration: "14 min" },
      { href: "/video/ennui-modernite", title: "Pourquoi on ne sait plus s'ennuyer.", duration: "11 min" },
    ],
  },
  {
    id: "transmission",
    name: "Transmission",
    tagline: "Ce qu'on reçoit, ce qu'on transmet.",
    color: "#6B8E6B",
    img: "/videos/vid-03.jpg",
    videos: [
      { href: "/video/sens-du-silence", title: "Le sens du silence.", duration: "32 min" },
      { href: "/video/heritage-silence-short", title: "Un héritage en silence.", duration: "1 min" },
      { href: "/video/le-corps-invisible", title: "Le corps qu'on ne voit pas.", duration: "20 min" },
    ],
  },
  {
    id: "secrets-pro",
    name: "Secrets pro.",
    tagline: "Ceux qui font autrement racontent comment.",
    color: "#A07850",
    img: "/videos/vid-04.jpg",
    videos: [
      { href: "/video/ia-lente", title: "Le retour du numérique lent.", duration: "8 min" },
      { href: "/video/demission-29-ans", title: "J'ai démissionné à 29 ans.", duration: "18 min" },
      { href: "/video/travailler-moins", title: "Travailler moins pour créer plus.", duration: "7 min" },
    ],
  },
  {
    id: "imagine",
    name: "Imagine",
    tagline: "L'art comme manière de voir le monde.",
    color: "#9B6B8D",
    img: "/videos/vid-08.jpg",
    videos: [
      { href: "/video/soulages-vitraux", title: "Soulages, la lumière du noir.", duration: "9 min" },
      { href: "/video/les-mains-qui-pensent", title: "Les mains qui pensent.", duration: "12 min" },
      { href: "/video/beaute-des-ruines", title: "La beauté des ruines.", duration: "15 min" },
    ],
  },
  {
    id: "la-lettre",
    name: "La lettre",
    tagline: "Écrire, lire, apprendre — autrement.",
    color: "#7A8B6B",
    img: "/videos/vid-10.jpg",
    videos: [
      { href: "/video/ecole-du-dehors", title: "L'école du dehors.", duration: "15 min" },
      { href: "/video/ecrire-pour-ne-pas-oublier", title: "Écrire pour ne pas oublier.", duration: "12 min" },
      { href: "/video/le-mot-juste", title: "Le mot juste.", duration: "6 min" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Component (server — no "use client")                               */
/* ------------------------------------------------------------------ */

export default function VideoChannel() {
  return (
    <section className={s.vc} aria-labelledby="vc-heading">
      <div className={`${s.chapterMark} mono`}>
        <span className={s.cNum}>Ch.05</span>
        <span className={s.cSep}>/</span>
        <h2 id="vc-heading" className={s.cLabel}>Nos programmes</h2>
      </div>

      <div className={s.sectionIntro}>
        <div className={s.introLeft}>
          <span className={s.introTag}>
            <span className={s.introTagDot} aria-hidden="true" />
            Programmes &middot; Vid&eacute;o
          </span>
          <h3 className={s.introHeadline}>
            Ce qu&rsquo;on a <em>film&eacute; pour vous.</em>
          </h3>
          <p className={s.introDesc}>
            Six programmes originaux, du documentaire d&rsquo;investigation au format
            court. Des histoires qu&rsquo;on ne raconte pas ailleurs.
          </p>
        </div>
        <div className={s.introRight}>
          <a href="/programmes" className={s.introLink} aria-label="Tous les programmes">
            Tous les programmes
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      <div className={s.grid}>
        {PROGRAMMES.map((p) => (
          <article
            key={p.id}
            className={s.card}
            style={{ "--p-color": p.color } as React.CSSProperties}
          >
            <a href={`/programmes/${p.id}`} className={s.cardImgLink} tabIndex={-1}>
              <img
                src={p.img}
                alt={p.name}
                className={s.cardImg}
                loading="lazy"
                decoding="async"
              />
              <span className={s.cardPlay} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </span>
            </a>

            <div className={s.cardBody}>
              <div className={s.cardHeader}>
                <span className={s.cardDot} />
                <h3 className={s.cardName}>{p.name}</h3>
              </div>
              <p className={s.cardTagline}>{p.tagline}</p>

              <div className={s.cardVideos}>
                {p.videos.map((v) => (
                  <a key={v.href} href={v.href} className={s.cardLink}>
                    <h4 className={s.cardTitle}>{v.title}</h4>
                    <span className={s.cardDur}>{v.duration}</span>
                  </a>
                ))}
              </div>

              <div className={s.cardFoot}>
                <a href={`/programmes/${p.id}`} className={s.cardExplore}>
                  Explorer
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={s.cta}>
        <a href="/programmes" className={s.ctaLink}>
          Tous les programmes
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
