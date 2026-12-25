import { Link } from "react-router-dom";
import { MoveUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="footer-arcade-invite wrap">
        <div><span className="eyebrow">THE NEXT ROUND IS YOURS</span><h2>Find your new <span>favorite.</span></h2><p>Fourteen quick ways to make a break feel like play.</p></div>
        <Link to="/games" className="button button-primary" data-testid="footer-play-cta">Pick a game <MoveUpRight size={16} /></Link>
        <span className="footer-invite-orb" aria-hidden="true" />
      </div>
      <div className="footer-top wrap">
        <div className="footer-brand-block">
          <Link to="/" className="brand-lockup footer-brand" data-testid="footer-brand-link">
            <img className="footer-brand-logo" src="/assets/brand/gamyytime-logo-tagline.png" alt="GamyyTime — Unlimited Fun, One Click Away" />
          </Link>
          <p className="sr-only" data-testid="footer-tagline">Unlimited Fun, One Click Away.</p>
          <span className="footer-note" data-testid="footer-free-play-note">Free to play · No downloads · No account needed</span>
        </div>
        <div className="footer-links-group">
          <h2 data-testid="footer-play-heading">Play</h2>
          <Link to="/games" data-testid="footer-link-games">All games <MoveUpRight size={13} /></Link>
          <Link to="/categories" data-testid="footer-link-categories">Categories <MoveUpRight size={13} /></Link>
          <Link to="/leaderboard" data-testid="footer-link-leaderboard">Local leaderboard <MoveUpRight size={13} /></Link>
        </div>
        <div className="footer-links-group">
          <h2 data-testid="footer-about-heading">GamyyTime</h2>
          <Link to="/about" data-testid="footer-link-about">About us</Link>
          <Link to="/contact" data-testid="footer-link-contact">Contact</Link>
          <Link to="/privacy" data-testid="footer-link-privacy">Privacy</Link>
          <Link to="/terms" data-testid="footer-link-terms">Terms</Link>
        </div>
        <div className="footer-social-note" data-testid="footer-social-note">
          <span className="eyebrow">Stay in the loop</span>
          <p>Social links will show up here when official channels are available.</p>
        </div>
      </div>
      <div className="footer-art-wrap" aria-hidden="true">
        <img className="footer-art" src="/assets/categories/gamyytime-footer-art.webp" alt="" loading="lazy" decoding="async" width="1200" height="149" />
      </div>
      <div className="footer-bottom wrap">
        <span data-testid="footer-copyright">© {new Date().getFullYear()} GamyyTime</span>
        <span data-testid="footer-ad-disclosure">Ad spaces are reserved for future approved placements.</span>
        <Link to="/privacy" data-testid="footer-bottom-privacy">Privacy first</Link>
      </div>
    </footer>
  );
}