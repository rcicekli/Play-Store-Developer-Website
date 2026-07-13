import styles from "./GreenMenuCard.module.scss";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import apps from "../data/apps";

function GreenMenuCard() {

    return (

        <div className={styles.card}>

            <h2 className={styles.title}>
                Uygulamalarımız
            </h2>

            <div className={styles.list}>

                {apps.map((app) => {

                    const Icon = app.icon;

                    return (

                        <Link
                            key={app.id}
                            to={`/app/${app.id}`}
                            className={styles.item}
                        >

                            <div className={styles.left}>

                                <div className={styles.iconBox}>
                                    {Icon && <Icon size={22} />}
                                </div>

                                <div className={styles.info}>

                                    <h3>{app.shortTitle}</h3>

                                    <p>{app.description}</p>

                                </div>

                            </div>

                            <div className={styles.arrow}>
                                <ArrowRight size={18} />
                            </div>

                        </Link>

                    );

                })}

            </div>

        </div>

    );

}

export default GreenMenuCard;