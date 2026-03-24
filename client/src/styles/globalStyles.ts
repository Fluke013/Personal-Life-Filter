import { tokens } from "./tokens";

export const GlobalStyles = ():void => {
  if (document.getElementById('sera-global-styles')) return;
  const style = document.createElement("style");
  style.innerHTML =`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: #2a3328;
      min-height: 100vh;
      font-family: 'Plus Jakarta Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes bounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
      30% { transform: translateY(-5px); opacity: 1; }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.04); }
    }
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    .phone {
      width: 390px;
      height: 844px;
      background: ${tokens.cream};
      border-radius: 52px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow:
        0 60px 120px rgba(0,0,0,0.5),
        0 0 0 1px rgba(255,255,255,0.08),
        inset 0 1px 0 rgba(255,255,255,0.15);
      position: relative;
    }

    .screen { 
      width: 100%;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
   }

    /* STATUS BAR */
    .status-bar {
      padding: 14px 28px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      font-weight: 600;
      color: ${tokens.inkMid};
      flex-shrink: 0;
      letter-spacing: 0.2px;
    }

    /* SCROLLBAR */
    .scroll-area { overflow-y: auto; scrollbar-width: none; }
    .scroll-area::-webkit-scrollbar { display: none; }

    /* ── ONBOARDING ── */
    .ob-screen, 
    .home-screen{
      background: linear-gradient(160deg, #1e2d22 0%, #2e4535 50%, #1a2b1f 100%);
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .ob-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
      pointer-events: none;
    }
    .ob-orb-1 {
      width: 280px; height: 280px;
      background: radial-gradient(circle, rgba(74,124,95,0.4), transparent);
      top: -60px; right: -60px;
    }
    .ob-orb-2 {
      width: 200px; height: 200px;
      background: radial-gradient(circle, rgba(143,181,154,0.2), transparent);
      bottom: 100px; left: -40px;
    }
    .ob-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 40px 28px 32px;
    }
    .ob-logo-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 16px;
    }
    .ob-leaf {
      width: 88px; height: 88px;
      background: linear-gradient(135deg, rgba(143,181,154,0.3), rgba(74,124,95,0.5));
      border-radius: 50% 30% 50% 30%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 38px;
      border: 1px solid rgba(143,181,154,0.3);
      animation: pulse 3s ease-in-out infinite;
      backdrop-filter: blur(10px);
    }
    .ob-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 52px;
      font-weight: 300;
      color: #e8f0eb;
      letter-spacing: -1px;
      text-align: center;
      animation: fadeUp 0.8s ease 0.2s both;
    }
    .ob-subtitle {
      font-size: 14px;
      font-weight: 300;
      color: rgba(232,240,235,0.6);
      text-align: center;
      line-height: 1.6;
      animation: fadeUp 0.8s ease 0.4s both;
      max-width: 260px;
    }
    .ob-steps {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-bottom: 36px;
      animation: fadeUp 0.8s ease 0.5s both;
    }
    .ob-step {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .ob-step-icon {
      width: 40px; height: 40px;
      border-radius: 14px;
      background: rgba(143,181,154,0.15);
      border: 1px solid rgba(143,181,154,0.25);
      display: flex; align-items: center; justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }
    .ob-step-text { font-size: 13.5px; color: rgba(232,240,235,0.8); font-weight: 300; line-height: 1.4; }
    .ob-step-text strong { color: #e8f0eb; font-weight: 500; display: block; font-size: 14px; }
    .ob-btn {
      width: 100%;
      padding: 17px;
      border-radius: 20px;
      background: linear-gradient(135deg, #4a7c5f, #2e5440);
      border: none;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 15px;
      font-weight: 600;
      color: #e8f0eb;
      cursor: pointer;
      letter-spacing: 0.3px;
      transition: transform 0.15s, box-shadow 0.2s;
      box-shadow: 0 8px 24px rgba(46,84,64,0.5);
      animation: fadeUp 0.8s ease 0.7s both;
    }
    .ob-btn:hover { transform: translateY(-1px); box-shadow: 0 12px 28px rgba(46,84,64,0.6); }
    .ob-btn:active { transform: scale(0.98); }
    .ob-note {
      text-align: center;
      font-size: 11.5px;
      color: rgba(232,240,235,0.4);
      margin-top: 12px;
      animation: fadeUp 0.8s ease 0.8s both;
    }

    /* ── HOME SCREEN ── */
    .home-header {
      padding: 16px 24px 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;
    }
    .home-greeting {
      font-family: 'Cormorant Garamond', serif;
      font-size: 28px;
      font-weight: 400;
      color: ${tokens.ink};
      letter-spacing: -0.5px;
      line-height: 1.2;
    }
    .home-greeting span { font-style: italic; color: ${tokens.sage}; }
    .home-date { font-size: 12px; color: ${tokens.inkLight}; font-weight: 400; margin-top: 2px; }
    .avatar-btn {
      width: 42px; height: 42px;
      border-radius: 50%;
      background: linear-gradient(135deg, ${tokens.sageLight}, ${tokens.sage});
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
      box-shadow: 0 4px 12px rgba(74,124,95,0.3);
    }
    .mood-check-card {
      margin: 0 20px 16px;
      padding: 20px;
      border-radius: 24px;
      background: linear-gradient(135deg, ${tokens.sageDark}, ${tokens.sage});
      position: relative;
      overflow: hidden;
      animation: slideUp 0.5s ease 0.1s both;
    }
    .mood-card-orb {
      position: absolute;
      width: 120px; height: 120px;
      border-radius: 50%;
      background: rgba(255,255,255,0.06);
      right: -20px; top: -20px;
    }
    .mood-card-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 22px;
      font-weight: 400;
      color: #e8f0eb;
      font-style: italic;
      margin-bottom: 4px;
    }
    .mood-card-sub { font-size: 12.5px; color: rgba(232,240,235,0.7); font-weight: 300; margin-bottom: 16px; }
    .mood-emojis { display: flex; gap: 10px; }
    .mood-emoji-btn {
      flex: 1;
      padding: 10px 4px 8px;
      border-radius: 14px;
      background: rgba(255,255,255,0.12);
      border: 1.5px solid transparent;
      cursor: pointer;
      display: flex; flex-direction: column; align-items: center; gap: 4px;
      transition: all 0.2s;
      font-size: 22px;
    }
    .mood-emoji-btn span { font-size: 10px; color: rgba(232,240,235,0.7); font-weight: 400; font-family: 'Plus Jakarta Sans'; }
    .mood-emoji-btn:hover, .mood-emoji-btn.active {
      background: rgba(255,255,255,0.22);
      border-color: rgba(255,255,255,0.3);
      transform: translateY(-2px);
    }

    .section-title {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: ${tokens.inkLight};
      padding: 0 24px;
      margin-bottom: 12px;
    }

    .quick-actions {
      display: flex;
      gap: 12px;
      padding: 0 20px;
      margin-bottom: 24px;
      animation: slideUp 0.5s ease 0.2s both;
    }
    .qa-card {
      flex: 1;
      padding: 16px 14px;
      border-radius: 20px;
      border: none;
      cursor: pointer;
      display: flex; flex-direction: column; gap: 8px;
      text-align: left;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .qa-card:hover { transform: translateY(-2px); }
    .qa-card:active { transform: scale(0.97); }
    .qa-card-1 { background: ${tokens.sagePale}; }
    .qa-card-2 { background: ${tokens.peach}; }
    .qa-card-3 { background: ${tokens.lavender}; }
    .qa-icon { font-size: 22px; }
    .qa-label { font-size: 13px; font-weight: 600; color: ${tokens.ink}; line-height: 1.3; font-family: 'Plus Jakarta Sans'; }
    .qa-sub { font-size: 11px; color: ${tokens.inkMid}; font-weight: 300; }

    .insights-area { padding: 0 20px; animation: slideUp 0.5s ease 0.3s both; }
    .insight-card {
      padding: 16px 18px;
      border-radius: 20px;
      background: ${tokens.paper};
      border: 1px solid rgba(0,0,0,0.06);
      display: flex; align-items: center; gap: 14px;
      margin-bottom: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .insight-icon {
      width: 44px; height: 44px;
      border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }
    .insight-text { flex: 1; }
    .insight-label { font-size: 13.5px; font-weight: 500; color: ${tokens.ink}; margin-bottom: 2px; }
    .insight-sub { font-size: 12px; color: ${tokens.inkLight}; font-weight: 300; }
    .insight-arrow { color: ${tokens.inkLight}; font-size: 18px; }

    /* BOTTOM NAV */
    .bottom-nav {
      display: flex;
      padding: 12px 20px 28px;
      background: ${tokens.paper};
      border-top: 1px solid rgba(0,0,0,0.06);
      flex-shrink: 0;
    }
    .nav-item {
      flex: 1;
      display: flex; flex-direction: column; align-items: center; gap: 4px;
      background: none; border: none; cursor: pointer;
      padding: 4px 0;
      transition: all 0.2s;
    }
    .nav-icon { font-size: 22px; }
    .nav-label { font-size: 10px; font-weight: 500; color: ${tokens.inkLight}; letter-spacing: 0.3px; font-family: 'Plus Jakarta Sans'; }
    .nav-item.active .nav-label { color: ${tokens.sage}; }
    .nav-dot {
      width: 4px; height: 4px;
      border-radius: 50%;
      background: ${tokens.sage};
      margin-top: 2px;
    }

    /* ── CHAT SCREEN ── */
    .chat-header {
      padding: 16px 20px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid rgba(0,0,0,0.06);
      flex-shrink: 0;
      background: ${tokens.cream};
    }
    .icon-btn {
      width: 36px; height: 36px;
      border-radius: 50%;
      background: ${tokens.creamDark};
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: ${tokens.inkMid}; font-size: 18px;
      transition: background 0.2s;
    }
    .icon-btn:hover { background: #e0ddd6; }
    .chat-avatar {
      width: 42px; height: 42px;
      border-radius: 50%;
      background: linear-gradient(135deg, ${tokens.sageLight}, ${tokens.sage});
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
    }
    .chat-header-info { flex: 1; }
    .chat-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 18px;
      font-weight: 400;
      color: ${tokens.ink};
    }
    .chat-status {
      font-size: 11.5px;
      color: ${tokens.sageLight};
      display: flex; align-items: center; gap: 4px;
      font-weight: 500;
    }
    .chat-status-dot { width: 6px; height: 6px; border-radius: 50%; background: ${tokens.sageLight}; }

    .messages-area { flex: 1; padding: 16px 18px; display: flex; flex-direction: column; gap: 10px; }
    .date-label {
      text-align: center;
      font-size: 11px;
      color: ${tokens.inkLight};
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin: 4px 0 8px;
    }
    .msg-row { display: flex; flex-direction: column; animation: fadeUp 0.3s ease; }
    .msg-row.user { align-items: flex-end; }
    .msg-row.ai { align-items: flex-start; }
    .bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 22px;
      font-size: 14px;
      line-height: 1.6;
      font-weight: 300;
    }
    .bubble.ai {
      background: ${tokens.paper};
      color: ${tokens.ink};
      border-bottom-left-radius: 6px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    }
    .bubble.user {
      background: ${tokens.sage};
      color: #fff;
      border-bottom-right-radius: 6px;
    }
    .msg-time { font-size: 10px; color: ${tokens.inkLight}; margin-top: 3px; padding: 0 4px; }
    .typing-bubble {
      background: ${tokens.paper};
      border-radius: 22px;
      border-bottom-left-radius: 6px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.06);
      padding: 14px 18px;
      display: flex; gap: 5px; align-items: center;
      animation: fadeUp 0.3s ease;
    }
    .typing-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: ${tokens.sageMid};
    }

    .suggestions-row {
      display: flex; flex-wrap: wrap; gap: 8px;
      padding: 6px 18px 10px;
      flex-shrink: 0;
    }
    .suggestion-chip {
      padding: 8px 14px;
      border-radius: 20px;
      border: 1.5px solid ${tokens.sageMid};
      background: transparent;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 12.5px;
      color: ${tokens.sage};
      cursor: pointer;
      transition: all 0.2s;
      font-weight: 400;
    }
    .suggestion-chip:hover { background: ${tokens.sagePale}; border-color: ${tokens.sageLight}; }

    .input-area {
      padding: 10px 16px 28px;
      display: flex;
      align-items: center;
      gap: 10px;
      border-top: 1px solid rgba(0,0,0,0.06);
      background: ${tokens.cream};
      flex-shrink: 0;
    }
    .input-wrap {
      flex: 1;
      background: ${tokens.paper};
      border-radius: 26px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.07);
      border: 1.5px solid transparent;
      transition: border-color 0.2s;
    }
    .input-wrap:focus-within { border-color: ${tokens.sageMid}; }
    .text-input {
      flex: 1; border: none; outline: none;
      background: transparent;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 14px; font-weight: 300;
      color: ${tokens.ink};
      padding: 13px 0;
    }
    .text-input::placeholder { color: #ccc; }
    .mic-btn {
      width: 30px; height: 30px;
      background: none; border: none; cursor: pointer;
      color: ${tokens.inkLight}; font-size: 16px;
      transition: color 0.2s; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
    }
    .mic-btn:hover { color: ${tokens.sageLight}; }
    .send-btn {
      width: 46px; height: 46px;
      border-radius: 50%;
      background: ${tokens.sage};
      border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      transition: all 0.2s;
      box-shadow: 0 4px 14px rgba(74,124,95,0.4);
    }
    .send-btn:hover { background: ${tokens.sageDark}; transform: scale(1.05); }
    .send-btn:active { transform: scale(0.96); }

    /* ── MOOD TRACKER ── */
    .mood-header {
      padding: 16px 24px 14px;
      border-bottom: 1px solid rgba(0,0,0,0.06);
      flex-shrink: 0;
    }
    .mood-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 26px;
      font-weight: 400;
      color: ${tokens.ink};
      letter-spacing: -0.3px;
    }
    .mood-subtitle { font-size: 12.5px; color: ${tokens.inkLight}; font-weight: 300; margin-top: 2px; }
    .mood-content { flex: 1; padding: 20px; }
    .log-mood-section {
      background: ${tokens.paper};
      border-radius: 24px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
      animation: slideUp 0.4s ease both;
    }
    .log-section-title {
      font-size: 14px;
      font-weight: 600;
      color: ${tokens.ink};
      margin-bottom: 4px;
    }
    .log-section-sub { font-size: 12px; color: ${tokens.inkLight}; font-weight: 300; margin-bottom: 16px; }
    .mood-scale {
      display: flex; gap: 10px; justify-content: space-between;
      margin-bottom: 16px;
    }
    .mood-scale-btn {
      flex: 1;
      padding: 12px 6px 10px;
      border-radius: 16px;
      border: 2px solid transparent;
      background: ${tokens.creamDark};
      cursor: pointer;
      display: flex; flex-direction: column; align-items: center; gap: 5px;
      transition: all 0.2s;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .mood-scale-btn .m-emoji { font-size: 24px; }
    .mood-scale-btn .m-label { font-size: 10px; color: ${tokens.inkMid}; font-weight: 400; }
    .mood-scale-btn.selected { border-color: ${tokens.sage}; background: ${tokens.sagePale}; transform: translateY(-3px); }
    .mood-note-input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1.5px solid rgba(0,0,0,0.08);
      background: ${tokens.creamDark};
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 13.5px;
      font-weight: 300;
      color: ${tokens.ink};
      resize: none;
      outline: none;
      transition: border-color 0.2s;
      margin-bottom: 14px;
    }
    .mood-note-input:focus { border-color: ${tokens.sageMid}; background: ${tokens.paper}; }
    .mood-note-input::placeholder { color: #ccc; }
    .log-btn {
      width: 100%;
      padding: 14px;
      border-radius: 16px;
      background: ${tokens.sage};
      border: none;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 14px;
      font-weight: 600;
      color: #fff;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 4px 12px rgba(74,124,95,0.35);
    }
    .log-btn:hover { background: ${tokens.sageDark}; }

    .history-section { animation: slideUp 0.4s ease 0.1s both; }
    .history-title { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: ${tokens.inkLight}; margin-bottom: 12px; }
    .history-item {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 16px;
      background: ${tokens.paper};
      border-radius: 18px;
      margin-bottom: 8px;
      box-shadow: 0 1px 6px rgba(0,0,0,0.04);
    }
    .history-emoji { font-size: 26px; }
    .history-info { flex: 1; }
    .history-date { font-size: 12px; font-weight: 500; color: ${tokens.ink}; }
    .history-note { font-size: 12px; color: ${tokens.inkLight}; font-weight: 300; margin-top: 1px; }
    .history-bar-wrap { width: 60px; }
    .history-bar-bg { height: 5px; border-radius: 3px; background: ${tokens.creamDark}; overflow: hidden; }
    .history-bar-fill { height: 100%; border-radius: 3px; background: ${tokens.sageLight}; }
  `;
  document.head.appendChild(style);
};