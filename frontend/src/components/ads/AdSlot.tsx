export function AdSlot({ location = "home" }: { location?: "home" | "game" | "footer" }) {
  return (
    <aside className={`ad-slot ad-slot-${location}`} aria-label="Reserved advertisement placement" data-testid={`ad-slot-${location}`}>
      <span className="ad-slot-label" data-testid={`ad-slot-label-${location}`}>Advertisement</span>
      <span className="ad-slot-message" data-testid={`ad-slot-message-${location}`}>Space reserved for future approved ads</span>
      <span className="ad-slot-status" data-testid={`ad-slot-status-${location}`}>No ads are active</span>
    </aside>
  );
}