import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Menu, Moon, Sun, Trophy, X } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  onThemeToggle: () => void;
  favoriteCount: number;
}

const links = [
  { label: "Home", to: "/", testId: "nav-link-home" },
  { label: "All Games", to: "/games", testId: "nav-link-all-games" },
  { label: "Categories", to: "/categories", testId: "nav-link-categories" },
  { label: "About Us", to: "/about", testId: "nav-link-about" },
  { label: "Contact Us", to: "/contact", testId: "nav-link-contact" },
];

export function Navbar({ theme, onThemeToggle, favoriteCount }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" data-testid="site-header">
      <div className="header-inner">
        <Link to="/" className="brand-lockup" aria-label="GamyyTime home" data-testid="brand-home-link">
          <img className="brand-logo" src="/assets/brand/gamyytime-logo-tagline.png" alt="GamyyTime" data-testid="brand-name" />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation" data-testid="desktop-navigation">
          {links.map((link) => <Link key={link.to} to={link.to} data-testid={link.testId}>{link.label}</Link>)}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button favorites-nav-button"
            type="button"
            aria-label={`View favorites (${favoriteCount})`}
            title="Favorites"
            onClick={() => navigate("/games?view=favorites")}
            data-testid="nav-favorites-button"
          >
            <Heart size={18} />
            <span className="favorite-count" data-testid="nav-favorites-count">{favoriteCount}</span>
          </button>
          <Link className="icon-button leaderboard-nav-button" to="/leaderboard" aria-label="Leaderboard" title="Leaderboard" data-testid="nav-leaderboard-link">
            <Trophy size={18} />
          </Link>
          <button className="icon-button theme-button" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} data-testid="theme-toggle-button">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button mobile-menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} data-testid="mobile-menu-toggle">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <Link to="/games" className="button button-primary header-play" data-testid="nav-explore-cta">Play now <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation" data-testid="mobile-navigation">
          {links.map((link) => <Link key={link.to} to={link.to} onClick={closeMenu} data-testid={`${link.testId}-mobile`}>{link.label}</Link>)}
          <Link to="/leaderboard" onClick={closeMenu} data-testid="nav-link-leaderboard-mobile">Leaderboard</Link>
        </nav>
      )}
    </header>
  );
}