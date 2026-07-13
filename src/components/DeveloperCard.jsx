import styles from "./DeveloperCard.module.scss";

function DeveloperCard() {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <h3>Ramazan Çiçekli</h3>
        <h5>Developer</h5>
        <p>
          "Modern web ve mobil ekosisteminde full-stack disipliniyle uçtan uca
          çözümler üretiyorum; React ile dinamik arayüzler geliştiriyor, backend
          mimarileri kurguluyor ve Android platformu için hibrit çözümler
          tasarlıyorum. Karmaşık problemleri temiz kodla çözmeyi, ölçeklenebilir
          ve kullanıcı odaklı dijital deneyimler inşa etmeyi hedefliyorum."
        </p>
      </div>

      <div className={styles.links}>
        <a
          href="https://github.com/rcicekli"
          className={styles.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/rcicekli/"
          className={styles.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export default DeveloperCard;
