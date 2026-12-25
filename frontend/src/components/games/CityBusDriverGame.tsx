import { useEffect, useRef, useState } from "react";

export function CityBusDriverGame() {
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
    <div ref={shellRef} className="city-bus-game-shell" data-testid="city-bus-game-shell">
      <iframe
        className="city-bus-game-frame"
        src="/games/city-bus-driver/index.html"
        title="City Bus Driver game"
        allowFullScreen
        data-testid="city-bus-game-frame"
      />
      <div className="city-bus-game-toolbar">
        <button type="button" className="button button-secondary" onClick={toggleFullscreen} data-testid="city-bus-fullscreen-button">
          {isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        </button>
        <span role="status" aria-live="polite">{fullscreenError}</span>
      </div>
    </div>
  );
}
