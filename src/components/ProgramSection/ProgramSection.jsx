import styles from "./ProgramSection.module.scss";
import ProgramSmallCard from "./ProgramSmallCard/ProgramSmallCard";
import ProgramButton from "./ProgramButton/ProgramButton";
import ProgramBigCard from "./ProgrammBigCard/ProgramBigCard";
import ProgramSpeakers from "./ProgramSpeakers/ProgramSpeakers";
import {
  speakersData,
  speakersDataPart2,
  speakersDataYouth,
} from "./ProgramSpeakers/speakersData";
import Title from "../Title/Title";

const ProgramSection = () => {
  return (
    <div className={styles.program}>
      <div className={styles.section__wrap}>
        <div id="program" className={styles.program__container}>
          <Title className={styles.program__title}>ПРОГРАММА КОНФЕРЕНЦИИ</Title>

          <div className={styles.program__sections}>
            <div className={styles.program__section}>
              <ProgramSmallCard className="myCustomClass">
                  <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>09:00-10:00</h3>

                <ProgramButton >РЕГИСТРАЦИЯ

                </ProgramButton>

                <span className={styles.program__span}></span>
              </ProgramSmallCard>

              <ProgramBigCard>
                <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>10:00-11:15</h3>

                <div className={styles.program__sectionContainer}>
                  <ProgramButton>ПАНЕЛЬНАЯ ДИСКУССИЯ</ProgramButton>

                  <p>Цифровые технологии для бизнеса</p>
                </div>
                <p className={styles.program__location}>
                  Место проведения: конференц-зал экономического факультета РУДН
                </p>

                <span className={styles.program__span}></span>

                <div className={styles.program__container}>
                  <h3 className={`${styles.program__sectionTitle} ${styles.program__sectionMobile}`}>СПИКЕРЫ</h3>

                  <div>
                    <ProgramSpeakers data={speakersData} />
                  </div>
                </div>
              </ProgramBigCard>
            </div>

            <div className={styles.program__sectionPart2}>
              <ProgramSmallCard className="myCustomClass">
                <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>11:15-11:30</h3>

                <ProgramButton>ПЕРЕРЫВ</ProgramButton>
                <span className={styles.program__span}></span>
              </ProgramSmallCard>

              <ProgramBigCard>
                <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>11:30-13:00</h3>

                <div className={styles.program__sectionContainer}>
                  <ProgramButton>ПАНЕЛЬНАЯ ДИСКУССИЯ</ProgramButton>

                  <p>Цифровые технологии в сфере туризма и индустрии гостеприимства</p>
                </div>
                <p className={styles.program__location}>
                  Место проведения: конференц-зал экономического факультета РУДН
                </p>

                <span className={styles.program__span}></span>

                <div className={styles.program__container}>
                  <h3 className={`${styles.program__sectionTitle} ${styles.program__sectionMobile}`}>СПИКЕРЫ</h3>

                  <div>
                    <ProgramSpeakers data={speakersDataPart2} />
                  </div>
                </div>
              </ProgramBigCard>
            </div>

            <div className={styles.program__sectionSmall}>
              <ProgramSmallCard className="myCustomClass">
                <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>13:00-13:30</h3>

                <ProgramButton>КОФЕ-БРЕЙК</ProgramButton>
                <span className={styles.program__span}></span>
              </ProgramSmallCard>

              <ProgramBigCard>
                <h3 className={`${styles.program__sectionTitle} ${styles.program__container}`}>13:30-14:50</h3>

                <div className={styles.program__sectionContainer}>
                  <ProgramButton>МОЛОДЕЖНАЯ СЕКЦИЯ</ProgramButton>
                  <p>Цифровые технологии в управлении</p>
                </div>
                <p className={styles.program__location}>
                  Место проведения: зал №1 главного корпуса РУДН
                </p>
                <span className={styles.program__span}></span>

                <div className={styles.program__container}>
                  <h3 className={`${styles.program__sectionTitle} ${styles.program__sectionMobile}`}>МОДЕРАТОР</h3>

                  <div>
                    <ProgramSpeakers data={speakersDataYouth} />
                  </div>
                </div>
              </ProgramBigCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramSection;
