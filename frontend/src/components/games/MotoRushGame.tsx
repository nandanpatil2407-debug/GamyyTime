import { useEffect, useRef, useState } from "react";

export function MotoRushGame() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    const shell = shellRef.current;
    if (!shell) return;
    setFullscreenError("");
    try {
      if (document.fullscreenElement === shell) await document.exitFullscreen();
      else await shell.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  };

  return (
    <div ref={shellRef} className="moto-game-shell" data-testid="moto-game-shell">
      <iframe
        className="moto-game-frame"
        src="/games/moto-rush/index.html"
        title="Moto Rush game"
        allowFullScreen
        data-testid="moto-game-frame"
      />
      <div className="moto-game-toolbar">
        <button type="button" className="button button-secondary" onClick={toggleFullscreen} data-testid="moto-fullscreen-button">
          {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        </button>
        <span role="status" aria-live="polite">{fullscreenError}</span>
      </div>
    </div>
  );
}
