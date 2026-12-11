import styles from "./ProgramSpeakers.module.scss";
import ProgramSpeakersCard from "./ProgramSpeakersCard/ProgramSpeakersCard";

const ProgramSpeakers = ({ data }) => {
  return (
    <div className={styles.speakers}>
      <div className={styles.speakers__list}>
        {data.map((s) => (
          <ProgramSpeakersCard key={s.name} src={s.src} alt={s.alt} name={s.name}>
            {s.text}
          </ProgramSpeakersCard>
        ))}
      </div>
    </div>
  );
};

export default ProgramSpeakers;
