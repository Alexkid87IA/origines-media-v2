import Image from "next/image";
import styles from "./Footer.module.css";

/* ---- Social SVG icons ---- */

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.9 2h3.3l-7.2 8.2L23.7 22h-6.6l-5.2-6.8L5.9 22H2.6l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L6.4 4H4.5l13.2 16Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 8.3a7.3 7.3 0 0 1-4.3-1.4V16a6 6 0 1 1-6-6h1v3.3A2.7 2.7 0 1 0 12.7 16V2h3a4.3 4.3 0 0 0 4.3 4.3v2Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.2H7.4V14h2.7v8h3.4Z" />
  </svg>
);

/* ---- Sitemap data ---- */

const SITEMAP = [
  {
    title: "Articles",
    links: [
      { href: "/articles?verticale=psychologie", label: "Psychologie" },
      { href: "/articles?verticale=societe", label: "Soci\u00e9t\u00e9" },
      { href: "/articles?verticale=famille", label: "Famille" },
      { href: "/articles?verticale=voyage", label: "Voyage" },
      { href: "/articles?verticale=spiritualite", label: "Spiritualit\u00e9" },
      { href: "/articles?verticale=carriere", label: "Carri\u00e8re" },
      { href: "/articles?verticale=art-creativite", label: "Art & Cr\u00e9ativit\u00e9" },
      { href: "/articles?verticale=sante", label: "Sant\u00e9" },
      { href: "/articles?verticale=tech", label: "Tech" },
      { href: "/articles?verticale=business", label: "Business" },
    ],
  },
  {
    title: "Vid\u00e9os",
    links: [
      { href: "/videos?format=reportages", label: "Reportages" },
      { href: "/videos?format=temoignages", label: "T\u00e9moignages" },
      { href: "/videos?format=youtube", label: "Concept YouTube" },
      { href: "/videos?format=shorts", label: "Shorts" },
      { href: "/videos?format=live", label: "Live" },
      { href: "/videos?format=vlogs", label: "Vlogs" },
      { href: "/videos?format=decryptages", label: "D\u00e9cryptages" },
      { href: "/videos?format=debats", label: "D\u00e9bats" },
      { href: "/videos?format=portraits", label: "Portraits" },
      { href: "/videos?format=news", label: "News" },
    ],
  },
  {
    title: "Histoires",
    links: [
      { href: "/histoires?categorie=emotions", label: "\u00c9motions & Bien-\u00eatre" },
      { href: "/histoires?categorie=developpement", label: "D\u00e9veloppement" },
      { href: "/histoires?categorie=parcours", label: "Parcours & R\u00e9silience" },
      { href: "/histoires?categorie=relations", label: "Relations & Famille" },
      { href: "/histoires?categorie=sante", label: "Sant\u00e9 mentale" },
      { href: "/histoires?categorie=epreuves", label: "\u00c9preuves & Inspiration" },
      { href: "/racontez-votre-histoire", label: "Racontez la v\u00f4tre" },
    ],
  },
  {
    title: "Immersions",
    links: [
      { href: "/immersions?type=enquetes", label: "Enqu\u00eates au long cours" },
      { href: "/immersions?type=portraits", label: "Portraits immersifs" },
      { href: "/immersions?type=essais", label: "Essais" },
      { href: "/immersions?type=reportages", label: "Reportages de terrain" },
      { href: "/immersions?type=confidences", label: "Confidences" },
      { href: "/abonnement", label: "S\u2019abonner \u00b7 7\u00a0\u20ac/mois" },
      { href: "/immersions", label: "Toutes les immersions" },
    ],
  },
  {
    title: "Recos",
    links: [
      { href: "/recommandations?type=livre", label: "Livres" },
      { href: "/recommandations?type=film", label: "Films & S\u00e9ries" },
      { href: "/recommandations?type=musique", label: "Musique" },
      { href: "/recommandations?type=podcast", label: "Podcasts" },
      { href: "/recommandations?type=reseaux-sociaux", label: "R\u00e9seaux sociaux" },
      { href: "/recommandations?type=youtube", label: "YouTube" },
      { href: "/recommandations?type=activite", label: "Activit\u00e9s" },
      { href: "/recommandations?type=destination", label: "Destinations" },
      { href: "/recommandations?type=culture", label: "Culture" },
      { href: "/recommandations?type=produit", label: "Produits" },
    ],
  },
];

const BOUTIQUE_LINKS = [
  { href: "/boutique/kit-introspection", label: "Kit d\u2019Introspection", price: "Gratuit" },
  { href: "/boutique/masterclass-storytelling", label: "Masterclass Storytelling", price: "29\u20ac" },
  { href: "/boutique/guide-mindset", label: "Guide Mindset", price: "19\u20ac" },
  { href: "/boutique/programme-complet", label: "Programme Complet", price: "79\u20ac" },
];

const ABOUT_LINKS = [
  { href: "/a-propos", label: "Notre mission" },
  { href: "/equipe", label: "L\u2019\u00e9quipe" },
  { href: "/carriere", label: "Carri\u00e8res" },
  { href: "/contact", label: "Contact presse" },
  { href: "/partenariats", label: "Partenariats" },
  { href: "/newsletter", label: "Newsletter" },
];

const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions l\u00e9gales" },
  { href: "/cgu", label: "CGU" },
  { href: "/confidentialite", label: "Confidentialit\u00e9" },
  { href: "/cookies", label: "Cookies" },
  { href: "/sitemap.xml", label: "Plan du site" },
];

const SOCIAL_LINKS = [
  { href: "https://youtube.com/@originesmedia", label: "YouTube", icon: <YouTubeIcon /> },
  { href: "https://x.com/originesmedia", label: "X", icon: <XIcon /> },
  { href: "https://instagram.com/originesmedia", label: "Instagram", icon: <InstagramIcon /> },
  { href: "https://tiktok.com/@originesmedia", label: "TikTok", icon: <TikTokIcon /> },
  { href: "https://facebook.com/originesmedia", label: "Facebook", icon: <FacebookIcon /> },
];

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        {/* ---- Head: manifesto + lead ---- */}
        <div className={styles.footerHead}>
          <h2 className={styles.big}>
            Des r&eacute;cits qui <em>restent</em>.<br />
            Un m&eacute;dia qui <em>&eacute;coute</em>.
          </h2>
          <div>
            <p className={styles.lead}>
              On &eacute;crit comme on parlerait &agrave; quelqu&apos;un d&apos;intelligent qui n&apos;a pas encore le contexte. Chaque semaine, une histoire longue, un podcast, une s&eacute;rie &mdash; pour comprendre ce qui nous arrive.
              <span className={styles.leadSub}>Origines Media &middot; Paris &middot; Avril 2026</span>
            </p>
          </div>
        </div>

        {/* ---- Sitemap 6-column grid ---- */}
        <nav className={styles.footerMap} aria-label="Plan du site">
          {SITEMAP.map((col) => (
            <div key={col.title} className={styles.footerCol}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          ))}

          {/* Boutique + A propos (combined column) */}
          <div className={styles.footerCol}>
            <h4>Boutique</h4>
            <ul>
              {BOUTIQUE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.label} <span className={styles.price}>{link.price}</span>
                  </a>
                </li>
              ))}
            </ul>
            <h4 style={{ marginTop: 32 }}>&Agrave; propos</h4>
            <ul>
              {ABOUT_LINKS.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
        </nav>

        {/* ---- Bottom strip ---- */}
        <div className={styles.footerStrip}>
          <div className={styles.left}>
            <Image
              src="/logos/logo-black.png"
              alt="Origines"
              width={112}
              height={28}
              style={{ height: 28, width: "auto" }}
            />
            <div className={styles.copy}>
              &copy; 2026 Origines Media<br />
              ISSN 2974-0912 &middot; Paris
            </div>
          </div>
          <div className={styles.legal}>
            {LEGAL_LINKS.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
          <div className={styles.footerSocial} aria-label="R\u00e9seaux sociaux">
            {SOCIAL_LINKS.map((social) => (
              <a key={social.href} href={social.href} aria-label={social.label} rel="noopener">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ---- Signature wordmark ---- */}
        <div className={styles.footerSignature}>
          <div className={styles.wordmarkHuge}>Orig<em>ines</em></div>
        </div>
      </div>
    </footer>
  );
}
