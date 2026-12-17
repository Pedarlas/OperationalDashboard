import React, { useState, useEffect } from 'react';

/*
 * US Federal Holidays — 2025 & 2026
 * Source: OPM.gov / uscourts.gov (5 U.S.C. §6103)
 */
const US_HOLIDAYS = {
  /* 2025 */
  '2025-01-01': { name: "New Year's Day",             emoji: '🎆' },
  '2025-01-20': { name: "Martin Luther King Jr. Day", emoji: '✊' },
  '2025-02-17': { name: "Presidents' Day",            emoji: '🇺🇸' },
  '2025-05-26': { name: "Memorial Day",               emoji: '🎖️' },
  '2025-06-19': { name: "Juneteenth",                 emoji: '✊' },
  '2025-07-04': { name: "Independence Day",           emoji: '🎇' },
  '2025-09-01': { name: "Labor Day",                  emoji: '⚒️' },
  '2025-10-13': { name: "Columbus Day",               emoji: '⚓' },
  '2025-11-11': { name: "Veterans Day",               emoji: '🎖️' },
  '2025-11-27': { name: "Thanksgiving Day",           emoji: '🦃' },
  '2025-12-25': { name: "Christmas Day",              emoji: '🎄' },
  /* 2026 */
  '2026-01-01': { name: "New Year's Day",             emoji: '🎆' },
  '2026-01-19': { name: "Martin Luther King Jr. Day", emoji: '✊' },
  '2026-02-16': { name: "Presidents' Day",            emoji: '🇺🇸' },
  '2026-05-25': { name: "Memorial Day",               emoji: '🎖️' },
  '2026-06-19': { name: "Juneteenth",                 emoji: '✊' },
  '2026-07-03': { name: "Independence Day (obs.)",    emoji: '🎇' },
  '2026-09-07': { name: "Labor Day",                  emoji: '⚒️' },
  '2026-10-12': { name: "Columbus Day",               emoji: '⚓' },
  '2026-11-11': { name: "Veterans Day",               emoji: '🎖️' },
  '2026-11-26': { name: "Thanksgiving Day",           emoji: '🦃' },
  '2026-12-25': { name: "Christmas Day",              emoji: '🎄' },
};

const AWS_LOGO = 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/light/aws-color.png';

function toKey(d) { return d.toISOString().slice(0, 10); }

export default function Navbar() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const event   = US_HOLIDAYS[toKey(now)] ?? null;
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  });

  return (
    <header style={s.wrapper}>

      {/* rainbow top stripe */}
      <div style={s.accentStripe} />

      <div className="navbar-inner">

        {/* LEFT */}
        <div className="navbar-left">
          <div style={s.logoWrap}>
            <img src={AWS_LOGO} alt="AWS" className="navbar-logo-img" />
          </div>
          <div>
            <div className="navbar-title">RNO Operational Dashboard</div>
            <div className="navbar-subtitle">AWS MyDay · Real-Time View</div>
          </div>
        </div>

        {/* CENTER — holiday banner */}
        <div className="navbar-center">
          {event && (
            <div style={s.eventBanner}>
              <span style={s.eventEmoji}>{event.emoji}</span>
              <span style={s.eventName}>{event.name}</span>
              <span style={s.eventEmoji}>{event.emoji}</span>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="navbar-right">
          <div className="navbar-date">{dateStr}</div>
          <div className="navbar-clock">{timeStr}</div>
          <div style={s.livePill}>
            <span style={s.liveDot} />
            LIVE
          </div>
        </div>

      </div>

      {/* blue bottom stripe */}
      <div style={s.bottomStripe} />

    </header>
  );
}

const s = {
  wrapper: {
    background: 'linear-gradient(120deg, #020617 0%, #0f2027 30%, #1a3a4a 60%, #0f3460 100%)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  accentStripe: {
    height: 3,
    background: 'linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ec4899)',
  },
  logoWrap: {
    background: 'rgba(255,153,0,0.10)',
    border: '1px solid rgba(255,153,0,0.30)',
    borderRadius: 10,
    padding: 6,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  eventBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'linear-gradient(135deg,rgba(234,179,8,0.20),rgba(249,115,22,0.20))',
    border: '1px solid rgba(234,179,8,0.40)',
    borderRadius: 20,
    padding: '5px 16px',
    whiteSpace: 'nowrap',
  },
  eventEmoji: { fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)' },
  eventName: {
    fontSize: 'clamp(0.7rem, 1.3vw, 0.82rem)',
    fontWeight: 700,
    color: '#fde68a',
    letterSpacing: '0.04em',
  },
  livePill: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    background: 'rgba(34,197,94,0.15)',
    border: '1px solid rgba(34,197,94,0.35)',
    borderRadius: 20,
    padding: '2px 10px',
    fontSize: 'clamp(0.55rem, 1vw, 0.65rem)',
    fontWeight: 800,
    color: '#4ade80',
    letterSpacing: '0.12em',
    whiteSpace: 'nowrap',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#4ade80',
    animation: 'glow 1.5s infinite',
    flexShrink: 0,
  },
  bottomStripe: {
    height: 2,
    background: 'linear-gradient(90deg,transparent,#38bdf8,#3b82f6,transparent)',
  },
};
