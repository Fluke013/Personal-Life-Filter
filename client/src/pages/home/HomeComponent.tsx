import { useState } from 'react'
import {
  BottomNav,
  StatusBar,
} from '../../components/StatusBarComponen/StatusComponent'
import { tokens } from '../../styles/tokens'
import type { ActionItem } from '../../components/TypesComponent/TypesComponent'
import type { Screen } from '../../components/TypesComponent/TypesComponent'

export const HomeComponent = ({ onNav }: { onNav: (s: Screen) => void }) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const moods = [
    { emoji: '😔', label: 'Sad' },
    { emoji: '😐', label: 'Okay' },
    { emoji: '🙂', label: 'Good' },
    { emoji: '😊', label: 'Great' },
    { emoji: '✨', label: 'Amazing' },
  ]
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
  const actions: ActionItem[] = [
    {
      bg: 'qa-card-1',
      icon: '💬',
      label: 'Talk to Sera',
      sub: 'Open a conversation',
      screen: 'chat',
    },
    {
      bg: 'qa-card-2',
      icon: '📔',
      label: 'Journal',
      sub: 'Write it out',
      screen: 'mood',
    },
    {
      bg: 'qa-card-3',
      icon: '🧘',
      label: 'Breathe',
      sub: 'Quick exercise',
      screen: 'mood',
    },
  ]
  return (
    <div className="screen" style={{ background: tokens.cream }}>
      <StatusBar />
      <div className="home-header">
        <div>
          <div className="home-greeting">
            Good morning, <span>friend</span>
          </div>
          <div className="home-date">{today}</div>
        </div>
        <button className="avatar-btn">🌿</button>
      </div>
      <div className="scroll-area" style={{ flex: 1 }}>
        {/* Mood Check */}
        <div className="mood-check-card">
          <div className="mood-card-orb" />
          <div className="mood-card-title">How are you feeling?</div>
          <div className="mood-card-sub">
            Take a moment to check in with yourself
          </div>
          <div className="mood-emojis">
            {moods.map((m, i) => (
              <button
                key={i}
                className={`mood-emoji-btn ${selectedMood === i ? 'active' : ''}`}
                onClick={() => setSelectedMood(i)}
              >
                {m.emoji}
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="section-title">What do you need today?</div>
        <div className="quick-actions">
          {actions.map((a, i) => (
            <button
              key={i}
              className={`qa-card ${a.bg}`}
              onClick={() => onNav(a.screen)}
            >
              <div className="qa-icon">{a.icon}</div>
              <div>
                <div className="qa-label">{a.label}</div>
                <div className="qa-sub">{a.sub}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Insights */}
        <div className="section-title" style={{ paddingTop: 4 }}>
          Your wellbeing
        </div>
        <div className="insights-area">
          {[
            {
              bg: tokens.sagePale,
              icon: '📈',
              title: 'Mood is improving',
              sub: 'Up 12% this week',
              color: tokens.sage,
            },
            {
              bg: tokens.peach,
              icon: '🔥',
              title: '3 day streak',
              sub: 'Keep checking in!',
              color: tokens.peachDark,
            },
            {
              bg: tokens.lavender,
              icon: '💡',
              title: 'Tip of the day',
              sub: 'Try 5 min of mindful breathing',
              color: '#7c6fa8',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="insight-card"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="insight-icon" style={{ background: item.bg }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
              </div>
              <div className="insight-text">
                <div className="insight-label">{item.title}</div>
                <div className="insight-sub">{item.sub}</div>
              </div>
              <span className="insight-arrow">›</span>
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </div>
      <BottomNav active="home" onNav={onNav} />
    </div>
  )
}
