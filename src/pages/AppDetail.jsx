import { useState } from "react";
import { useParams } from "react-router-dom";

import apps from "../data/apps";

import styles from "./AppDetail.module.scss";

function AppDetail() {
  const { id } = useParams();

  const app = apps.find((a) => a.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(null);

  if (!app) {
    return (
      <div className={styles.notFound}>
        <h1>Uygulama Bulunamadı</h1>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Hero */}

      <section className={styles.hero}>
        <img src={app.image} alt={app.title} className={styles.heroImage} />

        <div className={styles.overlay}>
          <div className={styles.heroContent}>
            <div className={styles.titleRow}>
              {app.icon && (
                <div className={styles.titleIcon}>
                  <app.icon size={46} />
                </div>
              )}

              <h1>{app.title}</h1>
            </div>

            <p>{app.description}</p>

            <a
              href={app.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.playButton}
            >
              Google Play
            </a>
          </div>
        </div>
      </section>

      {/* Main */}

      <div className={styles.content}>
        {/* About */}

        <section className={styles.card}>
          <h2>Uygulama Hakkında</h2>

          <p>{app.longDescription}</p>
        </section>

        {/* Screenshots */}

        <section className={styles.card}>
          <h2>Ekran Resimleri</h2>

          <div className={styles.gallery}>
            {app.screenshots?.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Screenshot ${index + 1}`}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </section>

        {/* Features */}

        <section className={`${styles.card} ${styles.fullWidth}`}>
          <h2>Özellikler</h2>

          <ul>
            {app.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Fullscreen Image */}

      {selectedImage && (
        <div className={styles.modal} onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Screenshot" />
        </div>
      )}
    </div>
  );
}

export default AppDetail;
