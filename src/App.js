import React from 'react';
import Navbar      from './components/Navbar';
import Sev2Panel   from './components/Sev2Panel';
import TicketTable from './components/TicketTable';
import './App.css';

/*
 * TV layout: navbar → Sev2Panel → TicketTable, all stacked vertically.
 * Each panel gets a proportional share of the remaining viewport height.
 *
 * API hook: replace undefined with fetched data when ready:
 *   <Sev2Panel data={apiData} />  <TicketTable data={apiData} />
 */
function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-content">
        <div style={layout.sev2Row}>
          <Sev2Panel />
        </div>
        <div style={layout.tableRow}>
          <TicketTable />
        </div>
      </div>
    </div>
  );
}

const layout = {
  /* Sev2 panel — roughly top 40% of remaining height */
  sev2Row: {
    flex: '0 0 40%',
    minHeight: 0,
    overflow: 'hidden',
    display: 'flex',
  },
  /* TicketTable — fills the rest (~60%) */
  tableRow: {
    flex: 1,
    minHeight: 0,
    overflow: 'hidden',
    display: 'flex',
  },
};

export default App;
