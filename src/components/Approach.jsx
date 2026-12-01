import { useLang } from "../i18n/LanguageContext";

// A real sequence, so the steps are numbered.
const steps = [
  {
    title: { en: "Understand", ms: "Fahami" },
    description: {
      en: "Learn how your business runs, find where time is being lost and agree on what needs to improve.",
      ms: "Fahami cara perniagaan anda berjalan, kenal pasti di mana masa terbuang dan setuju tentang apa yang perlu ditambah baik.",
    },
  },
  {
    title: { en: "Design", ms: "Reka" },
    description: {
      en: "Map the workflow, plan the system and choose tools that fit your team and budget.",
      ms: "Petakan aliran kerja, rancang sistem dan pilih alatan yang sesuai dengan pasukan dan bajet anda.",
    },
  },
  {
    title: { en: "Build", ms: "Bina" },
    description: {
      en: "Develop the solution, connect your systems and test it against real situations before launch.",
      ms: "Bangunkan penyelesaian, sambungkan sistem anda dan uji dengan situasi sebenar sebelum dilancarkan.",
    },
  },
  {
    title: { en: "Improve", ms: "Tambah baik" },
    description: {
      en: "Watch how it performs, fix what comes up and keep improving as your business grows.",
      ms: "Pantau prestasinya, baiki isu yang timbul dan terus menambah baik seiring perkembangan perniagaan anda.",
    },
  },
];

function Approach() {
  const { t } = useLang();

  return (
    <section className="band band-tint" id="approach">
      <div className="frame">
        <header className="section-head">
          <h2>
            {t({
              en: "How a project runs",
              ms: "Bagaimana projek dijalankan",
            })}
          </h2>

          <p>
            {t({
              en: "Technology should remove work, not add another layer of it. Every project starts with understanding the process.",
              ms: "Teknologi sepatutnya mengurangkan kerja, bukan menambah lapisan baharu. Setiap projek bermula dengan memahami proses anda.",
            })}
          </p>
        </header>
      </div>

      <ol className="frame steps">
        {steps.map((step, index) => (
          <li className="step" key={step.title.en}>
            <span className="step-number">{index + 1}</span>
            <h3>{t(step.title)}</h3>
            <p>{t(step.description)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Approach;
