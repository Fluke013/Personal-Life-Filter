import { useCallback, useEffect, useRef, useState } from 'react'
import {
  BottomNav,
  StatusBar,
  TypingIndicator,
} from '../../components/StatusBarComponen/StatusComponent'
import type { Message } from '../../components/TypesComponent/TypesComponent'
import { tokens } from '../../styles/tokens'
import type { Screen } from '../../components/TypesComponent/TypesComponent'

const aiReplies = [
  "That sounds really hard. Can you tell me more about what's been going on?",
  "I hear you. It's okay to feel that way — you don't have to explain yourself. I'm just here.",
  "Thank you for sharing that with me. You're not alone in this.",
  'It makes sense you feel that way. What do you think has been weighing on you the most?',
  "I'm really glad you're talking about this. Sometimes just putting it into words can help. Take your time.",
  'That takes a lot of courage to share. How long have you been feeling this way?',
]

const initialMessages: Message[] = [
  {
    id: 1,
    from: 'ai',
    text: "Hi, I'm Sera 🌿 I'm here whenever you need someone to talk to. How are you feeling right now?",
    time: '9:41 AM',
  },
]

const suggestions = [
  "I'm feeling anxious",
  'I just need to vent',
  'I feel lonely today',
  "I'm overwhelmed",
]

export const ChatScreen = ({ onNav }: { onNav: (s: Screen) => void }) => {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  const getTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: 'user', text, time: getTime() },
    ])
    setInput('')
    setShowSuggestions(false)
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const reply = aiReplies[Math.floor(Math.random() * aiReplies.length)]
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'ai', text: reply, time: getTime() },
      ])
    }, 1800)
  }, [])

  return (
    <div className="screen" style={{ background: tokens.cream }}>
      <StatusBar />
      <div className="chat-header">
        <button className="icon-btn" onClick={() => onNav('home')}>
          ‹
        </button>
        <div className="chat-avatar">🌿</div>
        <div className="chat-header-info">
          <div className="chat-name">Sera</div>
          <div className="chat-status">
            <div className="chat-status-dot" />
            Always here for you
          </div>
        </div>
        <button className="icon-btn">⋯</button>
      </div>

      <div className="messages-area scroll-area">
        <div className="date-label">Today</div>
        {messages.map((msg) => (
          <div key={msg.id} className={`msg-row ${msg.from}`}>
            <div className={`bubble ${msg.from}`}>{msg.text}</div>
            <div className="msg-time">{msg.time}</div>
          </div>
        ))}
        {typing && (
          <div className="msg-row ai">
            <TypingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {showSuggestions && (
        <div className="suggestions-row">
          {suggestions.map((s) => (
            <button
              key={s}
              className="suggestion-chip"
              onClick={() => sendMessage(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="input-area">
        <div className="input-wrap">
          <input
            className="text-input"
            placeholder="Share what's on your mind…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
          />
          <button className="mic-btn">🎙</button>
        </div>
        <button className="send-btn" onClick={() => sendMessage(input)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
          </svg>
        </button>
      </div>
      <BottomNav active="chat" onNav={onNav} />
    </div>
  )
}
