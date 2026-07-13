import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import AppDetail from "./pages/AppDetail";
import ScrollToTop from "./components/ScrollTop";

function App() {
    return (
        <BrowserRouter>
        <ScrollToTop />
            <Routes>

                <Route element={<Layout />}>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/app/:id"
                        element={<AppDetail />}
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;