import styles from "./WeekCalendar.module.css";

interface DayData {
  label: string;
  num: number;
  format: string;
  title: string;
  status: string;
  catColor: string;
  catDark: string;
  state: "past" | "today" | "future" | "highlight";
}

const DAYS: DayData[] = [
  {
    label: "Lun.",
    num: 21,
    format: "Immersion",
    title: "Six mois chez les Cissé.",
    status: "Publié",
    catColor: "#7B5CD6",
    catDark: "#4A2FA8",
    state: "past",
  },
  {
    label: "Mar.",
    num: 22,
    format: "Reportage vidéo",
    title: "Le grand sommeil français.",
    status: "Publié",
    catColor: "#E67839",
    catDark: "#B04E15",
    state: "past",
  },
  {
    label: "Mer.",
    num: 23,
    format: "Récit",
    title: "2 200 km à pied, seul.",
    status: "Publié",
    catColor: "#2E9B74",
    catDark: "#0A6848",
    state: "past",
  },
  {
    label: "Jeu.",
    num: 24,
    format: "Collection · ép. 07",
    title: "Secrets professionnels.",
    status: "Aujourd\u2019hui",
    catColor: "#3E7DD6",
    catDark: "#1A4FA0",
    state: "today",
  },
  {
    label: "Ven.",
    num: 25,
    format: "Essai",
    title: "Le silence est un luxe.",
    status: "Demain",
    catColor: "#5A66D6",
    catDark: "#2A34A0",
    state: "future",
  },
  {
    label: "Sam.",
    num: 26,
    format: "Histoire lecteur",
    title: "La lettre jamais envoyée.",
    status: "À paraître",
    catColor: "#C99B1E",
    catDark: "#8A6700",
    state: "future",
  },
  {
    label: "Dim.",
    num: 27,
    format: "Newsletter N° 43",
    title: "L\u2019édition du dimanche.",
    status: "7h du matin",
    catColor: "#D64C90",
    catDark: "#A01A5F",
    state: "highlight",
  },
];

const STATE_CLASS: Record<DayData["state"], string> = {
  past: styles.dayPast,
  today: styles.dayToday,
  future: "",
  highlight: styles.dayHighlight,
};

export default function WeekCalendar() {
  return (
    <aside className={styles.weekcal} aria-labelledby="weekcal-heading">
      <div className={styles.weekcalHead}>
        <span className={styles.weekcalKicker}>
          <span className={styles.weekcalKickerDot} aria-hidden="true" />
          Semaine du <time dateTime="2026-04-21">21 au 27 avril</time>
        </span>
        <h2 id="weekcal-heading" className={styles.weekcalTitle}>
          Ce qui paraît <em>cette semaine</em>.
        </h2>
        <span className={styles.weekcalLegend} aria-hidden="true">
          7 jours &middot; 7 rendez-vous éditoriaux
        </span>
      </div>

      <ol className={styles.weekcalGrid} aria-label="Agenda éditorial de la semaine">
        {DAYS.map((d) => (
          <li
            key={d.num}
            className={`${styles.weekcalDay} ${STATE_CLASS[d.state]}`}
            style={{ "--cat-color": d.catColor, "--cat-dark": d.catDark } as React.CSSProperties}
          >
            <span className={styles.weekcalDayLabel}>{d.label}</span>
            <span className={styles.weekcalDayNum}>{d.num}</span>
            <span className={styles.weekcalDayFormat}>{d.format}</span>
            <span className={styles.weekcalDayTitle}>{d.title}</span>
            <span className={styles.weekcalDayStatus}>{d.status}</span>
          </li>
        ))}
      </ol>

      <footer className={styles.weekcalFoot}>
        <span className={styles.weekcalFootPitch}>
          Un rendez-vous chaque jour, un récit chaque dimanche.
        </span>
        <a href="/calendrier" className={styles.weekcalFootCta}>
          Voir le calendrier complet
          <span aria-hidden="true">&rarr;</span>
        </a>
      </footer>
    </aside>
  );
}
