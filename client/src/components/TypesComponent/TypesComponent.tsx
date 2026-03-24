// ─── TYPES ────────────────────────────────────────────────────────────────────
export type Screen = 'home' | 'chat' | 'mood'
export type MessageFrom = 'ai' | 'user'
export type MoodLevel = 1 | 2 | 3 | 4 | 5

export interface Message {
  id: number
  from: MessageFrom
  text: string
  time: string
}

export interface MoodEntry {
  id: number
  level: MoodLevel
  label: string
  note: string
  date: string
}

export type ActionItem = {
  bg: string
  icon: string
  label: string
  sub: string
  screen: Screen
}
