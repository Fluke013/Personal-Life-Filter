import { StatusBar } from '../../components/StatusBarComponen/StatusComponent'

// ─── ONBOARDING SCREEN ────────────────────────────────────────────────────────
export const OnboardingScreen = ({ onStart = () => {} }) => (
  <div className="screen ob-screen fit-screen">
    <StatusBar dark={true} />
    <div className="ob-orb ob-orb-1" />
    <div className="ob-orb ob-orb-2" />
    <div className="ob-content">
      <div className="ob-logo-area">
        <div
          className="ob-leaf"
          style={{
            animation: 'pulse 3s ease-in-out infinite, fadeUp 0.8s ease both',
          }}
        >
          🌿
        </div>
        <div className="ob-title">Sera</div>
        <div className="ob-subtitle">
          Your calm companion for the moments you need to be heard
        </div>
      </div>
      <div className="ob-steps">
        {[
          {
            icon: '🤝',
            title: 'Always Here',
            desc: '24/7 support, no appointments needed',
          },
          {
            icon: '🔒',
            title: 'Private & Safe',
            desc: 'Your thoughts stay between you and Sera',
          },
          {
            icon: '🌱',
            title: 'Grow Together',
            desc: 'Track your mood and notice patterns over time',
          },
        ].map((step, i) => (
          <div
            key={i}
            className="ob-step"
            style={{ animation: `fadeUp 0.6s ease ${0.5 + i * 0.1}s both` }}
          >
            <div className="ob-step-icon">{step.icon}</div>
            <div className="ob-step-text">
              <strong>{step.title}</strong>
              {step.desc}
            </div>
          </div>
        ))}
      </div>
      <button className="ob-btn" onClick={onStart}>
        Begin your journey
      </button>
      <p className="ob-note">Free to start • No credit card required</p>
    </div>
  </div>
)
