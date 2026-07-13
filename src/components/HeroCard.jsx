import { Link } from "react-router-dom";
import styles from "./HeroCard.module.scss";

function HeroCard({ app }) {

  const Icon = app.icon;

  return (
    <Link
      to={`/app/${app.id}`}
      className={styles.card}
    >

      <img
        src={app.image}
        alt={app.title}
      />


   <div className={styles.overlay}>

  <div className={styles.titleBox}>

    <h2 className={styles.title}>
      {app.title}
    </h2>


    {Icon && (
      <div className={styles.iconBox}>
        <Icon size={28} />
      </div>
    )}

  </div>

</div>


    </Link>
  );
}

export default HeroCard;