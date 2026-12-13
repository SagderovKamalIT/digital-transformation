import styles from "./ProgramSpeakersCardImg.module.scss"

const ProgramSpeakersCardImg = ({ src, alt }) => {
  if (!src) {
    return <span className={styles.speakers__placeholder} aria-label={alt} />;
  }

  return (
    <img className={styles.speakers__img} src={src} alt={alt} />
  )
}

export default ProgramSpeakersCardImg;
