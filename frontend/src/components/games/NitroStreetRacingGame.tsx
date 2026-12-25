import { useEffect, useRef, useState } from "react";

export function NitroStreetRacingGame() {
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
    <div ref={shellRef} className="nitro-game-shell" data-testid="nitro-game-shell">
      <iframe
        className="nitro-game-frame"
        src="/games/nitro-street-racing/index.html"
        title="Nitro Street Racing game"
        allowFullScreen
        data-testid="nitro-game-frame"
      />
      <div className="nitro-game-toolbar">
        <button type="button" className="button button-secondary" onClick={toggleFullscreen} data-testid="nitro-fullscreen-button">
          {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        </button>
        <span role="status" aria-live="polite">{fullscreenError}</span>
      </div>
    </div>
  );
}
