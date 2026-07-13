import { useState } from "react";
import styles from "./Layout.module.scss";


import SideBar from "./SideBar";
import Home from "../pages/Home";

import { Outlet } from "react-router-dom";

function Layout() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className={styles.layout}>

            <SideBar
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />

            <div className={styles.content}>

                <Outlet context={{ menuOpen }} />

            </div>

        </div>
    );

}

export default Layout;
