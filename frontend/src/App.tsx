import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getFavorites, getTheme, saveTheme, toggleFavorite } from "@/lib/localStore";
import type { GameId } from "@/lib/games";
import Home from "@/pages/Home";
import Games from "@/pages/Gamws";
import Categories from "@/pages/Categories";
import GamePage from "@/pages/GamePage";
import Leaderboard from "@/pages/Leaderboard";
import InfoPage from "@/pages/InfoPage";
import NotFound from "@/pages/NotFound";

function StandaloneGameRedirect({ title, url }: { title: string; url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return <div className="page-content wrap">Opening {title}…</div>;
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(getTheme);
  const [favorites, setFavorites] = useState<GameId[]>(getFavorites);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveTheme(theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#17152d" : "#f7f7fb");
  }, [theme]);

  const handleFavoriteToggle = (id: GameId) => setFavorites(toggleFavorite(id));

  return (
    <div className="site-shell" data-testid="site-shell">
      <Navbar theme={theme} onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")} favoriteCount={favorites.length} />
      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home favorites={favorites} onToggleFavorite={handleFavoriteToggle} />} />
          <Route path="/games" element={<Games favorites={favorites} onToggleFavorite={handleFavoriteToggle} />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/game/sky-dash-runner" element={<StandaloneGameRedirect title="Sky Dash Runner" url="/games/sky-dash-runner/index.html" />} />
          <Route path="/game/bubble-blast-3d" element={<StandaloneGameRedirect title="Bubble Blast 3D" url="/games/bubble-blast-3d/index.html" />} />
          <Route path="/game/:slug" element={<GamePage favorites={favorites} onToggleFavorite={handleFavoriteToggle} />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/about" element={<InfoPage page="about" />} />
          <Route path="/contact" element={<InfoPage page="contact" />} />
          <Route path="/privacy" element={<InfoPage page="privacy" />} />
          <Route path="/terms" element={<InfoPage page="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
