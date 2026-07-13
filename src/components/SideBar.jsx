import styles from "./SideBar.module.scss";
import { Menu, House } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import letterR from "../assets/letter-r.png";

function SideBar({ menuOpen, setMenuOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  const handleTopButton = () => {
    if (isHome) {
window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

      setMenuOpen(!menuOpen);
    } else {
      navigate("/");
    }
  };

  return (
    <aside className={styles.sidebar}>
      <button className={styles.menuButton} onClick={handleTopButton}>
        {isHome ? (
          <Menu size={34} strokeWidth={2.5} />
        ) : (
          <House size={34} strokeWidth={2.5} />
        )}
      </button>

      <div className={styles.logoContainer}>
        <span>STUDIOS</span>
      </div>

     <button className={styles.bottomButton}>
    <img 
        src={letterR}
        alt="Letter R"
    />
</button>
    </aside>
  );
}

export default SideBar;
