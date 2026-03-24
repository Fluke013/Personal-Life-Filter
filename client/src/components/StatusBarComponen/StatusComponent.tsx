import type { Screen } from '../TypesComponent/TypesComponent'

// ─── STATUS BAR ───────────────────────────────────────────────────────────────
export const StatusBar = ({ dark = false }: { dark?: boolean }) => (
  <div
    className="status-bar"
    style={dark ? { color: 'rgba(232,240,235,0.7)' } : {}}
  >
    <span>9:41</span>
    <div
      style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11 }}
    >
      <span>●●●●</span>
      <span>WiFi</span>
      <span>🔋</span>
    </div>
  </div>
)

// ─── TYPING INDICATOR ─────────────────────────────────────────────────────────
export const TypingIndicator = () => (
  <div className="typing-bubble">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="typing-dot"
        style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
      />
    ))}
  </div>
)

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
export const BottomNav = ({
  active,
  onNav,
}: {
  active: Screen
  onNav: (s: Screen) => void
}) => {
  console.log('sts onNav', active)
  const items: { screen: Screen; icon: string; label: string }[] = [
    { screen: 'home', icon: '🏡', label: 'Home' },
    { screen: 'chat', icon: '💬', label: 'Chat' },
    { screen: 'mood', icon: '📊', label: 'Mood' },
  ]
  return (
    <div className="bottom-nav">
      {items.map((item) => (
        <button
          key={item.screen}
          className={`nav-item ${active === item.screen ? 'active' : ''}`}
          onClick={() => onNav(item.screen)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
          {active === item.screen && <div className="nav-dot" />}
        </button>
      ))}
    </div>
  )
}
