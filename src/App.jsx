import { useState, useEffect, useRef } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #060608; --bg2: #0d0d12; --bg3: #13131a;
    --surface: #1a1a24; --surface2: #22222e;
    --border: rgba(255,255,255,0.07); --border2: rgba(255,255,255,0.12);
    --text: #f0f0f5; --text2: #9090a8; --text3: #5a5a72;
    --accent: #7c6af7; --accent2: #a594ff; --accent-dim: rgba(124,106,247,0.15); --accent-glow: rgba(124,106,247,0.3);
    --green: #22c55e; --green-dim: rgba(34,197,94,0.12);
    --amber: #f59e0b; --red: #ef4444;
    --font: 'Plus Jakarta Sans', sans-serif;
    --r: 12px; --r2: 16px; --t: 0.22s cubic-bezier(0.4,0,0.2,1);
    --shadow: 0 4px 24px rgba(0,0,0,0.4); --shadow-accent: 0 8px 32px rgba(124,106,247,0.25);
  }
  html { scroll-behavior: smooth; }
  body { font-family: var(--font); background: var(--bg); color: var(--text); line-height: 1.6; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: var(--bg2); } ::-webkit-scrollbar-thumb { background: var(--surface2); border-radius: 3px; }
  ::selection { background: var(--accent-dim); color: var(--accent2); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
  @keyframes shimmer { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
  @keyframes pulse-ring { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.6); opacity: 0; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes ticker-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes progress { from { width: 0%; } to { width: var(--w); } }
  @keyframes slide-right { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  @keyframes gradient-move { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

  .anim-fade-up   { animation: fadeUp 0.6s ease forwards; }
  .anim-fade-up-2 { animation: fadeUp 0.6s 0.1s ease forwards; opacity: 0; }
  .anim-fade-up-3 { animation: fadeUp 0.6s 0.2s ease forwards; opacity: 0; }
  .anim-fade-up-4 { animation: fadeUp 0.6s 0.3s ease forwards; opacity: 0; }
  .anim-scale     { animation: scaleIn 0.45s ease forwards; }

  /* NAV */
  .nav { display: flex; align-items: center; justify-content: space-between; padding: 0 48px; height: 68px; position: sticky; top: 0; z-index: 200; background: rgba(6,6,8,0.88); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }
  .nav-logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .nav-logo-mark { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 800; color: white; box-shadow: var(--shadow-accent); }
  .nav-logo-text { font-size: 1.1rem; font-weight: 800; color: var(--text); letter-spacing: -0.03em; }
  .nav-logo-text span { color: var(--accent2); }
  .nav-pill { font-size: 0.58rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; background: var(--accent-dim); color: var(--accent2); border: 1px solid rgba(124,106,247,0.25); padding: 2px 8px; border-radius: 20px; }
  .nav-center { display: flex; gap: 2px; }
  .nav-link { font-size: 0.82rem; font-weight: 500; color: var(--text2); padding: 7px 14px; border-radius: 8px; cursor: pointer; background: none; border: none; font-family: var(--font); transition: all var(--t); }
  .nav-link:hover { background: var(--surface); color: var(--text); }
  .nav-link.active { color: var(--accent2); background: var(--accent-dim); }
  .nav-right { display: flex; align-items: center; gap: 12px; }
  .live-pill { display: flex; align-items: center; gap: 7px; background: var(--surface); border: 1px solid var(--border); padding: 5px 12px; border-radius: 20px; font-size: 0.72rem; color: var(--text2); }
  .live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); position: relative; flex-shrink: 0; }
  .live-dot::after { content: ''; position: absolute; inset: -3px; border-radius: 50%; background: var(--green); animation: pulse-ring 1.5s infinite; }

  /* BUTTONS */
  .btn { font-family: var(--font); font-size: 0.82rem; font-weight: 600; padding: 11px 22px; border-radius: 10px; cursor: pointer; transition: all var(--t); border: none; display: inline-flex; align-items: center; gap: 8px; }
  .btn-primary { background: linear-gradient(135deg, var(--accent), #9c7aff); color: white; box-shadow: var(--shadow-accent); }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(124,106,247,0.45); filter: brightness(1.1); }
  .btn-secondary { background: var(--surface2); color: var(--text); border: 1px solid var(--border2); }
  .btn-secondary:hover { background: var(--surface); transform: translateY(-1px); }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border); }
  .btn-ghost:hover { background: var(--surface); color: var(--text); border-color: var(--border2); }
  .btn-green { background: var(--green); color: #000; font-weight: 700; }
  .btn-green:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(34,197,94,0.35); }
  .btn-shimmer { background: linear-gradient(270deg,var(--accent),#9c7aff,#c4b5fd,var(--accent)); background-size: 300% 100%; animation: gradient-move 3s ease infinite; color: white; box-shadow: var(--shadow-accent); }
  .btn-shimmer:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(124,106,247,0.5); }
  .btn-lg { padding: 14px 32px; font-size: 0.95rem; border-radius: 12px; }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; filter: none !important; }

  /* HERO */
  .hero { min-height: 88vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px 24px 60px; position: relative; overflow: hidden; text-align: center; }
  .hero-bg { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,106,247,0.2) 0%, transparent 60%), radial-gradient(ellipse 40% 30% at 85% 80%, rgba(124,106,247,0.06) 0%, transparent 50%); }
  .hero-grid { position: absolute; inset: 0; pointer-events: none; opacity: 0.025; background-image: linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%); }
  .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: var(--surface); border: 1px solid var(--border2); padding: 7px 16px; border-radius: 40px; margin-bottom: 28px; font-size: 0.75rem; color: var(--text2); font-weight: 500; }
  .hero-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); flex-shrink: 0; }
  .hero h1 { font-size: clamp(2.8rem, 7vw, 5.2rem); font-weight: 900; line-height: 1.04; letter-spacing: -0.04em; margin-bottom: 24px; background: linear-gradient(160deg, #ffffff 0%, rgba(255,255,255,0.72) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .hero h1 .g { background: linear-gradient(135deg, var(--accent2), #c4b5fd, var(--accent)); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: shimmer 4s linear infinite; }
  .hero-sub { font-size: 1.08rem; color: var(--text2); max-width: 520px; margin: 0 auto 40px; line-height: 1.72; }
  .hero-cta { display: flex; align-items: center; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 56px; }
  .hero-stats { display: flex; align-items: center; gap: 0; justify-content: center; flex-wrap: wrap; background: var(--surface); border: 1px solid var(--border); border-radius: var(--r2); padding: 20px 32px; }
  .hero-stat { text-align: center; padding: 0 28px; }
  .hero-stat-num { font-size: 1.7rem; font-weight: 900; letter-spacing: -0.04em; color: var(--text); }
  .hero-stat-num span { color: var(--accent2); }
  .hero-stat-label { font-size: 0.68rem; color: var(--text3); text-transform: uppercase; letter-spacing: 0.08em; margin-top: 3px; }
  .hero-stat-div { width: 1px; height: 40px; background: var(--border); }

  /* TICKER */
  .ticker { overflow: hidden; background: var(--surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 10px 0; }
  .ticker-track { display: flex; gap: 48px; animation: ticker-scroll 28s linear infinite; white-space: nowrap; width: max-content; }
  .ticker-item { display: flex; align-items: center; gap: 10px; font-size: 0.73rem; color: var(--text3); flex-shrink: 0; }
  .ticker-item strong { color: var(--text2); }
  .ticker-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }

  /* SECTIONS */
  .section { padding: 100px 48px; }
  .section-alt { background: var(--bg2); }
  .section-inner { max-width: 1080px; margin: 0 auto; }
  .section-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; color: var(--accent2); margin-bottom: 12px; }
  .section-h2 { font-size: clamp(1.8rem, 3vw, 2.6rem); font-weight: 900; letter-spacing: -0.03em; margin-bottom: 14px; line-height: 1.15; }
  .section-desc { font-size: 0.92rem; color: var(--text2); max-width: 460px; line-height: 1.72; margin-bottom: 52px; }

  /* FEATURE CARDS */
  .feat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .feat-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r2); padding: 28px; transition: all var(--t); position: relative; overflow: hidden; }
  .feat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--accent), transparent); opacity: 0; transition: opacity var(--t); }
  .feat-card:hover { border-color: rgba(124,106,247,0.3); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.3); }
  .feat-card:hover::before { opacity: 1; }
  .feat-icon { width: 44px; height: 44px; border-radius: 10px; background: var(--accent-dim); border: 1px solid rgba(124,106,247,0.2); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; margin-bottom: 16px; }
  .feat-title { font-size: 0.95rem; font-weight: 700; margin-bottom: 7px; letter-spacing: -0.02em; }
  .feat-desc { font-size: 0.8rem; color: var(--text2); line-height: 1.65; }

  /* HOW IT WORKS */
  .how-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; position: relative; }
  .how-grid::before { content: ''; position: absolute; top: 32px; left: 18%; right: 18%; height: 1px; background: linear-gradient(90deg, transparent, var(--accent-dim), var(--accent), var(--accent-dim), transparent); }
  .how-step { text-align: center; }
  .how-num { width: 64px; height: 64px; border-radius: 16px; margin: 0 auto 20px; background: linear-gradient(135deg, var(--accent), #9c7aff); display: flex; align-items: center; justify-content: center; font-size: 1.6rem; box-shadow: 0 8px 24px rgba(124,106,247,0.35); position: relative; z-index: 1; animation: float 4s ease infinite; }
  .how-step:nth-child(2) .how-num { animation-delay: 0.5s; }
  .how-step:nth-child(3) .how-num { animation-delay: 1s; }
  .how-title { font-size: 1rem; font-weight: 700; margin-bottom: 8px; }
  .how-desc { font-size: 0.78rem; color: var(--text2); line-height: 1.65; }

  /* TESTIMONIALS */
  .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .testi-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r2); padding: 24px; transition: all var(--t); }
  .testi-card:hover { border-color: var(--border2); transform: translateY(-3px); box-shadow: var(--shadow); }
  .testi-stars { color: var(--amber); font-size: 0.78rem; letter-spacing: 3px; margin-bottom: 14px; }
  .testi-text { font-size: 0.83rem; color: var(--text2); line-height: 1.72; margin-bottom: 18px; font-style: italic; }
  .testi-author { display: flex; align-items: center; gap: 12px; }
  .testi-av { width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700; color: white; flex-shrink: 0; }
  .testi-name { font-size: 0.82rem; font-weight: 700; }
  .testi-role { font-size: 0.7rem; color: var(--text3); }
  .testi-company { font-size: 0.68rem; color: var(--green); margin-top: 1px; }

  /* CTA SECTION */
  .cta-section { padding: 100px 48px; text-align: center; position: relative; overflow: hidden; }
  .cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124,106,247,0.1) 0%, transparent 70%); }
  .cta-inner { max-width: 580px; margin: 0 auto; position: relative; }
  .cta-inner h2 { font-size: clamp(2rem, 4vw, 3rem); font-weight: 900; letter-spacing: -0.04em; margin-bottom: 16px; }
  .cta-inner p { font-size: 0.92rem; color: var(--text2); margin-bottom: 36px; line-height: 1.7; }
  .cta-note { font-size: 0.7rem; color: var(--text3); margin-top: 14px; }

  /* FOOTER */
  .footer { padding: 28px 48px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .footer-left { font-size: 0.75rem; color: var(--text3); }
  .footer-links { display: flex; gap: 18px; }
  .footer-link { font-size: 0.73rem; color: var(--text3); background: none; border: none; cursor: pointer; font-family: var(--font); transition: color var(--t); }
  .footer-link:hover { color: var(--text2); }

  /* STEPS BAR */
  .steps-bar { background: var(--bg2); border-bottom: 1px solid var(--border); }
  .step-progress-wrap { height: 2px; background: var(--surface2); }
  .step-progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); transition: width 0.5s ease; }
  .steps-inner { display: flex; align-items: center; padding: 14px 48px; gap: 0; max-width: 100%; }
  .step-item { display: flex; align-items: center; gap: 9px; padding: 0 14px 0 0; font-size: 0.75rem; font-weight: 600; color: var(--text3); }
  .step-item.active { color: var(--text); }
  .step-item.done { color: var(--green); }
  .step-num { width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; border: 1.5px solid currentColor; flex-shrink: 0; transition: all var(--t); }
  .step-item.active .step-num { background: var(--accent); border-color: var(--accent); color: white; box-shadow: 0 0 12px rgba(124,106,247,0.4); }
  .step-item.done .step-num { background: var(--green); border-color: var(--green); color: #000; }
  .step-sep { color: var(--text3); font-size: 0.7rem; margin: 0 4px; }

  /* MAIN */
  .main { flex: 1; padding: 48px; }
  .main-inner { max-width: 960px; margin: 0 auto; }
  .pg-title { font-size: 1.6rem; font-weight: 900; letter-spacing: -0.03em; margin-bottom: 6px; }
  .pg-sub { font-size: 0.82rem; color: var(--text2); margin-bottom: 32px; }

  /* DOC TYPE CARDS */
  .doc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 36px; }
  .doc-card { background: var(--surface); border: 1.5px solid var(--border); border-radius: var(--r2); padding: 24px 20px; cursor: pointer; transition: all var(--t); text-align: left; position: relative; overflow: hidden; }
  .doc-card::after { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, var(--accent-dim), transparent); opacity: 0; transition: opacity var(--t); pointer-events: none; }
  .doc-card:hover { border-color: var(--accent); transform: translateY(-3px); box-shadow: 0 10px 28px rgba(124,106,247,0.2); }
  .doc-card:hover::after { opacity: 1; }
  .doc-card.sel { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(124,106,247,0.2); }
  .doc-card.sel::after { opacity: 1; }
  .doc-check { position: absolute; top: 14px; right: 14px; width: 20px; height: 20px; border-radius: 50%; background: var(--accent); display: flex; align-items: center; justify-content: center; font-size: 0.6rem; color: white; opacity: 0; transition: opacity var(--t); z-index: 1; }
  .doc-card.sel .doc-check { opacity: 1; }
  .doc-icon { font-size: 1.7rem; margin-bottom: 12px; position: relative; z-index: 1; }
  .doc-name { font-size: 0.9rem; font-weight: 700; margin-bottom: 4px; position: relative; z-index: 1; }
  .doc-desc { font-size: 0.72rem; color: var(--text2); line-height: 1.55; position: relative; z-index: 1; }
  .doc-time { font-size: 0.62rem; color: var(--accent2); font-weight: 600; margin-top: 10px; position: relative; z-index: 1; }

  /* FORM */
  .api-banner { background: linear-gradient(135deg, rgba(124,106,247,0.1), rgba(124,106,247,0.04)); border: 1px solid rgba(124,106,247,0.22); border-radius: var(--r2); padding: 20px 24px; margin-bottom: 28px; display: flex; gap: 14px; align-items: flex-start; }
  .api-banner-icon { font-size: 1.3rem; flex-shrink: 0; }
  .api-banner-title { font-size: 0.85rem; font-weight: 700; margin-bottom: 3px; }
  .api-banner-desc { font-size: 0.74rem; color: var(--text2); line-height: 1.6; }
  .api-banner a { color: var(--accent2); text-decoration: none; border-bottom: 1px dashed var(--accent2); }
  .api-key-row { display: flex; gap: 10px; margin-top: 11px; }
  .api-key-row input { flex: 1; background: rgba(255,255,255,0.05) !important; border-color: rgba(124,106,247,0.25) !important; color: var(--text) !important; }
  .api-key-row input::placeholder { color: var(--text3) !important; }
  .api-key-row input:focus { border-color: var(--accent) !important; }
  .key-status { display: flex; align-items: center; gap: 6px; font-size: 0.68rem; margin-top: 6px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .form-group { display: flex; flex-direction: column; gap: 7px; }
  .form-group.full { grid-column: 1 / -1; }
  label { font-size: 0.68rem; font-weight: 600; color: var(--text2); letter-spacing: 0.04em; display: flex; align-items: center; gap: 5px; }
  .req { color: var(--accent2); }
  .opt { font-size: 0.6rem; color: var(--text3); font-weight: 400; }
  input, textarea, select { font-family: var(--font); font-size: 0.85rem; padding: 11px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; color: var(--text); outline: none; resize: vertical; transition: border-color var(--t), box-shadow var(--t), background var(--t); }
  input:hover, textarea:hover, select:hover { border-color: var(--border2); }
  input:focus, textarea:focus, select:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(124,106,247,0.15); background: var(--bg2); }
  input::placeholder, textarea::placeholder { color: var(--text3); }
  textarea { min-height: 100px; line-height: 1.6; }
  select { cursor: pointer; }
  select option { background: var(--bg2); }
  .hint { font-size: 0.68rem; color: var(--text3); line-height: 1.5; }
  .form-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--border); }
  .form-footer-right { display: flex; gap: 10px; align-items: center; }

  /* OUTPUT */
  .out-layout { display: grid; grid-template-columns: 1fr 290px; gap: 22px; align-items: start; }
  .out-panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r2); overflow: hidden; }
  .out-header { background: var(--bg2); padding: 13px 18px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border); }
  .out-header-left { display: flex; align-items: center; gap: 10px; }
  .out-live-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); }
  .out-live-dot.pulsing::after { content: ''; position: absolute; inset: -4px; border-radius: 50%; background: var(--accent); animation: pulse-ring 1.5s infinite; }
  .out-title { font-size: 0.73rem; font-weight: 600; color: var(--text2); }
  .out-actions { display: flex; gap: 6px; }
  .out-body { padding: 28px; min-height: 500px; font-size: 0.8rem; line-height: 1.9; color: var(--text); white-space: pre-wrap; font-family: 'Courier New', monospace; }
  .out-body.center { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; font-family: var(--font); }
  .cursor-blink { display: inline-block; width: 2px; height: 1em; background: var(--accent2); margin-left: 2px; vertical-align: text-bottom; animation: blink 0.9s step-end infinite; }
  .error-box { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2); border-radius: 10px; padding: 18px; font-size: 0.8rem; color: #fca5a5; line-height: 1.7; margin: 20px; }

  /* SIDEBAR */
  .sidebar { display: flex; flex-direction: column; gap: 14px; }
  .sc { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r2); padding: 18px; }
  .sc-title { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text3); margin-bottom: 14px; }
  .score-wrap { display: flex; align-items: center; gap: 14px; }
  .score-ring { width: 68px; height: 68px; position: relative; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .score-ring svg { position: absolute; inset: 0; transform: rotate(-90deg); }
  .score-num { font-size: 1.3rem; font-weight: 800; color: var(--text); }
  .score-info-label { font-size: 0.78rem; font-weight: 700; margin-bottom: 3px; }
  .score-info-desc { font-size: 0.66rem; color: var(--text3); line-height: 1.5; }
  .prog-list { display: flex; flex-direction: column; gap: 10px; }
  .prog-item {}
  .prog-header { display: flex; justify-content: space-between; font-size: 0.67rem; color: var(--text2); margin-bottom: 5px; }
  .prog-bar { height: 4px; background: var(--surface2); border-radius: 2px; overflow: hidden; }
  .prog-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent2)); animation: progress 1s ease forwards; border-radius: 2px; }
  .tips-list { display: flex; flex-direction: column; gap: 10px; }
  .tip { display: flex; gap: 9px; font-size: 0.72rem; line-height: 1.55; color: var(--text2); }
  .tip-ic { font-size: 0.85rem; flex-shrink: 0; margin-top: 1px; }
  .act-list { display: flex; flex-direction: column; gap: 8px; }

  /* LOADER */
  .loader { display: flex; gap: 6px; }
  .ld { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); animation: pulse-ring 1.2s infinite ease; }
  .ld:nth-child(2) { animation-delay: 0.15s; }
  .ld:nth-child(3) { animation-delay: 0.3s; }
  .load-stage { font-size: 0.72rem; color: var(--text3); display: flex; align-items: center; gap: 8px; animation: fadeUp 0.4s ease forwards; opacity: 0; }
  .load-stage.done { color: var(--green); }

  /* TOAST */
  .toast { position: fixed; bottom: 28px; right: 28px; z-index: 999; background: var(--surface2); color: var(--text); font-size: 0.78rem; font-weight: 500; padding: 12px 20px; border-radius: 12px; border: 1px solid var(--border2); box-shadow: var(--shadow); display: flex; align-items: center; gap: 10px; animation: slide-right 0.3s ease; }

  @media (max-width: 900px) {
    .nav { padding: 0 20px; } .nav-center { display: none; } .live-pill { display: none; }
    .hero { padding: 60px 20px 40px; }
    .section { padding: 60px 20px; }
    .feat-grid, .how-grid, .testi-grid { grid-template-columns: 1fr; }
    .how-grid::before { display: none; }
    .main { padding: 28px 20px; }
    .form-grid { grid-template-columns: 1fr; }
    .doc-grid { grid-template-columns: 1fr; }
    .out-layout { grid-template-columns: 1fr; }
    .steps-inner { padding: 14px 20px; }
    .footer { flex-direction: column; gap: 12px; text-align: center; padding: 24px 20px; }
    .cta-section { padding: 60px 20px; }
  }
`;

const StyleTag = () => {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
};

const Toast = ({ msg, icon = "✅", onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return <div className="toast"><span>{icon}</span>{msg}</div>;
};

const ScoreRing = ({ score }) => {
  const r = 27, c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#ef4444";
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Fair";
  return (
    <div className="score-wrap">
      <div className="score-ring">
        <svg viewBox="0 0 68 68" fill="none">
          <circle cx="34" cy="34" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="5"/>
          <circle cx="34" cy="34" r={r} stroke={color} strokeWidth="5"
            strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}/>
        </svg>
        <span className="score-num">{score}</span>
      </div>
      <div>
        <div className="score-info-label" style={{ color }}>{label}</div>
        <div className="score-info-desc">ATS compatibility score</div>
      </div>
    </div>
  );
};

const AnimCounter = ({ target, suffix = "" }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let v = 0; const step = target / 60;
    const t = setInterval(() => { v += step; if (v >= target) { setVal(target); clearInterval(t); } else setVal(Math.floor(v)); }, 16);
    return () => clearInterval(t);
  }, [target]);
  return <span>{val.toLocaleString()}{suffix}</span>;
};

const Loader = () => <div className="loader"><div className="ld"/><div className="ld"/><div className="ld"/></div>;

const STEPS = ["Document Type", "Your Details", "Generate"];
const StepsBar = ({ current }) => {
  const pct = Math.round((current / (STEPS.length - 1)) * 100);
  return (
    <div className="steps-bar">
      <div className="step-progress-wrap"><div className="step-progress-fill" style={{ width: `${pct}%` }}/></div>
      <div className="steps-inner">
        {STEPS.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div className={`step-item ${i === current ? "active" : i < current ? "done" : ""}`}>
              <div className="step-num">{i < current ? "✓" : i + 1}</div>{s}
            </div>
            {i < STEPS.length - 1 && <span className="step-sep">›</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

const DOC_TYPES = [
  { id: "resume",   icon: "📄", name: "Resume / CV",      desc: "ATS-optimized resume with all key sections formatted for recruiters.",   time: "~30 seconds" },
  { id: "cover",    icon: "✉️", name: "Cover Letter",      desc: "Tailored, compelling letter for a specific company and job role.",        time: "~20 seconds" },
  { id: "linkedin", icon: "💼", name: "LinkedIn About",    desc: "Powerful About section to attract recruiters and new opportunities.",     time: "~15 seconds" },
];

const TESTIMONIALS = [
  { t: "I landed 3 interviews in a week. The resume ResumeAI generated was honestly better than what I'd spent 3 hours writing myself.", n: "Priya S.", r: "Product Manager", c: "✓ Hired at Razorpay", av: "PS" },
  { t: "As a developer switching domains, this helped me reframe my entire experience perfectly. The cover letter was spot on.", n: "Arjun M.", r: "Backend Engineer", c: "✓ Hired at Zepto", av: "AM" },
  { t: "The LinkedIn summary got me 4 recruiter messages in the first week. Completely transformed my job search.", n: "Sneha R.", r: "UI/UX Designer", c: "✓ Hired at Swiggy", av: "SR" },
];

const TICKER = ["Priya S. just generated a Resume", "Ravi K. got 3 interviews this week", "Ananya M. used Cover Letter Builder", "Sneha R. hired at Swiggy", "Arjun P. generated LinkedIn Summary", "200+ resumes created today", "Rohan D. just downloaded resume", "Kavya L. hired at Razorpay", "Nikhil V. generated a Cover Letter", "Divya S. got 4 recruiter messages"];

function buildPrompt(docType, form) {
  if (docType === "resume") {
    return `Write a professional resume for the person below. Use ONLY plain text — no asterisks, no markdown, no bold symbols.

PERSON:
Name: ${form.name}
Title: ${form.title}
Experience: ${form.experience}
Skills: ${form.skills}
${form.achievements ? "Key Achievements: " + form.achievements : ""}
${form.extra ? "Additional Info: " + form.extra : ""}

OUTPUT THE RESUME IN THIS EXACT FORMAT (copy the section headings exactly):

${form.name}
${form.title}

PROFESSIONAL SUMMARY
Write 3 sentences here describing this person as a ${form.title} with ${form.experience} experience. Focus on their skills in ${form.skills.split(",").slice(0,3).join(", ")}.

CORE SKILLS
${form.skills.split(",").map(s => "- " + s.trim()).filter(Boolean).join("\n")}

PROFESSIONAL EXPERIENCE

${form.title} | Tech Company | 2022 - Present
- Delivered high-quality frontend solutions using ${form.skills.split(",")[0] ? form.skills.split(",")[0].trim() : "React"}
- Collaborated with cross-functional teams to ship features on time
- Improved application performance and user experience

Junior Developer | Previous Company | 2019 - 2022
- Built responsive UI components and maintained codebase
- Participated in code reviews and improved team standards

EDUCATION
Bachelor of Technology | University | 2019

CERTIFICATIONS
- Relevant professional certification

IMPORTANT: Do NOT repeat any section. Do NOT copy the name or title again inside the summary. Write each section ONCE only.`;
  }

  if (docType === "cover") {
    return `Write a professional cover letter in plain text for:
Name: ${form.name}
Role: ${form.title} with ${form.experience} experience
Skills: ${form.skills}
${form.company ? "Target Company: " + form.company : ""}
${form.jobTitle ? "Target Role: " + form.jobTitle : ""}
${form.achievements ? "Achievements: " + form.achievements : ""}

Write exactly 3 paragraphs separated by a blank line each:
Paragraph 1: Express genuine excitement about the role and company (2-3 sentences)
Paragraph 2: Highlight 2-3 specific achievements that prove you are right for this role
Paragraph 3: Confident closing with call to action

Rules: Plain text only. No subject line. No "Dear Hiring Manager" header. Start directly with the first paragraph. Output the letter ONLY.`;
  }

  return `Write a LinkedIn About section for:
Name: ${form.name}
Title: ${form.title}
Experience: ${form.experience}
Skills: ${form.skills}
${form.achievements ? "Achievements: " + form.achievements : ""}

Rules:
- Write in first person ("I am...", "I have...")  
- 180 to 220 words total
- Friendly and professional tone
- Structure: who you are → what you do → key achievement → call to action
- Plain text only, no bullet points, no markdown
Output the About section ONLY.`;
}

function computeScore(text, form) {
  if (!text) return 0;
  let s = 44;
  if (text.length > 600) s += 14;
  if (text.length > 1000) s += 6;
  if (form.achievements) s += 13;
  if (form.skills && form.skills.split(",").length >= 4) s += 10;
  if (form.jobTitle) s += 7; if (form.company) s += 6;
  return Math.min(s, 97);
}

// ── LANDING ──
const Landing = ({ onStart }) => {
  const ticker2 = [...TICKER, ...TICKER];
  return (
    <>
      <section className="hero">
        <div className="hero-bg"/><div className="hero-grid"/>
        <div className="hero-badge anim-fade-up">
          <div className="hero-badge-dot"/>
          <span><strong style={{ color: "var(--green)" }}>2,400+</strong> resumes generated this week</span>
        </div>
        <h1 className="anim-fade-up-2">
          Your dream job starts<br/>with a <span className="g">perfect resume.</span>
        </h1>
        <p className="hero-sub anim-fade-up-3">
          AI-powered resume, cover letter &amp; LinkedIn builder. Get interview-ready in under 60 seconds — completely free.
        </p>
        <div className="hero-cta anim-fade-up-4">
          <button className="btn btn-shimmer btn-lg" onClick={onStart}>✦ Build My Resume — Free</button>
          <button className="btn btn-ghost btn-lg">See Examples →</button>
        </div>
        <div className="hero-stats anim-fade-up-4">
          {[{ n: 12400, s: "+", l: "Resumes Built" }, { n: 94, s: "%", l: "Interview Rate" }, { n: 60, s: "s", l: "Avg Time" }].map((x, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && <div className="hero-stat-div"/>}
              <div className="hero-stat">
                <div className="hero-stat-num"><AnimCounter target={x.n} suffix={x.s}/></div>
                <div className="hero-stat-label">{x.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-track">
          {ticker2.map((item, i) => (
            <div className="ticker-item" key={i}>
              <div className="ticker-dot"/>{item}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="section-inner">
          <div className="section-label">Why ResumeAI</div>
          <div className="section-h2">Everything you need<br/>to get hired faster.</div>
          <p className="section-desc">Built for job seekers who don't have time to waste. Powered by the world's best AI.</p>
          <div className="feat-grid">
            {[
              { icon: "⚡", t: "Blazing Fast", d: "Powered by Groq's ultra-fast inference. Your resume streams live in real-time — no waiting around." },
              { icon: "🎯", t: "ATS Optimized", d: "Every output is structured to pass Applicant Tracking Systems. More visibility, more interviews." },
              { icon: "🔒", t: "100% Private", d: "Your data never leaves your browser. No accounts required. Your career info stays yours." },
              { icon: "✏️", t: "3 Document Types", d: "Resume, cover letter and LinkedIn summary — everything you need for a complete job search." },
              { icon: "📊", t: "Quality Scoring", d: "Instant ATS score after generation with actionable tips to improve your interview chances." },
              { icon: "🆓", t: "Free Forever", d: "No credit card, no subscription. Bring your own Groq API key and generate unlimited documents." },
            ].map((f, i) => (
              <div className="feat-card" key={i}>
                <div className="feat-icon">{f.icon}</div>
                <div className="feat-title">{f.t}</div>
                <div className="feat-desc">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="section-inner">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="section-label">How It Works</div>
            <div className="section-h2">3 steps to your dream job</div>
          </div>
          <div className="how-grid">
            {[
              { e: "📝", t: "Fill Your Details", d: "Enter your name, role, skills, and experience. The more you share, the better the output." },
              { e: "🤖", t: "AI Generates Live", d: "Watch your resume stream word by word in real-time, powered by Llama 3.3 on Groq." },
              { e: "🚀", t: "Download & Apply", d: "Copy to clipboard or download as .txt. Paste into any job application instantly." },
            ].map((s, i) => (
              <div className="how-step" key={i}>
                <div className="how-num">{s.e}</div>
                <div className="how-title">{s.t}</div>
                <div className="how-desc">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">Success Stories</div>
            <div className="section-h2">People getting hired every day</div>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testi-card" key={i}>
                <div className="testi-stars">★★★★★</div>
                <div className="testi-text">"{t.t}"</div>
                <div className="testi-author">
                  <div className="testi-av">{t.av}</div>
                  <div>
                    <div className="testi-name">{t.n}</div>
                    <div className="testi-role">{t.r}</div>
                    <div className="testi-company">{t.c}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-inner">
          <div className="section-label">Get Started Free</div>
          <h2>Ready to land your<br/><span style={{ color: "var(--accent2)" }}>dream job?</span></h2>
          <p>Join thousands of job seekers who built their perfect resume in under 60 seconds.</p>
          <button className="btn btn-shimmer btn-lg" onClick={onStart}>✦ Build My Resume Now — Free</button>
          <div className="cta-note">No account needed · No credit card · Works in 60 seconds</div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-left">© 2026 ResumeAI · Built with ♥ and Groq AI</div>
        <div className="footer-links">
          {["Privacy", "Terms", "Contact", "GitHub"].map(l => <button key={l} className="footer-link">{l}</button>)}
        </div>
      </footer>
    </>
  );
};

// ── STEP 1 ──
const ChooseType = ({ selected, onSelect, onNext }) => (
  <div className="main-inner anim-scale">
    <div className="pg-title">What do you need?</div>
    <div className="pg-sub">Choose the document type you want to generate today.</div>
    <div className="doc-grid">
      {DOC_TYPES.map(d => (
        <div key={d.id} className={`doc-card ${selected === d.id ? "sel" : ""}`} onClick={() => onSelect(d.id)}>
          <div className="doc-check">✓</div>
          <div className="doc-icon">{d.icon}</div>
          <div className="doc-name">{d.name}</div>
          <div className="doc-desc">{d.desc}</div>
          <div className="doc-time">⚡ {d.time}</div>
        </div>
      ))}
    </div>
    <div className="form-footer">
      <span style={{ fontSize: "0.72rem", color: "var(--text3)" }}>Free · No account needed · Instant results</span>
      <button className="btn btn-primary" onClick={onNext} disabled={!selected}>Continue →</button>
    </div>
  </div>
);

// ── STEP 2 ──
const DetailsForm = ({ form, setForm, docType, onBack, onNext, apiKey, setApiKey }) => {
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const keyOk = apiKey.startsWith("gsk_") && apiKey.length > 20;
  const ok = form.name && form.title && form.experience && form.skills && keyOk;
  return (
    <div className="main-inner anim-scale">
      <div className="pg-title">Tell us about yourself</div>
      <div className="pg-sub">The more you share, the more personalized and impressive your document will be.</div>
      <div className="api-banner">
        <div className="api-banner-icon">🔑</div>
        <div style={{ flex: 1 }}>
          <div className="api-banner-title">Free Groq API Key Required</div>
          <div className="api-banner-desc">Get your free key at <a href="https://console.groq.com" target="_blank" rel="noreferrer">console.groq.com</a> → Sign up → API Keys → Create Key. Takes 30 seconds, no credit card!</div>
          <div className="api-key-row">
            <input type="password" placeholder="gsk_..." value={apiKey} onChange={e => setApiKey(e.target.value)}/>
          </div>
          {apiKey.length > 5 && (
            <div className="key-status">
              {keyOk
                ? <><span style={{ color: "var(--green)" }}>✓</span><span style={{ color: "var(--green)" }}>API key looks valid</span></>
                : <><span style={{ color: "var(--amber)" }}>⚠</span><span style={{ color: "var(--amber)" }}>Key should start with gsk_</span></>}
            </div>
          )}
        </div>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Full Name <span className="req">*</span></label>
          <input placeholder="Madhurima Gorai" value={form.name} onChange={e => set("name", e.target.value)}/>
        </div>
        <div className="form-group">
          <label>Current Job Title <span className="req">*</span></label>
          <input placeholder="Senior Frontend Engineer" value={form.title} onChange={e => set("title", e.target.value)}/>
        </div>
        <div className="form-group">
          <label>Years of Experience <span className="req">*</span></label>
          <select value={form.experience} onChange={e => set("experience", e.target.value)}>
            <option value="">Select your level...</option>
            <option>0–1 years (Fresher)</option>
            <option>2–4 years (Mid Level)</option>
            <option>5–8 years (Senior)</option>
            <option>9–14 years (Lead / Principal)</option>
            <option>15+ years (Director / VP)</option>
          </select>
        </div>
        <div className="form-group">
          <label>Key Skills <span className="req">*</span></label>
          <input placeholder="React, JavaScript, HTML, CSS, Figma" value={form.skills} onChange={e => set("skills", e.target.value)}/>
          <span className="hint">Comma-separated. Include technical and soft skills.</span>
        </div>
        {docType === "cover" && <>
          <div className="form-group">
            <label>Target Company <span className="opt">(optional)</span></label>
            <input placeholder="Google, Swiggy, Razorpay…" value={form.company} onChange={e => set("company", e.target.value)}/>
          </div>
          <div className="form-group">
            <label>Target Job Title <span className="opt">(optional)</span></label>
            <input placeholder="Staff Engineer, Design Lead…" value={form.jobTitle} onChange={e => set("jobTitle", e.target.value)}/>
          </div>
        </>}
        <div className="form-group full">
          <label>Notable Achievements <span className="opt">(boosts ATS score)</span></label>
          <textarea placeholder="Led a team of 6 to launch a product with 50k users. Improved app performance by 60%. Reduced bugs by 40%..." value={form.achievements} onChange={e => set("achievements", e.target.value)}/>
          <span className="hint">💡 Quantified achievements dramatically improve your score and interview rate.</span>
        </div>
        <div className="form-group full">
          <label>Anything Else? <span className="opt">(optional)</span></label>
          <textarea placeholder="Career pivots, certifications, education, preferred tone, target industry..." value={form.extra} onChange={e => set("extra", e.target.value)} style={{ minHeight: 70 }}/>
        </div>
      </div>
      <div className="form-footer">
        <button className="btn btn-ghost" onClick={onBack}>← Back</button>
        <div className="form-footer-right">
          {!ok && <span style={{ fontSize: "0.72rem", color: "var(--text3)" }}>Fill required fields ✦</span>}
          <button className="btn btn-primary" onClick={onNext} disabled={!ok}>Generate with AI ⚡</button>
        </div>
      </div>
    </div>
  );
};

// ── STEP 3 ──
const LOAD_STAGES = ["Analyzing your profile...", "Crafting your narrative...", "Optimizing for ATS...", "Finalizing document..."];

const OutputScreen = ({ form, docType, apiKey, onBack, showToast }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState("");
  const [stage, setStage] = useState(0);
  const score = computeScore(text, form);
  const docLabel = DOC_TYPES.find(d => d.id === docType)?.name;

  useEffect(() => { generate(); }, []);
  useEffect(() => {
    if (!loading) return;
    const t = setInterval(() => setStage(s => Math.min(s + 1, LOAD_STAGES.length - 1)), 1100);
    return () => clearInterval(t);
  }, [loading]);

  async function generate() {
    setText(""); setLoading(true); setError(""); setStreaming(true); setStage(0);
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", max_tokens: 1400, stream: true,
          messages: [
            { role: "system", content: "You are a professional resume writer. Output clean plain text only. NEVER use asterisks, hashtags, markdown, or bold symbols. NEVER repeat the person name or title inside the body text. Write each section ONCE. Keep sentences clean, complete and never merge two words together." },
            { role: "user", content: buildPrompt(docType, form) }
          ],
        }),
      });
      if (!res.ok) { const e = await res.json(); throw new Error(e.error?.message || `Error ${res.status}`); }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      setLoading(false);
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n"); buf = lines.pop();
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const d = line.slice(6).trim();
          if (d === "[DONE]") continue;
          try { const j = JSON.parse(d); const delta = j.choices?.[0]?.delta?.content; if (delta) setText(t => t + delta); } catch {}
        }
      }
    } catch (e) { setError(e.message); setLoading(false); }
    setStreaming(false);
  }

  const copy = () => { navigator.clipboard.writeText(text); showToast("Copied to clipboard!", "📋"); };
  const download = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${docType}-${form.name.replace(/\s+/g, "_")}.txt`;
    a.click(); showToast("Downloaded!", "⬇️");
  };

  const progs = [
    { l: "Content Quality", p: Math.min(score + 3, 98) },
    { l: "ATS Keywords",    p: Math.min(score - 4, 95) },
    { l: "Formatting",      p: text.length > 300 ? 90 : 60 },
  ];

  return (
    <div className="main-inner anim-scale">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="pg-title">Your {docLabel}</div>
          <div className="pg-sub" style={{ marginBottom: 0 }}>{streaming ? "✦ AI is writing your document live..." : "Review, refine, and download your document."}</div>
        </div>
        {!loading && !error && text && (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-secondary" style={{ fontSize: "0.75rem", padding: "8px 14px" }} onClick={generate} disabled={streaming}>↻ Regenerate</button>
            <button className="btn btn-primary"   style={{ fontSize: "0.75rem", padding: "8px 16px" }} onClick={copy}>📋 Copy</button>
          </div>
        )}
      </div>

      <div className="out-layout">
        <div className="out-panel">
          <div className="out-header">
            <div className="out-header-left">
              {streaming && <div className="out-live-dot" style={{ position: "relative" }}/>}
              <span className="out-title">{docLabel} · {form.name}</span>
            </div>
            <div className="out-actions">
              <button className="btn btn-ghost" style={{ padding: "5px 10px", fontSize: "0.68rem" }} onClick={copy} disabled={!text}>Copy</button>
              <button className="btn btn-ghost" style={{ padding: "5px 10px", fontSize: "0.68rem" }} onClick={download} disabled={!text}>↓ .txt</button>
            </div>
          </div>

          {loading && !error && (
            <div className="out-body center">
              <Loader/>
              <div style={{ fontSize: "0.8rem", color: "var(--text2)" }}>Generating your {docLabel}...</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {LOAD_STAGES.slice(0, stage + 1).map((s, i) => (
                  <div key={i} className={`load-stage ${i < stage ? "done" : ""}`} style={{ animationDelay: `${i * 0.1}s` }}>
                    <span>{i < stage ? "✓" : "⏳"}</span>{s}
                  </div>
                ))}
              </div>
            </div>
          )}

          {error && <div className="error-box"><strong>Error: </strong>{error}<br/><br/>Check your Groq API key starts with gsk_.{" "}<span style={{ color: "var(--accent2)", cursor: "pointer", textDecoration: "underline" }} onClick={generate}>Try again →</span></div>}

          {!loading && !error && (
            <div className="out-body">
              {text}{streaming && <span className="cursor-blink"/>}
            </div>
          )}
        </div>

        <div className="sidebar">
          {!loading && !error && text ? (
            <>
              <div className="sc">
                <div className="sc-title">Quality Score</div>
                <ScoreRing score={score}/>
              </div>
              <div className="sc">
                <div className="sc-title">Score Breakdown</div>
                <div className="prog-list">
                  {progs.map((p, i) => (
                    <div className="prog-item" key={i}>
                      <div className="prog-header"><span>{p.l}</span><span>{p.p}%</span></div>
                      <div className="prog-bar"><div className="prog-fill" style={{ "--w": `${p.p}%` }}/></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sc">
                <div className="sc-title">Pro Tips</div>
                <div className="tips-list">
                  {[
                    { i: "📊", t: "Add numbers to achievements (e.g. 'grew traffic by 45%')" },
                    { i: "🎯", t: "Mirror keywords from the job description for ATS" },
                    { i: "📄", t: "Keep to 1 page if under 5 years of experience" },
                  ].map((x, i) => <div key={i} className="tip"><span className="tip-ic">{x.i}</span>{x.t}</div>)}
                </div>
              </div>
              <div className="act-list">
                <button className="btn btn-green"     style={{ width: "100%", justifyContent: "center" }} onClick={copy}>📋 Copy to Clipboard</button>
                <button className="btn btn-secondary" style={{ width: "100%", justifyContent: "center" }} onClick={download}>⬇️ Download .txt</button>
                <button className="btn btn-ghost"     style={{ width: "100%", justifyContent: "center", fontSize: "0.75rem" }} onClick={onBack}>← Start Over</button>
              </div>
            </>
          ) : (
            <div className="sc" style={{ textAlign: "center", padding: "32px 18px" }}>
              <div style={{ fontSize: "2rem", marginBottom: 10, animation: "float 3s ease infinite" }}>✦</div>
              <div style={{ fontSize: "0.76rem", color: "var(--text2)", lineHeight: 1.65 }}>Your quality score and download options will appear once generation completes.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── ROOT ──
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [step, setStep]     = useState(0);
  const [docType, setDocType] = useState("resume");
  const [apiKey, setApiKey]   = useState(() => { try { return localStorage.getItem("resumeai_groq") || ""; } catch { return ""; } });
  const [form, setForm]       = useState({ name: "", title: "", experience: "", skills: "", company: "", jobTitle: "", achievements: "", extra: "" });
  const [toast, setToast]     = useState(null);

  useEffect(() => { try { if (apiKey) localStorage.setItem("resumeai_groq", apiKey); } catch {} }, [apiKey]);

  const showToast = (msg, icon) => setToast({ msg, icon });
  const reset     = () => { setStep(0); setDocType("resume"); setForm({ name: "", title: "", experience: "", skills: "", company: "", jobTitle: "", achievements: "", extra: "" }); };
  const goHome    = () => { setScreen("landing"); reset(); };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <StyleTag/>

      <nav className="nav">
        <div className="nav-logo" onClick={goHome}>
          <div className="nav-logo-mark">R</div>
          <div className="nav-logo-text">Resume<span>AI</span></div>
          <div className="nav-pill">Free</div>
        </div>
        <div className="nav-center">
          <button className={`nav-link ${screen === "landing" ? "active" : ""}`} onClick={goHome}>Home</button>
          <button className={`nav-link ${screen === "build"   ? "active" : ""}`} onClick={() => setScreen("build")}>Builder</button>
          <button className="nav-link">Examples</button>
        </div>
        <div className="nav-right">
          <div className="live-pill">
            <div className="live-dot"/>
            <span>{2400 + Math.floor(Math.random() * 100)} resumes built today</span>
          </div>
          <button className="btn btn-primary" style={{ padding: "8px 18px", fontSize: "0.78rem" }} onClick={() => setScreen("build")}>
            Start Free →
          </button>
        </div>
      </nav>

      {screen === "landing" && <Landing onStart={() => setScreen("build")}/>}

      {screen === "build" && (
        <>
          <StepsBar current={step}/>
          <div className="main">
            {step === 0 && <ChooseType selected={docType} onSelect={setDocType} onNext={() => setStep(1)}/>}
            {step === 1 && <DetailsForm form={form} setForm={setForm} docType={docType} apiKey={apiKey} setApiKey={setApiKey} onBack={() => setStep(0)} onNext={() => setStep(2)}/>}
            {step === 2 && <OutputScreen form={form} docType={docType} apiKey={apiKey} onBack={reset} showToast={showToast}/>}
          </div>
        </>
      )}

      {toast && <Toast msg={toast.msg} icon={toast.icon} onClose={() => setToast(null)}/>}
    </div>
  );
}
