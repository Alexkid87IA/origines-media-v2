import styles from "./Marquee.module.css";

const ITEMS = [
  { cls: styles.psy, text: "Nouveau \u00b7 Pourquoi on remet toujours \u00e0 demain" },
  { cls: styles.voy, text: "R\u00e9cit \u00b7 2\u00a0200 km \u00e0 pied sur la via Francigena" },
  { cls: styles.soc, text: "Enqu\u00eate \u00b7 La moiti\u00e9 des Fran\u00e7ais dort mal" },
  { cls: styles.art, text: "Portfolio \u00b7 Les derniers vitraux de Pierre Soulages" },
  { cls: styles.san, text: "Sant\u00e9 \u00b7 Ce que l\u2019alimentation change au sommeil" },
  { cls: styles.tec, text: "Tech \u00b7 Le retour du num\u00e9rique lent" },
  { cls: styles.car, text: "Carri\u00e8re \u00b7 J\u2019ai d\u00e9missionn\u00e9 \u00e0 29 ans" },
  { cls: styles.spi, text: "Spiritualit\u00e9 \u00b7 Trois jours de silence \u00e0 l\u2019abbaye" },
];

export default function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.marqueeInner}>
        {/* Original + duplicate for seamless loop */}
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className={item.cls}>
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
