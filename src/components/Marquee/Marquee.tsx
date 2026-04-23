import styles from "./Marquee.module.css";

const ITEMS = [
  { cls: styles.esprit, text: "L'Esprit \u00b7 Pourquoi on remet toujours \u00e0 demain" },
  { cls: styles.esprit, text: "L'Esprit \u00b7 Le silence, dernier luxe collectif" },
  { cls: styles.corps, text: "Le Corps \u00b7 Ce que l'alimentation change au sommeil" },
  { cls: styles.corps, text: "Le Corps \u00b7 Respirer, d'abord" },
  { cls: styles.liens, text: "Les Liens \u00b7 Le grand sommeil fran\u00e7ais" },
  { cls: styles.liens, text: "Les Liens \u00b7 Six mois dans une famille qui ne se parlait plus" },
  { cls: styles.monde, text: "Le Monde \u00b7 2 200 km \u00e0 pied sur la via Francigena" },
  { cls: styles.monde, text: "Le Monde \u00b7 Les derniers vitraux de Pierre Soulages" },
  { cls: styles.avenir, text: "L'Avenir \u00b7 Le retour du num\u00e9rique lent" },
  { cls: styles.avenir, text: "L'Avenir \u00b7 J'ai d\u00e9missionn\u00e9 \u00e0 29 ans" },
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
