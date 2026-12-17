// ── KPI Data ─────────────────────────────────────────────────
export const kpiData = [
  { id: 1, label: 'Total Requests', value: 148320, change: '+12.4%', trend: 'up', color: '#2563eb' },
  { id: 2, label: 'Uptime',         value: '99.9%', change: 'SLA met', trend: 'up', color: '#16a34a' },
  { id: 3, label: 'Avg Response',   value: '142ms', change: '-8ms',    trend: 'up', color: '#d97706' },
  { id: 4, label: 'Active Incidents', value: 2,    change: '1 critical', trend: 'down', color: '#dc2626' },
  { id: 5, label: 'Active Users',   value: 3741,   change: '+231',    trend: 'up', color: '#7c3aed' },
];

// ── 24-hour Request Volume ────────────────────────────────────
export const requestVolumeData = [
  { hour: '00:00', requests: 1200 }, { hour: '01:00', requests: 980  },
  { hour: '02:00', requests: 870  }, { hour: '03:00', requests: 760  },
  { hour: '04:00', requests: 820  }, { hour: '05:00', requests: 1100 },
  { hour: '06:00', requests: 2400 }, { hour: '07:00', requests: 4200 },
  { hour: '08:00', requests: 5800 }, { hour: '09:00', requests: 6100 },
  { hour: '10:00', requests: 5900 }, { hour: '11:00', requests: 6400 },
  { hour: '12:00', requests: 6800 }, { hour: '13:00', requests: 7100 },
  { hour: '14:00', requests: 6900 }, { hour: '15:00', requests: 7400 },
  { hour: '16:00', requests: 7800 }, { hour: '17:00', requests: 8200 },
  { hour: '18:00', requests: 8700 }, { hour: '19:00', requests: 9100 },
  { hour: '20:00', requests: 8400 }, { hour: '21:00', requests: 7200 },
  { hour: '22:00', requests: 5600 }, { hour: '23:00', requests: 4100 },
];

// ── Traffic by Service (Pie) ──────────────────────────────────
export const trafficData = [
  { name: 'API',          value: 42, color: '#2563eb' },
  { name: 'Web',          value: 28, color: '#7c3aed' },
  { name: 'Mobile',       value: 18, color: '#16a34a' },
  { name: 'Integrations', value: 12, color: '#d97706' },
];

// ── CPU / Memory over time ────────────────────────────────────
export const resourceData = [
  { time: '10m', cpu: 42, memory: 61 }, { time: '9m',  cpu: 48, memory: 63 },
  { time: '8m',  cpu: 55, memory: 65 }, { time: '7m',  cpu: 61, memory: 64 },
  { time: '6m',  cpu: 58, memory: 67 }, { time: '5m',  cpu: 70, memory: 69 },
  { time: '4m',  cpu: 74, memory: 71 }, { time: '3m',  cpu: 68, memory: 70 },
  { time: '2m',  cpu: 72, memory: 73 }, { time: '1m',  cpu: 65, memory: 72 },
  { time: 'Now', cpu: 69, memory: 74 },
];

// ── Service Health ────────────────────────────────────────────
export const serviceHealth = [
  { name: 'API Gateway',       status: 'healthy',  latency: '38 ms',  errorRate: '0.01%', uptime: '100%'  },
  { name: 'Auth Service',      status: 'healthy',  latency: '55 ms',  errorRate: '0.00%', uptime: '100%'  },
  { name: 'Database Cluster',  status: 'degraded', latency: '210 ms', errorRate: '0.12%', uptime: '99.8%' },
  { name: 'Cache Layer',       status: 'healthy',  latency: '4 ms',   errorRate: '0.00%', uptime: '100%'  },
  { name: 'CDN',               status: 'healthy',  latency: '12 ms',  errorRate: '0.00%', uptime: '100%'  },
  { name: 'Payment Service',   status: 'critical', latency: '890 ms', errorRate: '1.80%', uptime: '97.2%' },
  { name: 'Notification Svc',  status: 'healthy',  latency: '67 ms',  errorRate: '0.03%', uptime: '99.9%' },
];

// ── Activity Feed ─────────────────────────────────────────────
export const activityFeed = [
  { id: 1, type: 'critical', message: 'Payment Service response time exceeded 800 ms threshold.',       time: '2 min ago'  },
  { id: 2, type: 'warning',  message: 'Database Cluster CPU at 78% — approaching alert level.',         time: '11 min ago' },
  { id: 3, type: 'success',  message: 'Auto-scaling triggered: +3 API Gateway instances deployed.',     time: '24 min ago' },
  { id: 4, type: 'info',     message: 'Scheduled maintenance window completed successfully.',            time: '1 hr ago'   },
  { id: 5, type: 'success',  message: 'SSL certificate renewed for api.example.com.',                   time: '3 hr ago'   },
  { id: 6, type: 'warning',  message: 'Elevated 4xx errors detected on /v2/orders endpoint.',           time: '5 hr ago'   },
  { id: 7, type: 'info',     message: 'New deployment v2.4.1 rolled out to production.',                time: '6 hr ago'   },
];
