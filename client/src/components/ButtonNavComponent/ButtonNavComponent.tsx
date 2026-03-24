import type { Screen } from "../TypesComponent/TypesComponent";

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
export const BottomNav = ({ active, onNav }: { active: Screen; onNav: (s: Screen) => void }) => {
  const items: { screen: Screen; icon: string; label: string }[] = [
    { screen: "home", icon: "🏡", label: "Home" },
    { screen: "chat", icon: "💬", label: "Chat" },
    { screen: "mood", icon: "📊", label: "Mood" },
  ];
  return (
    <div className="bottom-nav">
      {items.map((item) => (
        <button key={item.screen} className={`nav-item ${active === item.screen ? "active" : ""}`} onClick={() => onNav(item.screen)}>
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
          {active === item.screen && <div className="nav-dot" />}
        </button>
      ))}
    </div>
  );
};