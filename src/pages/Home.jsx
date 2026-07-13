import styles from "./Home.module.scss";
import { AnimatePresence, motion } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import { useRef } from "react";

import GreenMenuCard from "../components/GreenMenuCard";
import HeroCard from "../components/HeroCard";
import SmallCard from "../components/SmallCard";
import DeveloperCard from "../components/DeveloperCard";
import ProjectCard from "../components/ProjectCard";

import apps from "../data/apps";

function Home() {
  const { menuOpen } = useOutletContext();

  const heroSlider = useRef(null);
  const smallSlider = useRef(null);

  const slide = (ref, direction) => {
    if (!ref.current) return;

    ref.current.scrollBy({
      left: direction * 320,

      behavior: "smooth",
    });
  };

  const heroApps = apps.filter((app) => app.size === "hero");

  const smallApps = apps.filter((app) => app.size !== "hero");

  return (
    <div className={styles.container}>
      <motion.div
        layout
        className={styles.grid}
        transition={{
          layout: {
            duration: 0.45,
          },
        }}
      >
        <AnimatePresence mode="popLayout">
          {menuOpen && (
            <motion.div
              key="green-menu"
              layout
              className={styles.greenMenu}
              initial={{
                opacity: 0,
                x: -60,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: -60,
                scale: 0.95,
              }}
              transition={{
                duration: 0.35,
              }}
            >
              <GreenMenuCard />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 
            DESKTOP GRID
       */}

        <div className={styles.desktopApps}>
          {apps.map((app) => (
            <motion.div
              key={app.id}
              layout
              className={
                app.size === "hero" ? styles.heroItem : styles.smallItem
              }
              transition={{
                layout: {
                  duration: 0.45,
                },
              }}
            >
              {app.size === "hero" ? (
                <HeroCard app={app} />
              ) : (
                <SmallCard app={app} />
              )}
            </motion.div>
          ))}
        </div>

        {/* 
             MOBILE HERO SLIDER
      */}

        <div className={styles.mobileSlider}>
          <div className={styles.sliderWindow} ref={heroSlider}>
            <div className={styles.sliderTrack}>
              {heroApps.map((app) => (
                <div key={app.id} className={styles.heroSliderCard}>
                  <HeroCard app={app} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 
             MOBILE SMALL SLIDER
         */}

        <div className={styles.mobileSlider}>
          <div className={styles.sliderWindow} ref={smallSlider}>
            <div className={styles.sliderTrack}>
              {smallApps.map((app) => (
                <div key={app.id} className={styles.smallSliderCard}>
                  <SmallCard app={app} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Developer */}

        <motion.div
          layout
          className={styles.smallItem}
          transition={{
            layout: {
              duration: 0.45,
            },
          }}
        >
          <DeveloperCard />
        </motion.div>

        {/* Projects */}

        <motion.div
          layout
          className={`

            ${styles.projectItemCard}

            ${menuOpen ? styles.projectItemCardMenuOpen : ""}

          `}
          transition={{
            layout: {
              duration: 0.45,
            },
          }}
        >
          <ProjectCard />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Home;
