import React from 'react';
import ticketsData from '../data/ticketsData.json';

/*
 * TicketTable
 * Props:
 *   data – same shape as ticketsData.json. Pass API response when ready.
 */

/*
 * Design principle: one calm dark slate card background for every card.
 * A single coloured top-border accent tells the dominant status at a glance.
 * Numbers use a soft severity colour; labels stay white — no colour clash.
 */
const STATUS_CONFIG = {
  'Assigned':         { accent: '#60a5fa', dot: '#93c5fd', label: 'Assigned'    }, // soft blue
  'Pending':          { accent: '#fbbf24', dot: '#fde68a', label: 'Pending'      }, // warm amber
  'Work In Progress': { accent: '#34d399', dot: '#6ee7b7', label: 'WIP'          }, // mint green
  'Researching':      { accent: '#a78bfa', dot: '#c4b5fd', label: 'Researching'  }, // soft violet
};

// Severity colours — muted enough not to clash, distinct enough to read
const SEV_COLS = [
  { key: 'sev2', label: 'Sev 2', color: '#fca5a5', dark: '#7f1d1d' }, // soft red
  { key: 'sev3', label: 'Sev 3', color: '#fdba74', dark: '#7c2d12' }, // soft orange
  { key: 'sev4', label: 'Sev 4', color: '#fde68a', dark: '#78350f' }, // soft yellow
  { key: 'sev5', label: 'Sev 5', color: '#86efac', dark: '#14532d' }, // soft green
];

export default function TicketTable({ data = ticketsData }) {
  const overallTotal = data.reduce((acc, g) => {
    SEV_COLS.forEach((c) => { acc[c.key] = (acc[c.key] || 0) + g.totals[c.key]; });
    acc.grand = (acc.grand || 0) + g.totals.grand;
    return acc;
  }, {});

  return (
    <div className="panel-wrapper">

      {/* ── Panel header ──────────────────────────────────────── */}
      <div style={s.panelHeader}>
        <div>
          <span style={s.panelTitle}>All Tickets — Status by Group</span>
          <span style={s.panelSub}>
            {data.length} groups · {data.reduce((a, g) => a + g.totals.grand, 0)} total tickets
          </span>
        </div>
        <div style={s.sevLegend}>
          {SEV_COLS.map((c) => (
            <span key={c.key} style={{ ...s.sevChip, background: c.dark, color: c.color, border: `1px solid ${c.color}55` }}>
              {c.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Card grid ─────────────────────────────────────────── */}
      <div className="card-grid card-grid--dark" style={{ alignItems: 'stretch' }}>
        {data.map((group) => {
          const statusEntries = Object.entries(group.statuses);

          // accent = top status by ticket count
          const topStatus   = [...statusEntries].sort(
            (a, b) => Object.values(b[1]).reduce((x, y) => x + y, 0)
                    - Object.values(a[1]).reduce((x, y) => x + y, 0)
          )[0]?.[0];
          const accent = STATUS_CONFIG[topStatus]?.accent ?? '#64748b';

          return (
            <div key={group.group} style={{ ...s.card, borderTop: `3px solid ${accent}` }}>

              {/* group name + total */}
              <div style={s.cardHeader}>
                <span style={s.groupName}>{group.group}</span>
                <span style={{ ...s.grandBadge, background: accent + '25', color: accent, border: `1px solid ${accent}50` }}>
                  {group.totals.grand}
                </span>
              </div>

              <div style={s.divider} />

              {/* sev pills */}
              <div style={s.pillRow}>
                {SEV_COLS.map((c) =>
                  group.totals[c.key] > 0 ? (
                    <span key={c.key} style={{ ...s.pill, background: c.dark, color: c.color }}>
                      {c.label} {group.totals[c.key]}
                    </span>
                  ) : null
                )}
              </div>

              {/* breakdown table */}
              <div style={s.detail}>
                <table style={s.detailTable}>
                  <thead>
                    <tr style={{ background: 'rgba(0,0,0,0.35)' }}>
                      <th style={s.dth}>Status</th>
                      {SEV_COLS.map((c) => (
                        <th key={c.key} style={{ ...s.dth, color: c.color }}>{c.label.replace('Sev ', 'S')}</th>
                      ))}
                      <th style={{ ...s.dth, color: '#e2e8f0' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {statusEntries.map(([status, counts], i) => {
                      const cfg      = STATUS_CONFIG[status] ?? { accent: '#94a3b8', dot: '#94a3b8', label: status };
                      const rowTotal = Object.values(counts).reduce((a, b) => a + b, 0);
                      const rowBg    = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.12)';
                      return (
                        <tr key={status} style={{ background: rowBg }}>
                          <td style={s.dtd}>
                            <span style={{ ...s.dot, background: cfg.dot }} />
                            <span style={{ color: '#e2e8f0' }}>{cfg.label}</span>
                          </td>
                          {SEV_COLS.map((c) => (
                            <td key={c.key} style={s.dtdNum}>
                              {counts[c.key] > 0
                                ? <span style={{ color: c.color, fontWeight: 700 }}>{counts[c.key]}</span>
                                : <span style={s.dash}>—</span>
                              }
                            </td>
                          ))}
                          <td style={{ ...s.dtdNum, ...s.totalCell, color: accent, fontWeight: 800 }}>{rowTotal}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

            </div>
          );
        })}
      </div>

      {/* ── Grand total footer ───────────────────────────────── */}
      <div className="footer-bar">
        <span style={s.footerLabel}>Grand Total</span>
        <div style={s.footerPills}>
          {SEV_COLS.map((c) =>
            overallTotal[c.key] > 0 ? (
              <span key={c.key} style={{ ...s.pill, background: c.dark, color: c.color, fontSize: 'clamp(0.5rem,0.7vw,0.78rem)', padding: '2px 10px' }}>
                {c.label} {overallTotal[c.key]}
              </span>
            ) : null
          )}
          <span style={s.footerTotal}>{overallTotal.grand} tickets</span>
        </div>
      </div>

    </div>
  );
}

/* ─── Styles ────────────────────────────────────────────────────────────── */
const s = {
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'nowrap',
    gap: 8,
    background: 'linear-gradient(135deg,#0f2027,#203a43,#2c5364)',
    padding: 'clamp(4px,0.6vh,10px) clamp(8px,1vw,16px)',
    flexShrink: 0,
  },
  panelTitle: {
    display: 'block', color: '#e2e8f0', fontWeight: 700,
    fontSize: 'clamp(0.6rem,0.85vw,0.9rem)', letterSpacing: '0.03em', whiteSpace: 'nowrap',
  },
  panelSub: {
    display: 'block', color: '#94a3b8',
    fontSize: 'clamp(0.5rem,0.65vw,0.7rem)', marginTop: 2, whiteSpace: 'nowrap',
  },
  sevLegend: { display: 'flex', gap: 4, flexWrap: 'nowrap', flexShrink: 0 },
  sevChip: {
    fontSize: 'clamp(0.5rem,0.65vw,0.68rem)', fontWeight: 700,
    padding: '2px 8px', borderRadius: 6, letterSpacing: '0.04em', whiteSpace: 'nowrap',
  },

  /* calm dark slate card — top border does the colour work */
  card: {
    background: '#1e293b',
    borderRadius: 'clamp(4px,0.5vw,8px)',
    padding: 'clamp(5px,0.6vw,10px)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.4)',
    minWidth: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
  },

  cardHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 },
  groupName: {
    fontSize: 'clamp(0.5rem,0.68vw,0.75rem)', fontWeight: 700,
    color: '#f1f5f9', flex: 1, lineHeight: 1.3,
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  },
  grandBadge: {
    padding: '1px 8px', borderRadius: 20,
    fontSize: 'clamp(0.52rem,0.7vw,0.78rem)', fontWeight: 800, flexShrink: 0,
  },

  divider: { height: 1, background: 'rgba(255,255,255,0.08)', margin: '2px 0', flexShrink: 0 },

  pillRow: { display: 'flex', flexWrap: 'wrap', gap: 2, marginBottom: 2 },
  pill:    { fontSize: 'clamp(0.46rem,0.58vw,0.63rem)', fontWeight: 700, padding: '1px 6px', borderRadius: 5, whiteSpace: 'nowrap' },

  detail:      { marginTop: 2, flex: 1, minHeight: 0 },
  detailTable: { width: '100%', borderCollapse: 'collapse', fontSize: 'clamp(0.46rem,0.58vw,0.63rem)' },

  dth: {
    color: '#64748b', padding: 'clamp(1px,0.25vh,3px) clamp(2px,0.4vw,5px)',
    textAlign: 'center', fontWeight: 600, whiteSpace: 'nowrap',
  },
  dtd: {
    padding: 'clamp(1px,0.25vh,3px) clamp(2px,0.4vw,5px)',
    display: 'flex', alignItems: 'center', gap: 4,
    borderBottom: '1px solid rgba(255,255,255,0.05)', whiteSpace: 'nowrap',
  },
  dtdNum: {
    padding: 'clamp(1px,0.25vh,3px) clamp(2px,0.4vw,5px)',
    textAlign: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  totalCell: { background: 'rgba(255,255,255,0.06)' },
  dot:  { width: 5, height: 5, borderRadius: '50%', flexShrink: 0, display: 'inline-block' },
  dash: { color: 'rgba(255,255,255,0.15)', fontSize: '0.65em' },

  footerLabel: {
    fontSize: 'clamp(0.5rem,0.7vw,0.78rem)', fontWeight: 700,
    color: '#e2e8f0', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
  },
  footerPills: { display: 'flex', flexWrap: 'nowrap', gap: 5, alignItems: 'center', overflow: 'hidden' },
  footerTotal: {
    fontSize: 'clamp(0.55rem,0.8vw,0.85rem)', fontWeight: 700,
    color: '#7dd3fc', marginLeft: 6, whiteSpace: 'nowrap',
  },
};
