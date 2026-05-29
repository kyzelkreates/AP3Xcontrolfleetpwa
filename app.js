/* ═══════════════════════════════════════════════════════════════
   AP3X INTELLIGENT AI ECOSYSTEM — SHOWCASE APP JS
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ── NAV scroll effect ──────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── Scroll helper ──────────────────────────────────────────────
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Animated counters ──────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

// Run counters when hero is visible
const heroObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); heroObs.disconnect(); } });
}, { threshold: 0.3 });
const heroEl = document.querySelector('.hero-content');
if (heroEl) heroObs.observe(heroEl);

// ── Live HUD ticker ────────────────────────────────────────────
let decisionCount = 247;
setInterval(() => {
  decisionCount += Math.floor(Math.random() * 5) + 1;
  const el = document.getElementById('hudDecisions');
  if (el) el.textContent = decisionCount;
}, 800);

// ── Network canvas animation ───────────────────────────────────
(function initCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    createNodes();
  }

  function createNodes() {
    nodes = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,212,255,0.4)';
      ctx.fill();
    });
    nodes.forEach((a, i) => {
      nodes.slice(i + 1).forEach(b => {
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,212,255,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

// ── Telemetry stream in demo card ──────────────────────────────
const controlMessages = [
  'HEARTBEAT fleet-node-01 → OK',
  'TELEMETRY batch #4821 received',
  'AI_DECISION route-opt completed',
  'PAIRING code APEX-F3A2B1C4 validated',
  'DRIVER_LOC update: 12 vehicles',
  'DISPATCH confirmed JOB-0041 → J.Williams',
  'SAFETY alert cleared VH-007',
  'FEDERATION sync tenant:london-fleet',
  'GOVERNANCE audit record logged',
  'TELEMETRY batch #4822 received',
];
let ctrlMsgIdx = 0;
function pushTelemetryLine() {
  const stream = document.getElementById('controlStream');
  if (!stream) return;
  const line = document.createElement('div');
  line.className = 'telemetry-line';
  const now = new Date();
  const ts = now.toTimeString().slice(0, 8);
  line.textContent = `[${ts}] ${controlMessages[ctrlMsgIdx % controlMessages.length]}`;
  ctrlMsgIdx++;
  stream.prepend(line);
  while (stream.children.length > 6) stream.lastChild.remove();
}
setInterval(pushTelemetryLine, 1400);
pushTelemetryLine();

// ── AI Decision Feed ───────────────────────────────────────────
const aiDecisions = [
  { module: 'sentinel', cls: 'sentinel', msg: 'Driver J.Williams: fatigue risk LOW — session 2h14m' },
  { module: 'ROUTEMIND', cls: 'routemind', msg: 'Route VH-003→M62: junction risk MODERATE, alt suggested' },
  { module: 'PREDICT', cls: 'predict', msg: 'JOB-0041 on-time probability 94% — confidence HIGH' },
  { module: 'DISPATCH', cls: 'dispatch', msg: 'Top candidate: M.Chen score 91 ETA 14:32' },
  { module: 'COMPLIANCE', cls: 'compliance', msg: 'Driver K.Okafor: 3h45m drive — break due in 45min' },
  { module: 'EFFICIENCY', cls: 'efficiency', msg: 'VH-007 fuel est: 18.4L — £29.07 route cost' },
  { module: 'SENTINEL', cls: 'sentinel', msg: 'Harsh braking event VH-002 — logged to safety audit' },
  { module: 'ROUTEMIND', cls: 'routemind', msg: 'School zone proximity detected — speed advisory issued' },
  { module: 'PREDICT', cls: 'predict', msg: 'Depot overload risk 17:00-19:00 — 3 jobs queued' },
  { module: 'DISPATCH', cls: 'dispatch', msg: 'Override logged: dispatcher selected R.Patel over AI rank #1' },
  { module: 'COMPLIANCE', cls: 'compliance', msg: 'EU WTD: 4h30m alert issued → break enforced VH-005' },
  { module: 'EFFICIENCY', cls: 'efficiency', msg: 'Fleet efficiency score: 87/100 — +3pts vs yesterday' },
  { module: 'SENTINEL', cls: 'sentinel', msg: 'Night driving risk HIGH — speed cap advisory active' },
  { module: 'ROUTEMIND', cls: 'routemind', msg: 'A1(M) congestion detected — rerouting 2 vehicles' },
  { module: 'PREDICT', cls: 'predict', msg: 'Weather disruption prob 34% 15:00-17:00 — low confidence' },
];
let aiFeedIdx = 0;
let aiTotalDecisions = 0;

function pushAIDecision() {
  const feed = document.getElementById('aiFeed');
  if (!feed) return;
  const d = aiDecisions[aiFeedIdx % aiDecisions.length];
  aiFeedIdx++;
  aiTotalDecisions++;
  const el = document.getElementById('aiDecisionCount');
  if (el) el.textContent = aiTotalDecisions;
  const entry = document.createElement('div');
  entry.className = 'feed-entry';
  const now = new Date();
  const ts = now.toTimeString().slice(0, 8);
  entry.innerHTML = `
    <span class="feed-time">${ts}</span>
    <span class="feed-module ${d.cls}">[${d.module}]</span>
    <span class="feed-msg">${d.msg}</span>
  `;
  feed.prepend(entry);
  while (feed.children.length > 8) feed.lastChild.remove();
}
setInterval(pushAIDecision, 1800);
pushAIDecision();

// ══════════════════════════════════════════════════════════════
// MODAL SYSTEM
// ══════════════════════════════════════════════════════════════
function openModal(type) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  if (type === 'controlOS') content.innerHTML = buildControlOSModal();
  else if (type === 'fleetOS') content.innerHTML = buildFleetOSModal();
  else if (type === 'driverPWA') content.innerHTML = buildDriverPWAModal();

  // Start tab system
  setupModalTabs();
  // Start simulations inside modal
  startModalSims(type);
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  clearModalSims();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function setupModalTabs() {
  document.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const group = tab.dataset.group;
      document.querySelectorAll(`.modal-tab[data-group="${group}"]`).forEach(t => t.classList.remove('active'));
      document.querySelectorAll(`.modal-tab-content[data-group="${group}"]`).forEach(tc => tc.classList.remove('active'));
      tab.classList.add('active');
      const target = document.querySelector(`.modal-tab-content[data-group="${group}"][data-tab="${tab.dataset.tab}"]`);
      if (target) target.classList.add('active');
    });
  });
}

let modalSimIntervals = [];
function clearModalSims() {
  modalSimIntervals.forEach(clearInterval);
  modalSimIntervals = [];
}

function startModalSims(type) {
  if (type === 'controlOS') startControlOSSims();
  if (type === 'fleetOS') startFleetOSSims();
  if (type === 'driverPWA') startDriverPWASims();
}

// ──────────────────────────────────────────────────────────────
// CONTROL OS MODAL
// ──────────────────────────────────────────────────────────────
function buildControlOSModal() {
  return `
<div class="modal-inner">
  <div class="modal-header">
    <div class="modal-badge">AP3X INTELLIGENT AI CONTROL OS — LIVE SIMULATION</div>
    <h2 class="modal-title">⬡ AP3X Control OS</h2>
    <p class="modal-sub">Master command system · AI governance layer · Multi-fleet orchestration · Federation engine</p>
  </div>

  <div class="modal-tabs">
    <button class="modal-tab active" data-group="cos" data-tab="dashboard">📊 Dashboard</button>
    <button class="modal-tab" data-group="cos" data-tab="fleet-nodes">🛰 Fleet Nodes</button>
    <button class="modal-tab" data-group="cos" data-tab="ai-center">🧠 AI Center</button>
    <button class="modal-tab" data-group="cos" data-tab="tenants">🏢 Tenants</button>
    <button class="modal-tab" data-group="cos" data-tab="audit">🔒 Audit</button>
    <button class="modal-tab" data-group="cos" data-tab="deployment">🚀 Deployment</button>
  </div>

  <!-- DASHBOARD TAB -->
  <div class="modal-tab-content active" data-group="cos" data-tab="dashboard">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">🛰</div><div class="dm-val" id="cos-fleets">12</div><div class="dm-label">Fleet Nodes</div></div>
      <div class="dash-metric"><div class="dm-icon">🧠</div><div class="dm-val green" id="cos-ai">247</div><div class="dm-label">AI Ops/Min</div></div>
      <div class="dash-metric"><div class="dm-icon">🚛</div><div class="dm-val" id="cos-vehicles">89</div><div class="dm-label">Active Vehicles</div></div>
      <div class="dash-metric"><div class="dm-icon">👤</div><div class="dm-val" id="cos-drivers">64</div><div class="dm-label">Active Drivers</div></div>
      <div class="dash-metric"><div class="dm-icon">📡</div><div class="dm-val green">98.4%</div><div class="dm-label">Uptime SLA</div></div>
      <div class="dash-metric"><div class="dm-icon">⚠️</div><div class="dm-val amber" id="cos-alerts">3</div><div class="dm-label">Active Alerts</div></div>
    </div>

    <div class="sim-section">
      <div class="sim-section-title">LIVE TELEMETRY FEED</div>
      <div id="cos-telemetry-feed" style="display:flex;flex-direction:column;gap:4px;max-height:120px;overflow:hidden;"></div>
    </div>

    <div class="sim-section">
      <div class="sim-section-title">RECENT TASKS</div>
      <table class="sim-table">
        <thead><tr><th>Task ID</th><th>Title</th><th>Priority</th><th>Status</th><th>Fleet</th></tr></thead>
        <tbody>
          <tr><td>TASK-0201</td><td>Deliver to Heathrow Zone C</td><td>🔴 Critical</td><td><span class="status-badge in-progress">In Progress</span></td><td>London Fleet</td></tr>
          <tr><td>TASK-0202</td><td>Maintenance pickup Trafford</td><td>🟡 Medium</td><td><span class="status-badge assigned">Assigned</span></td><td>Manchester</td></tr>
          <tr><td>TASK-0203</td><td>Airport cargo run</td><td>🟠 High</td><td><span class="status-badge pending">Pending</span></td><td>Leeds</td></tr>
          <tr><td>TASK-0200</td><td>Supply chain delivery West Mids</td><td>🟢 Low</td><td><span class="status-badge completed">Completed</span></td><td>Birmingham</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- FLEET NODES TAB -->
  <div class="modal-tab-content" data-group="cos" data-tab="fleet-nodes">
    <div class="sim-section">
      <div class="sim-section-title">REGISTERED FLEET NODES</div>
      <div class="fed-grid">
        <div class="fed-node">
          <div class="fn-name">London Fleet <span class="status-badge online">Online</span></div>
          <div class="fn-region">Region: UK-SE · Plan: Enterprise</div>
          <div class="fn-metrics">
            <div class="fn-m">Vehicles: <span id="fn-v1">24</span></div>
            <div class="fn-m">Active: <span>18</span></div>
            <div class="fn-m">Uptime: <span>99.2%</span></div>
          </div>
        </div>
        <div class="fed-node">
          <div class="fn-name">Manchester Ops <span class="status-badge online">Online</span></div>
          <div class="fn-region">Region: UK-NW · Plan: Growth</div>
          <div class="fn-metrics">
            <div class="fn-m">Vehicles: <span>16</span></div>
            <div class="fn-m">Active: <span>14</span></div>
            <div class="fn-m">Uptime: <span>98.7%</span></div>
          </div>
        </div>
        <div class="fed-node">
          <div class="fn-name">Birmingham <span class="status-badge degraded">Degraded</span></div>
          <div class="fn-region">Region: UK-WM · Plan: Growth</div>
          <div class="fn-metrics">
            <div class="fn-m">Vehicles: <span>12</span></div>
            <div class="fn-m">Active: <span>7</span></div>
            <div class="fn-m">Uptime: <span>91.4%</span></div>
          </div>
        </div>
        <div class="fed-node">
          <div class="fn-name">Leeds North <span class="status-badge online">Online</span></div>
          <div class="fn-region">Region: UK-YK · Plan: Starter</div>
          <div class="fn-metrics">
            <div class="fn-m">Vehicles: <span>8</span></div>
            <div class="fn-m">Active: <span>8</span></div>
            <div class="fn-m">Uptime: <span>100%</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="sim-section">
      <div class="sim-section-title">ACTIVE PAIRING CODES</div>
      <table class="sim-table">
        <thead><tr><th>Code</th><th>Status</th><th>Generated</th><th>Expires</th></tr></thead>
        <tbody>
          <tr><td style="font-family:monospace;color:#00d4ff">APEX-F3A2B1C4-9D2E-FC</td><td><span class="status-badge pending">Pending</span></td><td>19:41:02</td><td>20:41:02</td></tr>
          <tr><td style="font-family:monospace;color:#64748b">APEX-A1B2C3D4-E5F6-FC</td><td><span class="status-badge completed">Used</span></td><td>18:30:14</td><td>—</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- AI CENTER TAB -->
  <div class="modal-tab-content" data-group="cos" data-tab="ai-center">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">🧠</div><div class="dm-val green" id="cos-ai2">247</div><div class="dm-label">Decisions/Min</div></div>
      <div class="dash-metric"><div class="dm-icon">🎯</div><div class="dm-val">94%</div><div class="dm-label">Dispatch Accuracy</div></div>
      <div class="dash-metric"><div class="dm-icon">📊</div><div class="dm-val">87</div><div class="dm-label">Fleet Eff. Score</div></div>
      <div class="dash-metric"><div class="dm-icon">🛡</div><div class="dm-val green">12</div><div class="dm-label">Safety Incidents</div></div>
    </div>
    <div class="sim-section">
      <div class="sim-section-title">AI MODULE STATUS</div>
      <table class="sim-table">
        <thead><tr><th>Module</th><th>Status</th><th>Provider</th><th>Calls Today</th><th>Avg Latency</th></tr></thead>
        <tbody>
          <tr><td>🛡 Apex Sentinel</td><td><span class="status-badge active">Active</span></td><td>Local Heuristic</td><td>1,204</td><td>12ms</td></tr>
          <tr><td>🗺 Apex RouteMind</td><td><span class="status-badge active">Active</span></td><td>GraphHopper + OSRM</td><td>847</td><td>340ms</td></tr>
          <tr><td>📊 Apex Predict</td><td><span class="status-badge active">Active</span></td><td>Local Heuristic</td><td>2,103</td><td>8ms</td></tr>
          <tr><td>⚖️ Apex Compliance</td><td><span class="status-badge active">Active</span></td><td>Local Rule Engine</td><td>3,441</td><td>3ms</td></tr>
          <tr><td>⚡ Apex Efficiency</td><td><span class="status-badge active">Active</span></td><td>Local Calculator</td><td>912</td><td>5ms</td></tr>
          <tr><td>🎯 Dispatch Orchestrator</td><td><span class="status-badge active">Active</span></td><td>Rules + Scoring</td><td>288</td><td>45ms</td></tr>
        </tbody>
      </table>
    </div>
    <div class="sim-section">
      <div class="sim-section-title">LIVE AI DECISIONS</div>
      <div id="cos-ai-feed" style="display:flex;flex-direction:column;gap:4px;max-height:150px;overflow:hidden;"></div>
    </div>
  </div>

  <!-- TENANTS TAB -->
  <div class="modal-tab-content" data-group="cos" data-tab="tenants">
    <div class="sim-section">
      <div class="sim-section-title">TENANT REGISTRY</div>
      <table class="sim-table">
        <thead><tr><th>Tenant</th><th>Plan</th><th>Status</th><th>Fleets</th><th>Vehicles</th><th>Registered</th></tr></thead>
        <tbody>
          <tr><td>FastFreight UK Ltd</td><td>Enterprise</td><td><span class="status-badge active">Active</span></td><td>3</td><td>48</td><td>Jan 2025</td></tr>
          <tr><td>NorthStar Logistics</td><td>Growth</td><td><span class="status-badge active">Active</span></td><td>2</td><td>28</td><td>Mar 2025</td></tr>
          <tr><td>Midlands Courier Co.</td><td>Growth</td><td><span class="status-badge degraded">Degraded</span></td><td>1</td><td>12</td><td>Feb 2025</td></tr>
          <tr><td>Yorkshire Express</td><td>Starter</td><td><span class="status-badge active">Active</span></td><td>1</td><td>8</td><td>Apr 2025</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- AUDIT TAB -->
  <div class="modal-tab-content" data-group="cos" data-tab="audit">
    <div class="sim-section">
      <div class="sim-section-title">AUDIT TRAIL — LAST 24H</div>
      <table class="sim-table">
        <thead><tr><th>Time</th><th>Event</th><th>Actor</th><th>Detail</th></tr></thead>
        <tbody>
          <tr><td>19:41</td><td>PAIRING_GENERATED</td><td>system</td><td>Code APEX-F3A2B1C4-9D2E-FC created</td></tr>
          <tr><td>19:38</td><td>TASK_DISPATCHED</td><td>dispatcher@london</td><td>TASK-0201 → J.Williams (AI confirmed)</td></tr>
          <tr><td>19:22</td><td>SAFETY_ALERT</td><td>sentinel-ai</td><td>VH-002 harsh braking event logged</td></tr>
          <tr><td>18:55</td><td>DISPATCH_OVERRIDE</td><td>dispatcher@mcr</td><td>AI rank #1 overridden → R.Patel selected</td></tr>
          <tr><td>18:30</td><td>FLEET_REGISTERED</td><td>system</td><td>Leeds North joined federation</td></tr>
          <tr><td>17:42</td><td>COMPLIANCE_BREACH</td><td>compliance-ai</td><td>EU WTD 4h30m alert VH-005</td></tr>
          <tr><td>16:15</td><td>TASK_COMPLETED</td><td>driver:k.okafor</td><td>TASK-0200 completed on time</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- DEPLOYMENT TAB -->
  <div class="modal-tab-content" data-group="cos" data-tab="deployment">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">🚀</div><div class="dm-val green">v2.4.1</div><div class="dm-label">Current Version</div></div>
      <div class="dash-metric"><div class="dm-icon">✅</div><div class="dm-val green">12/12</div><div class="dm-label">Nodes Updated</div></div>
      <div class="dash-metric"><div class="dm-icon">⏱</div><div class="dm-val">4.2s</div><div class="dm-label">Deploy Time</div></div>
      <div class="dash-metric"><div class="dm-icon">🔄</div><div class="dm-val">0</div><div class="dm-label">Rollbacks</div></div>
    </div>
    <div class="sim-section">
      <div class="sim-section-title">DEPLOYMENT HISTORY</div>
      <table class="sim-table">
        <thead><tr><th>Version</th><th>Date</th><th>Status</th><th>Nodes</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>v2.4.1</td><td>Today 14:00</td><td><span class="status-badge active">Live</span></td><td>12/12</td><td>AI module update</td></tr>
          <tr><td>v2.4.0</td><td>May 20</td><td><span class="status-badge completed">Stable</span></td><td>12/12</td><td>Federation pairing v2</td></tr>
          <tr><td>v2.3.8</td><td>May 14</td><td><span class="status-badge completed">Stable</span></td><td>12/12</td><td>Dispatch orchestrator</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;
}

// ──────────────────────────────────────────────────────────────
// FLEET OS MODAL
// ──────────────────────────────────────────────────────────────
function buildFleetOSModal() {
  return `
<div class="modal-inner">
  <div class="modal-header">
    <div class="modal-badge">AP3X INTELLIGENT AI FLEET CONTROL OS — LIVE SIMULATION</div>
    <h2 class="modal-title">🚛 AP3X Fleet Control OS</h2>
    <p class="modal-sub">Fleet management · AI dispatch engine · Live telemetry · Route intelligence · Safety engine · Compliance</p>
  </div>

  <div class="modal-tabs">
    <button class="modal-tab active" data-group="fos" data-tab="dashboard">📊 Dashboard</button>
    <button class="modal-tab" data-group="fos" data-tab="dispatch">🎯 Dispatch Intel</button>
    <button class="modal-tab" data-group="fos" data-tab="vehicles">🚛 Vehicles</button>
    <button class="modal-tab" data-group="fos" data-tab="drivers">👤 Drivers</button>
    <button class="modal-tab" data-group="fos" data-tab="safety">🛡 Safety</button>
    <button class="modal-tab" data-group="fos" data-tab="analytics">📈 Analytics</button>
  </div>

  <!-- DASHBOARD -->
  <div class="modal-tab-content active" data-group="fos" data-tab="dashboard">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">🚛</div><div class="dm-val" id="fos-active">8</div><div class="dm-label">Active Vehicles</div></div>
      <div class="dash-metric"><div class="dm-icon">👤</div><div class="dm-val">6</div><div class="dm-label">On Duty Drivers</div></div>
      <div class="dash-metric"><div class="dm-icon">📋</div><div class="dm-val amber">3</div><div class="dm-label">Pending Jobs</div></div>
      <div class="dash-metric"><div class="dm-icon">✅</div><div class="dm-val green" id="fos-completed">14</div><div class="dm-label">Completed Today</div></div>
      <div class="dash-metric"><div class="dm-icon">⚠️</div><div class="dm-val amber" id="fos-alerts">2</div><div class="dm-label">Safety Alerts</div></div>
      <div class="dash-metric"><div class="dm-icon">⚡</div><div class="dm-val">87</div><div class="dm-label">Fleet Eff. Score</div></div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
      <div class="sim-section">
        <div class="sim-section-title">LIVE VEHICLE POSITIONS</div>
        <div style="height:180px;background:#030b1a;border-radius:8px;position:relative;overflow:hidden;">
          <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px);background-size:25px 25px;"></div>
          <div class="map-vehicle v1 animated" style="top:25%;left:15%">🚛</div>
          <div class="map-vehicle v2 animated" style="top:45%;left:45%">🚚</div>
          <div class="map-vehicle" style="top:65%;left:30%">🚛</div>
          <div class="map-vehicle v4 animated" style="top:20%;left:65%">🚐</div>
          <div class="map-vehicle" style="top:70%;left:70%">🚚</div>
          <div class="map-vehicle animated" style="top:50%;left:80%;animation-delay:-3s">🚛</div>
          <div style="position:absolute;bottom:6px;left:6px;background:rgba(0,255,136,0.1);border:1px solid rgba(0,255,136,0.3);color:#00ff88;font-size:0.55rem;padding:3px 6px;border-radius:4px;font-family:monospace" id="fos-map-status">⚡ AI: All routes optimal</div>
        </div>
      </div>
      <div class="sim-section">
        <div class="sim-section-title">JOB QUEUE</div>
        <table class="sim-table" style="font-size:0.72rem">
          <thead><tr><th>Job</th><th>Priority</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>JOB-0041</td><td>🔴 Critical</td><td><span class="status-badge in-progress">Active</span></td></tr>
            <tr><td>JOB-0042</td><td>🟠 High</td><td><span class="status-badge assigned">Assigned</span></td></tr>
            <tr><td>JOB-0043</td><td>🟡 Medium</td><td><span class="status-badge pending">Pending</span></td></tr>
            <tr><td>JOB-0044</td><td>🟢 Low</td><td><span class="status-badge pending">Pending</span></td></tr>
            <tr><td>JOB-0040</td><td>🟠 High</td><td><span class="status-badge completed">Done</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- DISPATCH INTEL -->
  <div class="modal-tab-content" data-group="fos" data-tab="dispatch">
    <div class="sim-section">
      <div class="sim-section-title">AI DISPATCH ENGINE — JOB-0043 PENDING ASSIGNMENT</div>
      <p style="font-size:0.8rem;color:#64748b;margin-bottom:1rem;">Dispatch Orchestrator analysed 6 available drivers. Top-3 candidates shown below. Dispatcher has final authority.</p>
      <div class="ai-decision-panel">
        <div class="adp-title">🎯 TOP SUGGESTIONS — SCORE / ETA / DETAILS</div>
        <div class="suggestion-card">
          <div class="sc-rank">#1</div>
          <div>
            <div class="sc-driver">Marcus Chen</div>
            <div class="sc-details">VH-004 · 4h12m remaining · 3.2km away · Safety: 98/100</div>
          </div>
          <div class="sc-score score-high">91</div>
          <div>
            <div style="font-size:0.7rem;color:#00ff88;font-family:monospace;margin-bottom:4px">ETA: 14:32</div>
            <button class="sc-btn confirm" onclick="dispatchConfirm('M.Chen')">CONFIRM</button>
          </div>
        </div>
        <div class="suggestion-card">
          <div class="sc-rank">#2</div>
          <div>
            <div class="sc-driver">Rachel Patel</div>
            <div class="sc-details">VH-007 · 3h45m remaining · 5.8km away · Safety: 95/100</div>
          </div>
          <div class="sc-score score-mid">78</div>
          <div>
            <div style="font-size:0.7rem;color:#00d4ff;font-family:monospace;margin-bottom:4px">ETA: 14:47</div>
            <button class="sc-btn override" onclick="dispatchConfirm('R.Patel')">OVERRIDE</button>
          </div>
        </div>
        <div class="suggestion-card">
          <div class="sc-rank">#3</div>
          <div>
            <div class="sc-driver">James Williams</div>
            <div class="sc-details">VH-003 · 2h30m remaining · 9.1km away · Safety: 91/100</div>
          </div>
          <div class="sc-score score-mid">64</div>
          <div>
            <div style="font-size:0.7rem;color:#00d4ff;font-family:monospace;margin-bottom:4px">ETA: 15:05</div>
            <button class="sc-btn override" onclick="dispatchConfirm('J.Williams')">OVERRIDE</button>
          </div>
        </div>
        <div id="dispatch-result" style="margin-top:0.75rem;display:none;padding:0.75rem;background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.2);border-radius:8px;font-size:0.8rem;color:#00ff88;font-family:monospace;"></div>
      </div>
    </div>
  </div>

  <!-- VEHICLES -->
  <div class="modal-tab-content" data-group="fos" data-tab="vehicles">
    <div class="sim-section">
      <div class="sim-section-title">VEHICLE FLEET</div>
      <table class="sim-table">
        <thead><tr><th>Vehicle</th><th>Type</th><th>Status</th><th>Driver</th><th>Speed</th><th>Eff.</th></tr></thead>
        <tbody>
          <tr><td>VH-001</td><td>18t HGV</td><td><span class="status-badge active">Active</span></td><td>J.Williams</td><td id="v1spd">62 mph</td><td>91%</td></tr>
          <tr><td>VH-002</td><td>7.5t LGV</td><td><span class="status-badge active">Active</span></td><td>M.Chen</td><td id="v2spd">54 mph</td><td>88%</td></tr>
          <tr><td>VH-003</td><td>Sprinter</td><td><span class="status-badge active">Active</span></td><td>R.Patel</td><td id="v3spd">47 mph</td><td>94%</td></tr>
          <tr><td>VH-004</td><td>18t HGV</td><td><span class="status-badge idle">Idle</span></td><td>—</td><td>0</td><td>—</td></tr>
          <tr><td>VH-005</td><td>7.5t LGV</td><td><span class="status-badge active">Active</span></td><td>K.Okafor</td><td id="v5spd">68 mph</td><td>86%</td></tr>
          <tr><td>VH-006</td><td>Minibus</td><td><span class="status-badge maintenance">Maintenance</span></td><td>—</td><td>0</td><td>—</td></tr>
          <tr><td>VH-007</td><td>Sprinter</td><td><span class="status-badge active">Active</span></td><td>A.Rodriguez</td><td id="v7spd">58 mph</td><td>92%</td></tr>
          <tr><td>VH-008</td><td>18t HGV</td><td><span class="status-badge active">Active</span></td><td>S.Thompson</td><td id="v8spd">71 mph</td><td>83%</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- DRIVERS -->
  <div class="modal-tab-content" data-group="fos" data-tab="drivers">
    <div class="sim-section">
      <div class="sim-section-title">DRIVER ROSTER</div>
      <table class="sim-table">
        <thead><tr><th>Driver</th><th>Status</th><th>Drive Time</th><th>EU Hours Left</th><th>Safety Score</th><th>Fatigue</th></tr></thead>
        <tbody>
          <tr><td>James Williams</td><td><span class="status-badge in-progress">On Task</span></td><td>2h14m</td><td>7h16m</td><td>91/100</td><td style="color:#00ff88">Low</td></tr>
          <tr><td>Marcus Chen</td><td><span class="status-badge in-progress">On Task</span></td><td>1h45m</td><td>8h15m</td><td>98/100</td><td style="color:#00ff88">Low</td></tr>
          <tr><td>Rachel Patel</td><td><span class="status-badge in-progress">On Task</span></td><td>3h12m</td><td>6h48m</td><td>95/100</td><td style="color:#f59e0b">Moderate</td></tr>
          <tr><td>Kofi Okafor</td><td><span class="status-badge in-progress">On Task</span></td><td>3h45m</td><td>6h15m</td><td>88/100</td><td style="color:#f59e0b">Moderate</td></tr>
          <tr><td>Ana Rodriguez</td><td><span class="status-badge in-progress">On Task</span></td><td>1h22m</td><td>8h38m</td><td>96/100</td><td style="color:#00ff88">Low</td></tr>
          <tr><td>Sam Thompson</td><td><span class="status-badge in-progress">On Task</span></td><td>4h10m</td><td>5h50m</td><td>84/100</td><td style="color:#ef4444">High</td></tr>
          <tr><td>Lee Park</td><td><span class="status-badge idle">Available</span></td><td>0h</td><td>9h</td><td>93/100</td><td style="color:#00ff88">None</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- SAFETY -->
  <div class="modal-tab-content" data-group="fos" data-tab="safety">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">🛡</div><div class="dm-val green">94</div><div class="dm-label">Fleet Safety Score</div></div>
      <div class="dash-metric"><div class="dm-icon">⚠️</div><div class="dm-val amber">2</div><div class="dm-label">Active Alerts</div></div>
      <div class="dash-metric"><div class="dm-icon">💥</div><div class="dm-val">3</div><div class="dm-label">Harsh Events Today</div></div>
      <div class="dash-metric"><div class="dm-icon">😴</div><div class="dm-val red">1</div><div class="dm-label">Fatigue Risk HIGH</div></tr></div>
    </div>
    <div class="sim-section">
      <div class="sim-section-title">SAFETY INCIDENT TIMELINE</div>
      <table class="sim-table">
        <thead><tr><th>Time</th><th>Vehicle</th><th>Driver</th><th>Event</th><th>Severity</th></tr></thead>
        <tbody>
          <tr><td>19:22</td><td>VH-002</td><td>M.Chen</td><td>Harsh braking detected (DeviceMotion)</td><td style="color:#f59e0b">Medium</td></tr>
          <tr><td>19:15</td><td>VH-008</td><td>S.Thompson</td><td>Fatigue HIGH — 4h10m continuous driving</td><td style="color:#ef4444">High</td></tr>
          <tr><td>18:45</td><td>VH-005</td><td>K.Okafor</td><td>EU WTD 4h30m alert issued</td><td style="color:#f59e0b">Medium</td></tr>
          <tr><td>17:30</td><td>VH-001</td><td>J.Williams</td><td>Speed advisory: school zone proximity</td><td style="color:#64748b">Low</td></tr>
          <tr><td>16:12</td><td>VH-003</td><td>R.Patel</td><td>Harsh cornering event detected</td><td style="color:#f59e0b">Medium</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ANALYTICS -->
  <div class="modal-tab-content" data-group="fos" data-tab="analytics">
    <div class="dash-grid">
      <div class="dash-metric"><div class="dm-icon">✅</div><div class="dm-val green">92%</div><div class="dm-label">On-Time Rate</div></div>
      <div class="dash-metric"><div class="dm-icon">⚡</div><div class="dm-val">87</div><div class="dm-label">Efficiency Score</div></div>
      <div class="dash-metric"><div class="dm-icon">⛽</div><div class="dm-val">£847</div><div class="dm-label">Fuel Cost Today</div></div>
      <div class="dash-metric"><div class="dm-icon">📉</div><div class="dm-val green">-14%</div><div class="dm-label">vs Last Week</div></div>
    </div>
    <div class="sim-section">
      <div class="sim-section-title">AI EFFICIENCY ANALYSIS</div>
      <table class="sim-table">
        <thead><tr><th>Vehicle</th><th>Route Cost</th><th>Fuel (L)</th><th>Savings vs Unoptimised</th></tr></thead>
        <tbody>
          <tr><td>VH-001</td><td>£29.07</td><td>18.4L</td><td style="color:#00ff88">+£4.20 saved</td></tr>
          <tr><td>VH-002</td><td>£22.14</td><td>14.0L</td><td style="color:#00ff88">+£2.87 saved</td></tr>
          <tr><td>VH-003</td><td>£16.33</td><td>10.3L</td><td style="color:#00ff88">+£3.14 saved</td></tr>
          <tr><td>VH-005</td><td>£31.44</td><td>19.9L</td><td style="color:#00ff88">+£5.61 saved</td></tr>
          <tr><td>VH-007</td><td>£18.93</td><td>12.0L</td><td style="color:#00ff88">+£1.94 saved</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>`;
}

// ──────────────────────────────────────────────────────────────
// DRIVER PWA MODAL
// ──────────────────────────────────────────────────────────────
function buildDriverPWAModal() {
  return `
<div class="modal-inner">
  <div class="modal-header">
    <div class="modal-badge">AP3X DRIVER PWA — MOBILE WORKFORCE PLATFORM</div>
    <h2 class="modal-title">📱 AP3X Driver PWA</h2>
    <p class="modal-sub">OSM/OSRM navigation · Apex Sentinel AI · EU compliance · Fleet sync · Incident reporting</p>
  </div>

  <div class="pwa-full-demo">
    <div class="pwa-demo-screen">
      <div class="pwa-demo-header">
        <div>
          <div style="font-weight:800;font-size:0.85rem;color:#fff;letter-spacing:0.05em">⬡ AP3X DRIVER</div>
          <div style="font-size:0.65rem;color:#a78bfa;font-family:monospace">James Williams · VH-001</div>
        </div>
        <div style="text-align:right">
          <div style="display:flex;align-items:center;gap:4px;font-size:0.65rem;color:#00ff88;font-family:monospace;justify-content:flex-end">
            <span style="width:6px;height:6px;border-radius:50%;background:#00ff88;box-shadow:0 0 6px #00ff88;animation:blink 1.5s infinite"></span>
            SYNCED
          </div>
          <div style="font-size:0.6rem;color:#64748b" id="pwa-time">--:--</div>
        </div>
      </div>

      <div class="pwa-demo-nav">
        <button class="pwa-nav-btn active" data-pwa="navigation">🗺 Nav</button>
        <button class="pwa-nav-btn" data-pwa="jobs">📋 Jobs</button>
        <button class="pwa-nav-btn" data-pwa="safety">🛡 Safety</button>
        <button class="pwa-nav-btn" data-pwa="inspect">🔧 Check</button>
        <button class="pwa-nav-btn" data-pwa="comms">💬 Comms</button>
      </div>

      <div class="pwa-demo-body">

        <!-- NAVIGATION -->
        <div class="pwa-tab-content active" data-pwa="navigation">
          <div style="background:#04111e;border-radius:10px;height:200px;position:relative;overflow:hidden;margin-bottom:0.75rem;border:1px solid rgba(124,58,237,0.2)">
            <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(0,212,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.04) 1px,transparent 1px);background-size:20px 20px;"></div>
            <svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 300 180">
              <path d="M30 160 Q80 120 120 90 Q160 60 200 50 Q240 40 270 30" stroke="rgba(0,212,255,0.3)" stroke-width="2" fill="none" stroke-dasharray="4 2"/>
              <path d="M30 160 Q80 120 120 90 Q160 60 200 50 Q240 40 270 30" stroke="#00d4ff" stroke-width="2" fill="none" stroke-dasharray="4 4" id="pwa-route-anim"/>
              <circle cx="50" cy="148" r="6" fill="#a78bfa" opacity="0.9" id="pwa-car-dot"/>
              <circle cx="260" cy="35" r="5" fill="#00ff88"/>
              <text x="254" y="28" font-size="8" fill="#00ff88">DEST</text>
              <circle cx="50" cy="148" r="10" fill="rgba(167,139,250,0.2)" id="pwa-car-ring"/>
            </svg>
            <div style="position:absolute;bottom:6px;left:6px;right:6px;background:rgba(0,5,15,0.9);border-radius:6px;padding:6px 8px">
              <div style="font-size:0.7rem;color:#fff;font-weight:700" id="pwa-nav-instruction">↑ Continue on M1 Northbound</div>
              <div style="font-size:0.6rem;color:#a78bfa;font-family:monospace" id="pwa-nav-dist">In 2.4 km · ETA 14:32</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:0.75rem">
            <div style="background:rgba(0,10,25,0.8);border:1px solid rgba(0,212,255,0.12);border-radius:8px;padding:8px;text-align:center">
              <div style="font-size:1.1rem;font-weight:900;color:#fff;font-family:monospace" id="pwa-speed">62</div>
              <div style="font-size:0.6rem;color:#64748b">mph</div>
            </div>
            <div style="background:rgba(0,10,25,0.8);border:1px solid rgba(0,255,136,0.15);border-radius:8px;padding:8px;text-align:center">
              <div style="font-size:1.1rem;font-weight:900;color:#00ff88;font-family:monospace">✓</div>
              <div style="font-size:0.6rem;color:#64748b">Safe</div>
            </div>
            <div style="background:rgba(0,10,25,0.8);border:1px solid rgba(0,212,255,0.12);border-radius:8px;padding:8px;text-align:center">
              <div style="font-size:1.1rem;font-weight:900;color:#fff;font-family:monospace" id="pwa-drivetime">2:14</div>
              <div style="font-size:0.6rem;color:#64748b">drive</div>
            </div>
          </div>

          <div style="background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.18);border-radius:8px;padding:8px;display:flex;align-items:center;gap:6px">
            <span style="font-size:1rem">🛡</span>
            <span style="font-size:0.7rem;color:#00ff88;font-family:monospace" id="pwa-sentinel-msg">Apex Sentinel: All clear — drive conditions good</span>
          </div>
        </div>

        <!-- JOBS -->
        <div class="pwa-tab-content" data-pwa="jobs">
          <div class="pwa-job-card">
            <div class="pjc-id">JOB-0041 · ACTIVE</div>
            <div class="pjc-title">Heathrow Zone C Delivery</div>
            <div class="pjc-loc">📍 Terminal 5, Heathrow Airport</div>
            <div style="font-size:0.7rem;color:#a78bfa;margin-bottom:8px;font-family:monospace">ETA: 14:32 · 18.4L fuel est · £29.07</div>
            <div class="pjc-actions">
              <div class="pjc-btn accept">📍 Navigate</div>
              <div class="pjc-btn view">📋 Details</div>
            </div>
          </div>
          <div class="pwa-job-card" style="opacity:0.6;border-color:rgba(100,116,139,0.2)">
            <div class="pjc-id">JOB-0044 · QUEUED</div>
            <div class="pjc-title">Return to Depot — Enfield</div>
            <div class="pjc-loc">📍 Enfield Industrial Estate</div>
            <div class="pjc-actions">
              <div class="pjc-btn view" style="flex:1">View Details</div>
            </div>
          </div>
        </div>

        <!-- SAFETY -->
        <div class="pwa-tab-content" data-pwa="safety">
          <div class="fatigue-meter">
            <div class="fm-label">FATIGUE MONITOR</div>
            <div class="fm-bar"><div class="fm-fill safe" style="width:42%" id="pwa-fatigue-bar"></div></div>
            <div class="fm-value">Session: 2h14m · Risk: LOW</div>
          </div>
          <div class="fatigue-meter">
            <div class="fm-label">EU HOURS TODAY</div>
            <div class="fm-bar"><div class="fm-fill caution" style="width:29%"></div></div>
            <div class="fm-value">2h14m / 9h daily limit · 6h46m remaining</div>
          </div>
          <div style="background:rgba(0,10,25,0.6);border:1px solid var(--border);border-radius:8px;padding:0.75rem;margin-top:0.5rem">
            <div style="font-size:0.65rem;color:#a78bfa;font-family:monospace;font-weight:700;margin-bottom:8px">SENTINEL AI — RECENT EVENTS</div>
            <div style="font-size:0.72rem;color:#94a3b8;line-height:1.8">
              <div>✅ 19:22 — Drive conditions: Clear</div>
              <div>⚠️ 19:18 — Speed variance: Moderate</div>
              <div>✅ 19:05 — Harsh event: None detected</div>
              <div>✅ 18:44 — Heading jitter: Normal</div>
            </div>
          </div>
        </div>

        <!-- INSPECTION -->
        <div class="pwa-tab-content" data-pwa="inspect">
          <div style="font-size:0.75rem;color:#a78bfa;font-family:monospace;margin-bottom:0.75rem;font-weight:700">VH-001 PRE-TRIP INSPECTION</div>
          <div class="inspection-list">
            <div class="insp-item"><span class="insp-name">Tyres &amp; Pressure</span><span class="insp-check ok">✅</span></div>
            <div class="insp-item"><span class="insp-name">Lights &amp; Indicators</span><span class="insp-check ok">✅</span></div>
            <div class="insp-item"><span class="insp-name">Brakes</span><span class="insp-check ok">✅</span></div>
            <div class="insp-item"><span class="insp-name">Mirrors &amp; Visibility</span><span class="insp-check ok">✅</span></div>
            <div class="insp-item"><span class="insp-name">Fuel Level</span><span class="insp-check ok">✅</span></div>
            <div class="insp-item"><span class="insp-name">Cargo Security</span><span class="insp-check warn">⚠️</span></div>
            <div class="insp-item"><span class="insp-name">Dashboard Warnings</span><span class="insp-check ok">✅</span></div>
          </div>
          <div style="margin-top:0.75rem;padding:0.5rem;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:6px;font-size:0.7rem;color:#f59e0b">⚠️ Cargo Security flagged — confirm load strapping before departure</div>
        </div>

        <!-- COMMS -->
        <div class="pwa-tab-content" data-pwa="comms">
          <div style="background:rgba(0,10,25,0.6);border:1px solid var(--border);border-radius:10px;padding:0.75rem;height:220px;overflow-y:auto;margin-bottom:0.5rem;display:flex;flex-direction:column;gap:6px" id="pwa-chat">
            <div style="align-self:flex-start;background:rgba(124,58,237,0.15);border:1px solid rgba(124,58,237,0.2);border-radius:8px 8px 8px 2px;padding:6px 10px;max-width:80%">
              <div style="font-size:0.6rem;color:#a78bfa;margin-bottom:2px">Fleet Control · 18:55</div>
              <div style="font-size:0.75rem;color:#e2e8f0">JOB-0041 assigned. ETA target 14:30. Safe driving.</div>
            </div>
            <div style="align-self:flex-end;background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.2);border-radius:8px 8px 2px 8px;padding:6px 10px;max-width:80%">
              <div style="font-size:0.6rem;color:#00d4ff;margin-bottom:2px">You · 19:00</div>
              <div style="font-size:0.75rem;color:#e2e8f0">Confirmed. En route now.</div>
            </div>
            <div style="align-self:flex-start;background:rgba(124,58,237,0.15);border:1px solid rgba(124,58,237,0.2);border-radius:8px 8px 8px 2px;padding:6px 10px;max-width:80%">
              <div style="font-size:0.6rem;color:#a78bfa;margin-bottom:2px">Fleet Control · 19:22</div>
              <div style="font-size:0.75rem;color:#e2e8f0">Slight delay at M25 J15. Re-routing issued via RouteMind AI.</div>
            </div>
          </div>
          <div style="display:flex;gap:6px">
            <input id="pwa-chat-input" placeholder="Message fleet..." style="flex:1;background:rgba(0,10,25,0.8);border:1px solid var(--border);border-radius:8px;padding:0.4rem 0.6rem;color:#fff;font-size:0.75rem;font-family:sans-serif;outline:none">
            <button onclick="sendPWAMessage()" style="padding:0.4rem 0.75rem;background:#a78bfa;border:none;border-radius:8px;color:#fff;font-size:0.75rem;font-weight:700;cursor:pointer">Send</button>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>`;
}

// ── Driver PWA nav button click ────────────────────────────────
document.addEventListener('click', e => {
  if (e.target.classList.contains('pwa-nav-btn')) {
    const tab = e.target.dataset.pwa;
    document.querySelectorAll('.pwa-nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.pwa-tab-content[data-pwa]').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    const content = document.querySelector(`.pwa-tab-content[data-pwa="${tab}"]`);
    if (content) content.classList.add('active');
  }
});

// ── Dispatch confirm action ────────────────────────────────────
function dispatchConfirm(driver) {
  const result = document.getElementById('dispatch-result');
  if (!result) return;
  const isOverride = driver !== 'M.Chen';
  result.style.display = 'block';
  result.innerHTML = `✅ JOB-0043 dispatched → ${driver}${isOverride ? ' [OVERRIDE logged to audit]' : ' [AI confirmed]'} · Status: ASSIGNED · ${new Date().toTimeString().slice(0, 8)}`;
}

// ── PWA chat ───────────────────────────────────────────────────
function sendPWAMessage() {
  const input = document.getElementById('pwa-chat-input');
  const chat = document.getElementById('pwa-chat');
  if (!input || !chat || !input.value.trim()) return;
  const msg = document.createElement('div');
  msg.style.cssText = 'align-self:flex-end;background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.2);border-radius:8px 8px 2px 8px;padding:6px 10px;max-width:80%';
  msg.innerHTML = `<div style="font-size:0.6rem;color:#00d4ff;margin-bottom:2px">You · ${new Date().toTimeString().slice(0,5)}</div><div style="font-size:0.75rem;color:#e2e8f0">${input.value.trim()}</div>`;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
  input.value = '';
  // Fleet reply after 1.5s
  setTimeout(() => {
    const reply = document.createElement('div');
    reply.style.cssText = 'align-self:flex-start;background:rgba(124,58,237,0.15);border:1px solid rgba(124,58,237,0.2);border-radius:8px 8px 8px 2px;padding:6px 10px;max-width:80%';
    reply.innerHTML = `<div style="font-size:0.6rem;color:#a78bfa;margin-bottom:2px">Fleet Control · ${new Date().toTimeString().slice(0,5)}</div><div style="font-size:0.75rem;color:#e2e8f0">Message received. Acknowledged.</div>`;
    chat.appendChild(reply);
    chat.scrollTop = chat.scrollHeight;
  }, 1500);
}

// ──────────────────────────────────────────────────────────────
// MODAL SIMULATIONS
// ──────────────────────────────────────────────────────────────
function startControlOSSims() {
  // Live telemetry in modal
  const feed = document.getElementById('cos-telemetry-feed');
  const aiFeed = document.getElementById('cos-ai-feed');
  const msgs = [
    'HEARTBEAT fleet-node-01 → 98.4% uptime',
    'TELEMETRY batch #4821 · 89 vehicles · 64 drivers',
    'AI_DECISION dispatch JOB-0043 → M.Chen score:91',
    'PAIRING validated APEX-F3A2B1C4 → London Fleet',
    'FEDERATION sync: 12/12 nodes healthy',
    'SAFETY alert VH-002 harsh braking event logged',
    'COMPLIANCE EU WTD alert K.Okafor 3h45m',
    'GOVERNANCE audit record #4821 appended',
    'TELEMETRY batch #4822 received OK',
    'DEPLOYMENT v2.4.1 all nodes confirmed',
  ];
  let mi = 0, ai2i = 0;
  function addTelLine() {
    if (!feed) return;
    const d = document.createElement('div');
    d.style.cssText = 'font-size:0.7rem;color:rgba(0,212,255,0.6);font-family:monospace;padding:2px 0;animation:feedIn 0.3s ease';
    d.textContent = `[${new Date().toTimeString().slice(0,8)}] ${msgs[mi++ % msgs.length]}`;
    feed.prepend(d);
    while (feed.children.length > 5) feed.lastChild.remove();
  }
  function addAILine() {
    if (!aiFeed) return;
    const d = aiDecisions[ai2i++ % aiDecisions.length];
    const el = document.createElement('div');
    el.className = 'feed-entry';
    el.innerHTML = `<span class="feed-time">${new Date().toTimeString().slice(0,8)}</span><span class="feed-module ${d.cls}">[${d.module}]</span><span class="feed-msg">${d.msg}</span>`;
    aiFeed.prepend(el);
    while (aiFeed.children.length > 6) aiFeed.lastChild.remove();
    const ctr = document.getElementById('cos-ai2');
    if (ctr) ctr.textContent = parseInt(ctr.textContent) + Math.floor(Math.random()*3)+1;
  }
  addTelLine(); addAILine();
  modalSimIntervals.push(setInterval(addTelLine, 1400));
  modalSimIntervals.push(setInterval(addAILine, 1800));
}

function startFleetOSSims() {
  // Animate vehicle speeds
  const vSpeeds = ['v1spd','v2spd','v3spd','v5spd','v7spd','v8spd'];
  const bases = [62,54,47,68,58,71];
  function updateSpeeds() {
    vSpeeds.forEach((id,i) => {
      const el = document.getElementById(id);
      if (el) el.textContent = (bases[i] + Math.floor(Math.random()*6)-3) + ' mph';
    });
    const ms = document.getElementById('fos-map-status');
    const statuses = [
      '⚡ AI: All routes optimal',
      '🔄 RouteMind: Rerouting VH-005',
      '⚠️ Sentinel: Speed advisory VH-001',
      '✅ AI: JOB-0041 on track',
    ];
    if (ms) ms.textContent = statuses[Math.floor(Math.random()*statuses.length)];
  }
  modalSimIntervals.push(setInterval(updateSpeeds, 2000));
}

function startDriverPWASims() {
  // Clock
  function updateClock() {
    const el = document.getElementById('pwa-time');
    if (el) el.textContent = new Date().toTimeString().slice(0,5);
  }
  updateClock();
  modalSimIntervals.push(setInterval(updateClock, 1000));

  // Speed flicker
  const navInstructions = [
    '↑ Continue on M1 Northbound',
    '↗ Take exit 14 in 800m',
    '→ Turn right onto A41',
    '↑ Keep left on M25',
    '↑ Continue — clear road ahead',
  ];
  let navIdx = 0;
  function updateNav() {
    const speed = document.getElementById('pwa-speed');
    const sentinel = document.getElementById('pwa-sentinel-msg');
    const nav = document.getElementById('pwa-nav-instruction');
    const dist = document.getElementById('pwa-nav-dist');
    const fatigue = document.getElementById('pwa-fatigue-bar');
    if (speed) speed.textContent = (58 + Math.floor(Math.random()*14)).toString();
    const sentinelMsgs = [
      'Apex Sentinel: All clear — drive conditions good',
      'Apex Sentinel: Speed variance normal',
      'Apex Sentinel: Junction ahead — reduce speed',
      'Apex Sentinel: All clear — fatigue LOW',
    ];
    if (sentinel) sentinel.textContent = sentinelMsgs[Math.floor(Math.random()*sentinelMsgs.length)];
    if (nav) nav.textContent = navInstructions[navIdx++ % navInstructions.length];
    const km = (Math.random()*3+0.5).toFixed(1);
    if (dist) dist.textContent = `In ${km} km · ETA 14:${Math.floor(Math.random()*10+28)}`;
    if (fatigue) {
      const pct = 35 + Math.floor(Math.random()*15);
      fatigue.style.width = pct + '%';
    }
  }
  modalSimIntervals.push(setInterval(updateNav, 2500));
}

// ── Intersection observer for section animations ───────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.layer, .demo-card, .ai-module, .sec-card, .vertical-card, .wf-step, .ent-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ── Expose globals ─────────────────────────────────────────────
window.openModal = openModal;
window.closeModal = closeModal;
window.scrollToSection = scrollToSection;
window.dispatchConfirm = dispatchConfirm;
window.sendPWAMessage = sendPWAMessage;
