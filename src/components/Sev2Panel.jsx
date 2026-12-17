import React from 'react';
import ticketsData from '../data/ticketsData.json';

/*
 * Sev2Panel
 * Props:
 *   data – same shape as ticketsData.json. Pass API response when ready.
 */

const STATUS_CONFIG = {
  'Assigned':         { color: '#fbbf24', label: 'Assigned'   },
  'Pending':          { color: '#f87171', label: 'Pending'     },
  'Work In Progress': { color: '#34d399', label: 'WIP'         },
  'Researching':      { color: '#c084fc', label: 'Researching' },
};

function ragPalette(count) {
  if (count === 0)  return { gradient: 'linear-gradient(135deg,#14532d,#16a34a)', indicator: '#4ade80' };
  if (count <= 10) return { gradient: 'linear-gradient(135deg,#78350f,#d97706)', indicator: '#fcd34d' };
  return               { gradient: 'linear-gradient(135deg,#7f1d1d,#dc2626)',  indicator: '#f87171' };
}

export default function Sev2Panel({ data = ticketsData }) {
  const totalSev2 = data.reduce((a, g) => a + g.totals.sev2, 0);

  return (
    <div className="panel-wrapper">

      {/* header */}
      <div style={s.panelHeader}>
        <div style={s.headerLeft}>
          <span style={s.sevBadge}>SEV 2</span>
          <div>
            <div style={s.panelTitle}>Severity 2 — Open Tickets</div>
            <div style={s.panelSub}>{data.length} groups · {totalSev2} total Sev-2 tickets</div>
          </div>
        </div>
        <div style={s.headerRight}>
          <span style={s.totalChip}>{totalSev2}</span>
          <span style={s.totalLabel}>Total</span>
        </div>
      </div>

      {/* cards */}
      <div className="card-grid card-grid--dark">
        {data.map((group) => {
          const sev2Total     = group.totals.sev2;
          const rag           = ragPalette(sev2Total);
          const statusEntries = Object.entries(group.statuses).filter(([, c]) => c.sev2 > 0);

          return (
            <div key={group.group} style={{ ...s.card, background: rag.gradient }}>

              <div style={s.groupName}>{group.group}</div>
              <div style={s.divider} />

              <div style={s.countCenter}>
                <span style={{ ...s.countBadge, borderColor: rag.indicator }}>
                  {sev2Total}
                </span>
              </div>

              {statusEntries.length > 0 ? (
                <div style={s.statusList}>
                  {statusEntries.map(([status, counts]) => {
                    const cfg = STATUS_CONFIG[status] ?? { color: '#e2e8f0', label: status };
                    return (
                      <div key={status} style={s.statusRow}>
                        <span style={{ ...s.statusDot, background: cfg.color }} />
                        <span style={s.statusName}>{cfg.label}</span>
                        <span style={{ ...s.statusCount, color: cfg.color }}>{counts.sev2}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={s.noSev2}>No Sev-2 tickets</div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}

const s = {
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'nowrap',
    gap: 8,
    background: 'linear-gradient(135deg,#450a0a,#7f1d1d,#991b1b)',
    padding: 'clamp(4px,0.6vh,10px) clamp(8px,1vw,16px)',
    flexShrink: 0,
  },
  headerLeft:  { display: 'flex', alignItems: 'center', gap: 'clamp(6px,0.8vw,12px)', overflow: 'hidden' },
  sevBadge: {
    background: '#fef2f2', color: '#991b1b', fontWeight: 800,
    fontSize: 'clamp(0.55rem,0.75vw,0.8rem)', padding: '2px 8px',
    borderRadius: 4, letterSpacing: '0.06em', border: '1px solid #fca5a5',
    whiteSpace: 'nowrap', flexShrink: 0,
  },
  panelTitle: { color: '#fecaca', fontWeight: 700, fontSize: 'clamp(0.6rem,0.85vw,0.9rem)', letterSpacing: '0.03em', whiteSpace: 'nowrap' },
  panelSub:   { color: '#fca5a5', fontSize: 'clamp(0.5rem,0.65vw,0.7rem)', marginTop: 1, whiteSpace: 'nowrap' },
  headerRight: { display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 },
  totalChip:   { fontSize: 'clamp(0.9rem,1.5vw,1.4rem)', fontWeight: 800, color: '#fff', lineHeight: 1 },
  totalLabel:  { fontSize: 'clamp(0.5rem,0.65vw,0.65rem)', color: '#fca5a5', textTransform: 'uppercase', letterSpacing: '0.06em' },

  card: {
    borderRadius: 'clamp(4px,0.4vw,8px)',
    padding: 'clamp(5px,0.6vw,10px)',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
    minWidth: 0,
    overflow: 'hidden',
  },
  groupName: {
    fontSize: 'clamp(0.52rem,0.7vw,0.75rem)',
    fontWeight: 700, color: '#fff',
    textAlign: 'center', letterSpacing: '0.02em',
    textShadow: '0 1px 3px rgba(0,0,0,0.4)',
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  },
  divider: { height: 1, background: 'rgba(255,255,255,0.2)', margin: '1px 0', flexShrink: 0 },
  countCenter: { display: 'flex', justifyContent: 'center', padding: '2px 0' },
  countBadge: {
    fontSize: 'clamp(1rem,1.8vw,1.6rem)', fontWeight: 900, color: '#fff',
    background: 'rgba(255,255,255,0.15)', padding: '2px clamp(8px,1.2vw,18px)',
    borderRadius: 6, letterSpacing: '0.04em',
    textShadow: '0 1px 4px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.25)',
  },
  statusList:  { display: 'flex', flexDirection: 'column', gap: 2, marginTop: 2 },
  statusRow:   { display: 'flex', alignItems: 'center', gap: 4, padding: '2px 5px', borderRadius: 4, background: 'rgba(0,0,0,0.18)' },
  statusDot:   { width: 5, height: 5, borderRadius: '50%', flexShrink: 0 },
  statusName:  { fontSize: 'clamp(0.48rem,0.65vw,0.68rem)', color: 'rgba(255,255,255,0.8)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  statusCount: { fontSize: 'clamp(0.5rem,0.65vw,0.7rem)', fontWeight: 700, flexShrink: 0 },
  noSev2:      { fontSize: 'clamp(0.48rem,0.65vw,0.68rem)', color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '4px 0' },
};
