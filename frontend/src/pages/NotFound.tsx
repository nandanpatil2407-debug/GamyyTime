import { Link } from "react-router-dom";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { usePageMeta } from "@/lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found", "That page could not be found. Head back to the GamyyTime arcade and find a game to play.");
  return <section className="not-found-page wrap" data-testid="not-found-page"><span className="not-found-icon"><Gamepad2 size={24} /></span><span className="page-kicker" data-testid="not-found-kicker">404 <span>/</span> OUT OF BOUNDS</span><h1 data-testid="not-found-heading">Looks like this<br /><em>level is missing.</em></h1><p data-testid="not-found-description">No worries. The arcade is still open.</p><Link to="/" className="button button-primary" data-testid="not-found-home-link"><ArrowLeft size={16} /> Back to home</Link></section>;
}