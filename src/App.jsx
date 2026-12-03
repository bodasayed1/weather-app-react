/* eslint-disable no-unused-vars */
import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import NotFound from "./components/NotFound";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="min-h-screen bg-sky-page text-navy dark:bg-navy dark:text-white">
      <div className="max-w-[420px] mx-auto p-4">
        <Navbar onOpenFavorites={() => setSelectedCity(null)} />
        <Routes>
          <Route path="/" element={<Home selectedCity={selectedCity} />} />
          <Route
            path="/favorites"
            element={<Favorites onSelect={setSelectedCity} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
