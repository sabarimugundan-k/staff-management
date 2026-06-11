// ============================
// GREEN ERA RECYCLERS - BD MODULE
// ============================
const BD = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  bdUsers: [
    { id: 'BD001', name: 'Sarah Mitchell', email: 'sarah@greenrecyclers.com', password: 'Sarah@123', role: 'BD Executive', region: 'North' },
    { id: 'BD002', name: 'James Rodriguez', email: 'james@greenrecyclers.com', password: 'James@123', role: 'BD Executive', region: 'South' },
    { id: 'BD003', name: 'Emily Chen', email: 'emily@greenrecyclers.com', password: 'Emily@123', role: 'BD Executive', region: 'East' },
    { id: 'BD004', name: 'Michael Thompson', email: 'michael@greenrecyclers.com', password: 'Michael@123', role: 'BD Executive', region: 'West' },
    { id: 'BD005', name: 'Jessica Patel', email: 'jessica@greenrecyclers.com', password: 'Jessica@123', role: 'BD Executive', region: 'Central' },
    { id: 'BD006', name: 'Daniel Kim', email: 'daniel@greenrecyclers.com', password: 'Daniel@123', role: 'BD Executive', region: 'North-East' },
    { id: 'BD007', name: 'Amanda Foster', email: 'amanda@greenrecyclers.com', password: 'Amanda@123', role: 'BD Executive', region: 'South-East' },
    { id: 'BD008', name: 'Ryan O\'Brien', email: 'ryan@greenrecyclers.com', password: 'Ryan@123', role: 'BD Executive', region: 'North-West' },
  ],

  workflowStages: [
    'Lead Created', 'Customer Contacted', 'Site Visit Scheduled', 'Site Visit Completed',
    'Material Assessment', 'Material Qualified', 'Proposal Created', 'Negotiation',
    'Deal Closed', 'Contract Generated', 'Forwarded To OSCM'
  ],

  loadLeads() {
    const key = 'bd_leads_' + BD.currentUser.id;
    const stored = localStorage.getItem(key);
    if (stored) { BD.leads = JSON.parse(stored); return; }
    BD.seedDemoData();
  },

  saveLeads() {
    const key = 'bd_leads_' + BD.currentUser.id;
    localStorage.setItem(key, JSON.stringify(BD.leads));
  },

  seedDemoData() {
    const user = BD.currentUser;
    if (!user) return;
    BD.leads = [
      {
        id: 'LD-1001', customerName: 'Acme Corp', company: 'Acme Corporation', contact: '+1 555-2001', email: 'contact@acme.com',
        address: '123 Industrial Blvd, North District', source: 'Website', status: 'Deal Closed', created: '2026-01-15',
        stage: 'Deal Closed', siteVisitDate: '2026-01-28', notes: 'Large e-waste recycling contract. 3 year agreement.',
        material: { category: 'E-Waste', deviceType: 'Mixed Electronics', qty: 5000, estWeight: 25000, refurbPct: 35, reusePct: 20, scrapPct: 45 },
        proposal: { num: 'PROP-2026-001', date: '2026-02-10', estValue: 285000, status: 'Accepted', notes: 'Standard recycling terms. 3-year contract.' },
        contract: { num: 'CT-2026-001', date: '2026-03-01', value: 285000, signed: '2026-03-15', forwardedToOSCM: true },
        kpiValue: 285000,
      },
      {
        id: 'LD-1002', customerName: 'GreenTech Solutions', company: 'GreenTech Solutions Inc.', contact: '+1 555-2002', email: 'info@greentech.io',
        address: '456 Innovation Way, Tech Park', source: 'Referral', status: 'Negotiation', created: '2026-02-20',
        stage: 'Negotiation', siteVisitDate: '2026-03-05', notes: 'Battery recycling and refurbishment. High-value materials.',
        material: { category: 'Batteries', deviceType: 'Li-ion Batteries', qty: 2000, estWeight: 8000, refurbPct: 15, reusePct: 60, scrapPct: 25 },
        proposal: { num: 'PROP-2026-003', date: '2026-03-20', estValue: 195000, status: 'Under Review', notes: 'Preliminary proposal under client review.' },
        contract: null,
        kpiValue: 195000,
      },
      {
        id: 'LD-1003', customerName: 'City Municipal Corp', company: 'City Municipal Corporation', contact: '+1 555-2003', email: 'procurement@citymuni.gov',
        address: '789 Civic Center, Downtown', source: 'Tender', status: 'Proposal Created', created: '2026-03-10',
        stage: 'Proposal Created', siteVisitDate: '2026-03-22', notes: 'Municipal waste management contract. Large volume.',
        material: { category: 'Mixed Waste', deviceType: 'Household Recyclables', qty: 15000, estWeight: 75000, refurbPct: 10, reusePct: 15, scrapPct: 75 },
        proposal: { num: 'PROP-2026-005', date: '2026-04-01', estValue: 520000, status: 'Submitted', notes: 'Proposal submitted for municipal tender.' },
        contract: null,
        kpiValue: 520000,
      },
      {
        id: 'LD-1004', customerName: 'EcoFriendly Ltd', company: 'EcoFriendly Ltd', contact: '+1 555-2004', email: 'hello@ecofriendly.com',
        address: '12 Green Street, Eco Park', source: 'Website', status: 'Lead Created', created: '2026-04-05',
        stage: 'Lead Created', siteVisitDate: null, notes: 'New inquiry about recycling services for office waste.',
        material: null, proposal: null, contract: null, kpiValue: 0,
      },
      {
        id: 'LD-1005', customerName: 'SteelWorks Industries', company: 'SteelWorks Industries', contact: '+1 555-2005', email: 'supply@steelworks.com',
        address: '500 Factory Road, Industrial Zone', source: 'Partner Referral', status: 'Site Visit Completed', created: '2026-04-12',
        stage: 'Site Visit Completed', siteVisitDate: '2026-04-25', notes: 'Scrap metal recycling. High volume potential.',
        material: { category: 'Metals', deviceType: 'Mixed Scrap Metal', qty: 8000, estWeight: 120000, refurbPct: 5, reusePct: 10, scrapPct: 85 },
        proposal: null, contract: null, kpiValue: 0,
      },
      {
        id: 'LD-1006', customerName: 'Hospitality Group', company: 'Hospitality Group International', contact: '+1 555-2006', email: 'ops@hgi.com',
        address: '88 Resort Avenue, Beachfront', source: 'Conference', status: 'Lead Created', created: '2026-05-01',
        stage: 'Lead Created', siteVisitDate: null, notes: 'Hotel chain looking for comprehensive recycling program across 12 properties.',
        material: null, proposal: null, contract: null, kpiValue: 0,
      },
      {
        id: 'LD-1007', customerName: 'TechDispose Inc.', company: 'TechDispose Inc.', contact: '+1 555-2007', email: 'sales@techdispose.com',
        address: '200 Electronics Ave, Silicon Valley', source: 'Website', status: 'Material Assessment', created: '2026-05-15',
        stage: 'Material Assessment', siteVisitDate: '2026-05-28', notes: 'IT asset disposition partner. Regular monthly volume.',
        material: { category: 'E-Waste', deviceType: 'Servers & IT Equipment', qty: 3000, estWeight: 18000, refurbPct: 45, reusePct: 25, scrapPct: 30 },
        proposal: null, contract: null, kpiValue: 0,
      },
      {
        id: 'LD-1008', customerName: 'GreenBuild Construction', company: 'GreenBuild Construction Co.', contact: '+1 555-2008', email: 'procurement@greenbuild.com',
        address: '55 Builder Lane, Construction Hub', source: 'Partner Referral', status: 'Customer Contacted', created: '2026-05-20',
        stage: 'Customer Contacted', siteVisitDate: null, notes: 'Construction waste recycling. C&D materials.',
        material: null, proposal: null, contract: null, kpiValue: 0,
      },
    ];

    // Filter leads so each demo user gets a subset (but actually each sees their own)
    // We'll assign leads by index so each user gets different ones
    const idx = BD.bdUsers.findIndex(u => u.id === user.id);
    BD.leads = BD.leads.slice(0, 3 + (idx % 3)).map((l, i) => ({
      ...l,
      id: 'LD-' + (1001 + i + idx * 100),
      customerName: l.customerName + (idx > 0 ? ' ' + String.fromCharCode(65 + idx) : ''),
      kpiValue: l.kpiValue,
    }));
    BD.saveLeads();
  },

  getKPI() {
    const leads = BD.leads;
    const generated = leads.length;
    const siteVisits = leads.filter(l => l.stage === 'Site Visit Completed' || l.workflowStageIndex?.() >= 4).length;
    // We need to compute workflowStageIndex
    const leadsWithStage = leads.map(l => ({ ...l, stageIdx: BD.workflowStages.indexOf(l.stage) }));
    const visits = leadsWithStage.filter(l => l.stageIdx >= 3).length;
    const proposals = leadsWithStage.filter(l => l.stageIdx >= 6).length;
    const closed = leadsWithStage.filter(l => l.stageIdx >= 8).length;
    const totalValue = leadsWithStage.filter(l => l.contract).reduce((s, l) => s + (l.contract?.value || 0), 0);
    const convRate = generated > 0 ? Math.round((closed / generated) * 100) : 0;
    return { generated, siteVisits: visits, proposals, closed, contractValue: totalValue, conversionRate: convRate };
  },

  // ================================
  // AUTH
  // ================================
  auth: {
    login(email, password) {
      const user = BD.bdUsers.find(u => u.email === email && u.password === password);
      if (user) {
        sessionStorage.setItem('bd_session', JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role, region: user.region }));
        BD.currentUser = user;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('bd_session'); BD.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('bd_session'); return s ? JSON.parse(s) : null; },
    isLoggedIn() { return sessionStorage.getItem('bd_session') !== null; },
  },

  // ================================
  // NOTIFICATIONS
  // ================================
  notify: {
    toast(type, title, message) {
      const container = document.getElementById('notifContainer') || (() => { const c = document.createElement('div'); c.id = 'notifContainer'; c.className = 'notif-container'; document.body.appendChild(c); return c; })();
      const icons = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };
      const toast = document.createElement('div');
      toast.className = `notif-toast ${type}`;
      toast.innerHTML = `<span class="notif-icon">${icons[type]}</span><div class="notif-text"><h4>${title}</h4><p>${message}</p></div><button class="notif-close" onclick="this.parentElement.remove()">&times;</button>`;
      container.appendChild(toast);
      setTimeout(() => { if (toast.parentElement) { toast.style.animation = 'slideOut 0.3s ease'; setTimeout(() => toast.remove(), 300); } }, 4000);
    },
    success(m) { this.toast('success', 'Success', m); },
    error(m) { this.toast('error', 'Error', m); },
    warning(m) { this.toast('warning', 'Warning', m); },
    info(m) { this.toast('info', 'Info', m); },
  },

  // ================================
  // CHARTS
  // ================================
  charts: {
    instances: {},
    destroy(id) { if (this.instances[id]) { this.instances[id].destroy(); delete this.instances[id]; } },
    create(ctx, config) { this.destroy(ctx.canvas.id); this.instances[ctx.canvas.id] = new Chart(ctx, config); return this.instances[ctx.canvas.id]; },
    colors: { green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', orange: '#ea580c', gray: '#9ca3af',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)', purpleBg: 'rgba(124,58,237,0.1)' },
  },

  // ================================
  // WORKFLOW HELPERS
  // ================================
  getStageIndex(lead) {
    return BD.workflowStages.indexOf(lead.stage);
  },

  getStageClass(stage) {
    const idx = BD.workflowStages.indexOf(stage);
    if (idx >= 9) return 'status-approved';
    if (idx >= 7) return 'status-pending';
    if (idx >= 4) return 'status-active';
    if (idx >= 1) return 'status-inactive';
    return 'status-inactive';
  },

  advanceStage(leadId) {
    const lead = BD.leads.find(l => l.id === leadId);
    if (!lead) return;
    const idx = BD.workflowStages.indexOf(lead.stage);
    if (idx < BD.workflowStages.length - 1) {
      const next = BD.workflowStages[idx + 1];
      lead.stage = next;
      lead.status = next;
      if (next === 'Site Visit Scheduled') lead.siteVisitDate = new Date(Date.now() + 7*86400000).toISOString().split('T')[0];
      BD.saveLeads();
      BD.notify.success(`Lead ${leadId} advanced to: ${next}`);
      BD.renderCurrentPage();
    }
  },

  // ================================
  // NAVIGATION
  // ================================
  navigate(page) {
    BD.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') BD.renderDashboard();
    else if (page === 'leads') BD.renderLeads();
    else if (page === 'proposals') BD.renderProposals();
    else if (page === 'contracts') BD.renderContracts();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },

  renderCurrentPage() {
    BD.navigate(BD.currentPage);
  },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const kpi = BD.getKPI();
    document.getElementById('bdMyLeads').textContent = kpi.generated;
    document.getElementById('bdSiteVisits').textContent = kpi.siteVisits;
    document.getElementById('bdProposalsSent').textContent = kpi.proposals;
    document.getElementById('bdDealsClosed').textContent = kpi.closed;
    document.getElementById('bdConversionRate').textContent = kpi.conversionRate + '%';
    document.getElementById('bdContractValue').textContent = '$' + kpi.contractValue.toLocaleString();

    // KPI Progress bars
    const kpiTargets = { generated: 20, siteVisits: 12, proposals: 10, closed: 6, contractValue: 500000 };
    const renderKpiBar = (id, label, value, target, unit, color) => {
      const el = document.getElementById(id);
      if (!el) return;
      const pct = Math.min(Math.round((value / target) * 100), 100);
      const barClass = pct < 40 ? 'danger' : pct < 70 ? 'warning' : '';
      el.innerHTML = `<div class="flex-between"><span style="font-size:13px;font-weight:500">${label}</span><span style="font-size:13px;font-weight:600">${value}${unit} / ${target}${unit}</span></div>
        <div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${pct}%"></div></div>
        <div class="kpi-progress-labels"><span>${pct}% achieved</span><span>${target - value > 0 ? (target - value) + ' remaining' : 'Target met!'}</span></div>`;
    };
    renderKpiBar('kpiLeadsGen', 'Leads Generated', kpi.generated, kpiTargets.generated, '', '#0d7a3e');
    renderKpiBar('kpiSiteVisits', 'Site Visits', kpi.siteVisits, kpiTargets.siteVisits, '', '#2563eb');
    renderKpiBar('kpiProposals', 'Proposals Sent', kpi.proposals, kpiTargets.proposals, '', '#7c3aed');
    renderKpiBar('kpiDealsClosed', 'Deals Closed', kpi.closed, kpiTargets.closed, '', '#f59e0b');
    renderKpiBar('kpiContractVal', 'Contract Value', Math.round(kpi.contractValue / 1000), Math.round(kpiTargets.contractValue / 1000), 'K', '#dc2626');

    // Workflow pipeline summary
    const pipeline = document.getElementById('bdPipelineSummary');
    if (pipeline) {
      const stages = BD.workflowStages;
      pipeline.innerHTML = stages.map((s, i) => {
        const count = BD.leads.filter(l => BD.workflowStages.indexOf(l.stage) === i).length;
        const isActive = BD.leads.some(l => BD.workflowStages.indexOf(l.stage) === i);
        return `<div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--gray-50)">
          <div style="width:28px;height:28px;border-radius:50%;background:${isActive ? '#0d7a3e' : '#e5e7eb'};color:${isActive ? 'white' : '#9ca3af'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${i+1}</div>
          <div style="flex:1"><strong style="font-size:13px">${s}</strong></div>
          <div style="background:${isActive ? '#e8f5ee' : '#f3f4f6'};padding:2px 12px;border-radius:12px;font-size:13px;font-weight:600;color:${isActive ? '#0d7a3e' : '#9ca3af'}">${count}</div>
        </div>`;
      }).join('');
    }

    // Recent leads
    const recent = document.getElementById('bdRecentLeads');
    if (recent) {
      recent.innerHTML = BD.leads.slice(0, 5).map(l => {
        const stageIdx = BD.getStageIndex(l);
        return `<div class="flex" style="gap:12px;padding:10px 0;border-bottom:1px solid var(--gray-50);align-items:center">
          <div style="width:10px;height:10px;border-radius:50%;background:${stageIdx >= 8 ? '#16a34a' : stageIdx >= 4 ? '#f59e0b' : '#9ca3af'};flex-shrink:0"></div>
          <div style="flex:1"><strong style="font-size:14px">${l.customerName}</strong><br><span style="font-size:12px;color:var(--gray-500)">${l.company} · ${l.stage}</span></div>
          <div style="text-align:right"><span class="status-badge ${BD.getStageClass(l.stage)}" style="font-size:11px">${l.stage}</span></div>
        </div>`;
      }).join('');
    }

    BD.initDashboardCharts();
  },

  initDashboardCharts() {
    const cc = BD.charts.colors;
    const kpi = BD.getKPI();
    const stageNames = ['Leads', 'Visits', 'Proposals', 'Closed'];

    // KPI Radar
    const radarCtx = document.getElementById('bdKpiRadarChart');
    if (radarCtx) {
      const maxVals = [20, 12, 10, 6];
      BD.charts.create(radarCtx, {
        type: 'radar', data: {
          labels: stageNames,
          datasets: [{
            label: 'My KPI Achievement',
            data: [
              Math.round((kpi.generated / maxVals[0]) * 100),
              Math.round((kpi.siteVisits / maxVals[1]) * 100),
              Math.round((kpi.proposals / maxVals[2]) * 100),
              Math.round((kpi.closed / maxVals[3]) * 100),
            ],
            backgroundColor: 'rgba(13,122,62,0.1)',
            borderColor: cc.green,
            pointBackgroundColor: cc.green,
            pointRadius: 5,
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 100, ticks: { stepSize: 20, callback: v => v + '%' } } },
          plugins: { legend: { display: false } } }
      });
    }

    // Lead Source Breakdown
    const sourceCtx = document.getElementById('bdLeadSourceChart');
    if (sourceCtx) {
      const sources = {};
      BD.leads.forEach(l => { sources[l.source] = (sources[l.source] || 0) + 1; });
      const labels = Object.keys(sources);
      const data = Object.values(sources);
      const colors = [cc.green, cc.blue, cc.yellow, cc.purple, cc.cyan, cc.orange];
      BD.charts.create(sourceCtx, {
        type: 'doughnut', data: { labels, datasets: [{ data, backgroundColor: colors.slice(0, labels.length), borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Monthly Trend
    const trendCtx = document.getElementById('bdTrendChart');
    if (trendCtx) {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const leadsByMonth = months.map(m => BD.leads.filter(l => l.created && l.created.startsWith('2026-')).filter(l => {
        const mo = parseInt(l.created.split('-')[1]);
        return months.indexOf(m) + 1 === mo;
      }).length);
      BD.charts.create(trendCtx, {
        type: 'bar', data: {
          labels: months,
          datasets: [{ label: 'Leads Created', data: leadsByMonth, backgroundColor: cc.green, borderRadius: 4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
      });
    }
  },

  // ================================
  // LEADS MANAGEMENT
  // ================================
  renderLeads() {
    const table = document.getElementById('bdLeadsTableBody');
    if (!table) return;
    table.innerHTML = BD.leads.map(l => {
      const stageIdx = BD.getStageIndex(l);
      return `<tr>
        <td><strong>${l.id}</strong></td>
        <td><strong>${l.customerName}</strong><br><span style="font-size:12px;color:var(--gray-500)">${l.company}</span></td>
        <td>${l.contact}<br><span style="font-size:12px;color:var(--gray-400)">${l.email}</span></td>
        <td>${l.source}</td>
        <td><span class="status-badge ${BD.getStageClass(l.stage)}">${l.stage}</span></td>
        <td>${l.created}</td>
        <td><div class="action-btns">
          <button class="action-btn view" onclick="BD.viewLead('${l.id}')" title="View">🔍</button>
          ${stageIdx < BD.workflowStages.length - 1 ? `<button class="action-btn edit" onclick="BD.advanceStage('${l.id}')" title="Advance">→</button>` : ''}
          <button class="action-btn delete" onclick="BD.deleteLead('${l.id}')" title="Delete">✕</button>
        </div></td>
      </tr>`;
    }).join('');
    document.getElementById('bdLeadsCount').textContent = BD.leads.length;
    BD.updateBadges();
  },

  viewLead(id) {
    const l = BD.leads.find(lead => lead.id === id);
    if (!l) return;
    const modal = document.getElementById('leadModal');
    if (!modal) return;
    const stageIdx = BD.getStageIndex(l);
    const stages = BD.workflowStages;

    document.getElementById('leadModalTitle').textContent = `Lead: ${l.id} - ${l.customerName}`;
    document.getElementById('leadModalBody').innerHTML = `
      <div style="margin-bottom:24px">
        <div class="flex-between" style="margin-bottom:8px"><strong style="font-size:14px">Workflow Progress</strong><span class="status-badge ${BD.getStageClass(l.stage)}">${l.stage}</span></div>
        <div style="display:flex;gap:4px;flex-wrap:wrap">${stages.map((s, i) => `
          <div style="flex:1;min-width:60px;text-align:center;padding:6px 4px;border-radius:6px;font-size:10px;font-weight:600;background:${i <= stageIdx ? '#0d7a3e' : '#e5e7eb'};color:${i <= stageIdx ? 'white' : '#9ca3af'}">${s.substring(0, 8)}${s.length > 8 ? '…' : ''}</div>
        `).join('')}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📋 Customer Details</h4>
          <div style="font-size:13px"><div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Customer:</span><strong>${l.customerName}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Company:</span><strong>${l.company}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Contact:</span><strong>${l.contact}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Email:</span><strong>${l.email}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Address:</span><strong>${l.address}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Source:</span><strong>${l.source}</strong></div></div>
        </div>
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📅 Site Visit</h4>
          <div style="font-size:13px">
            <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Date:</span><strong>${l.siteVisitDate || 'Not scheduled'}</strong></div>
            <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Notes:</span><strong>${l.notes || 'No notes'}</strong></div>
          </div>
          <h4 style="font-size:14px;font-weight:700;margin:16px 0 12px">📝 Notes</h4>
          <p style="font-size:13px;color:var(--gray-600);background:var(--gray-50);padding:12px;border-radius:8px">${l.notes || 'No notes added yet.'}</p>
        </div>
      </div>
      ${l.material ? `<div class="info-card" style="padding:16px;margin-bottom:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">🔬 Material Assessment</h4>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-size:13px">
          <div><span style="color:var(--gray-500)">Category:</span><br><strong>${l.material.category}</strong></div>
          <div><span style="color:var(--gray-500)">Device Type:</span><br><strong>${l.material.deviceType}</strong></div>
          <div><span style="color:var(--gray-500)">Quantity:</span><br><strong>${l.material.qty.toLocaleString()} units</strong></div>
          <div><span style="color:var(--gray-500)">Est. Weight:</span><br><strong>${l.material.estWeight.toLocaleString()} kg</strong></div>
          <div><span style="color:var(--gray-500)">Refurbishable:</span><br><strong style="color:var(--success)">${l.material.refurbPct}%</strong></div>
          <div><span style="color:var(--gray-500)">Reusable:</span><br><strong style="color:var(--info)">${l.material.reusePct}%</strong></div>
          <div><span style="color:var(--gray-500)">Scrap:</span><br><strong style="color:var(--gray-500)">${l.material.scrapPct}%</strong></div>
        </div>
        <div style="margin-top:12px">
          <div class="flex-between" style="font-size:12px"><span>Refurbishable</span><span>${l.material.refurbPct}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill" style="width:${l.material.refurbPct}%;background:var(--success)"></div></div>
          <div class="flex-between" style="font-size:12px;margin-top:4px"><span>Reusable</span><span>${l.material.reusePct}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill" style="width:${l.material.reusePct}%;background:var(--info)"></div></div>
          <div class="flex-between" style="font-size:12px;margin-top:4px"><span>Scrap</span><span>${l.material.scrapPct}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill" style="width:${l.material.scrapPct}%;background:var(--gray-400)"></div></div>
        </div>
      </div>` : ''}
      ${l.proposal ? `<div class="info-card" style="padding:16px;margin-bottom:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📄 Proposal</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
          <div><span style="color:var(--gray-500)">Number:</span><br><strong>${l.proposal.num}</strong></div>
          <div><span style="color:var(--gray-500)">Date:</span><br><strong>${l.proposal.date}</strong></div>
          <div><span style="color:var(--gray-500)">Est. Value:</span><br><strong style="color:var(--success)">$${l.proposal.estValue.toLocaleString()}</strong></div>
          <div><span style="color:var(--gray-500)">Status:</span><br><span class="status-badge ${l.proposal.status === 'Accepted' ? 'status-approved' : 'status-pending'}">${l.proposal.status}</span></div>
        </div>
        <p style="font-size:13px;color:var(--gray-600);margin-top:8px;background:var(--gray-50);padding:12px;border-radius:8px">${l.proposal.notes}</p>
      </div>` : ''}
      ${l.contract ? `<div class="info-card" style="padding:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📝 Contract ${l.contract.forwardedToOSCM ? '✅ Forwarded to OSCM' : ''}</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
          <div><span style="color:var(--gray-500)">Contract #:</span><br><strong>${l.contract.num}</strong></div>
          <div><span style="color:var(--gray-500)">Date:</span><br><strong>${l.contract.date}</strong></div>
          <div><span style="color:var(--gray-500)">Value:</span><br><strong style="color:var(--success)">$${l.contract.value.toLocaleString()}</strong></div>
          <div><span style="color:var(--gray-500)">Signed:</span><br><strong>${l.contract.signed}</strong></div>
        </div>
      </div>` : ''}
    `;
    modal.classList.add('open');
  },

  closeLeadModal() { document.getElementById('leadModal')?.classList.remove('open'); },

  openCreateLeadModal() {
    const modal = document.getElementById('createLeadModal');
    if (!modal) return;
    document.getElementById('createLeadForm').reset();
    document.getElementById('leadFormTitle').textContent = 'Create New Lead';
    modal.classList.add('open');
  },

  closeCreateLeadModal() { document.getElementById('createLeadModal')?.classList.remove('open'); },

  saveNewLead() {
    const g = id => document.getElementById(id)?.value?.trim();
    const customerName = g('newLeadName');
    const company = g('newLeadCompany');
    const contact = g('newLeadPhone');
    const email = g('newLeadEmail');
    const address = g('newLeadAddress');
    const source = g('newLeadSource');

    if (!customerName || !company || !contact) { BD.notify.error('Customer Name, Company, and Contact are required'); return; }

    const lastId = BD.leads.length > 0 ? parseInt(BD.leads[BD.leads.length - 1].id.split('-')[1]) : 1000;
    const newLead = {
      id: 'LD-' + (lastId + 1),
      customerName, company, contact, email, address, source,
      status: 'Lead Created', created: new Date().toISOString().split('T')[0],
      stage: 'Lead Created', siteVisitDate: null, notes: '',
      material: null, proposal: null, contract: null, kpiValue: 0,
    };
    BD.leads.push(newLead);
    BD.saveLeads();
    BD.closeCreateLeadModal();
    BD.notify.success(`Lead ${newLead.id} created for ${customerName}`);
    BD.renderCurrentPage();
  },

  editLeadMaterial(leadId) {
    const l = BD.leads.find(lead => lead.id === leadId);
    if (!l) return;
    const modal = document.getElementById('materialModal');
    if (!modal) return;
    document.getElementById('matLeadId').value = leadId;
    document.getElementById('matCategory').value = l.material?.category || '';
    document.getElementById('matDeviceType').value = l.material?.deviceType || '';
    document.getElementById('matQty').value = l.material?.qty || '';
    document.getElementById('matWeight').value = l.material?.estWeight || '';
    document.getElementById('matRefurbPct').value = l.material?.refurbPct || '';
    document.getElementById('matReusePct').value = l.material?.reusePct || '';
    document.getElementById('matScrapPct').value = l.material?.scrapPct || '';
    document.getElementById('matModalTitle').textContent = `Material Assessment - ${leadId}`;
    modal.classList.add('open');
  },

  closeMaterialModal() { document.getElementById('materialModal')?.classList.remove('open'); },

  saveMaterial() {
    const leadId = document.getElementById('matLeadId').value;
    const l = BD.leads.find(lead => lead.id === leadId);
    if (!l) return;
    const category = document.getElementById('matCategory').value;
    const deviceType = document.getElementById('matDeviceType').value.trim();
    const qty = parseInt(document.getElementById('matQty').value) || 0;
    const estWeight = parseInt(document.getElementById('matWeight').value) || 0;
    const refurbPct = parseInt(document.getElementById('matRefurbPct').value) || 0;
    const reusePct = parseInt(document.getElementById('matReusePct').value) || 0;
    const scrapPct = parseInt(document.getElementById('matScrapPct').value) || 0;
    if (!category || !deviceType || qty === 0) { BD.notify.error('Category, Device Type, and Quantity are required'); return; }
    l.material = { category, deviceType, qty, estWeight, refurbPct, reusePct, scrapPct };
    if (BD.getStageIndex(l) < 4) { l.stage = 'Material Assessment'; l.status = 'Material Assessment'; }
    BD.saveLeads();
    BD.closeMaterialModal();
    BD.notify.success('Material assessment saved');
    BD.renderCurrentPage();
  },

  editLeadProposal(leadId) {
    const l = BD.leads.find(lead => lead.id === leadId);
    if (!l) return;
    const modal = document.getElementById('proposalModal');
    if (!modal) return;
    document.getElementById('propLeadId').value = leadId;
    document.getElementById('propNum').value = l.proposal?.num || 'PROP-2026-' + String(BD.leads.length + 1).padStart(3, '0');
    document.getElementById('propDate').value = l.proposal?.date || new Date().toISOString().split('T')[0];
    document.getElementById('propValue').value = l.proposal?.estValue || '';
    document.getElementById('propStatus').value = l.proposal?.status || 'Draft';
    document.getElementById('propNotes').value = l.proposal?.notes || '';
    document.getElementById('propModalTitle').textContent = `Proposal - ${leadId}`;
    modal.classList.add('open');
  },

  closeProposalModal() { document.getElementById('proposalModal')?.classList.remove('open'); },

  saveProposal() {
    const leadId = document.getElementById('propLeadId').value;
    const l = BD.leads.find(lead => lead.id === leadId);
    if (!l) return;
    const num = document.getElementById('propNum').value.trim();
    const date = document.getElementById('propDate').value;
    const estValue = parseInt(document.getElementById('propValue').value) || 0;
    const status = document.getElementById('propStatus').value;
    const notes = document.getElementById('propNotes').value.trim();
    if (!num || estValue === 0) { BD.notify.error('Proposal number and value are required'); return; }
    l.proposal = { num, date, estValue, status, notes };
    l.kpiValue = estValue;
    if (BD.getStageIndex(l) < 6) { l.stage = 'Proposal Created'; l.status = 'Proposal Created'; }
    BD.saveLeads();
    BD.closeProposalModal();
    BD.notify.success('Proposal saved');
    BD.renderCurrentPage();
  },

  deleteLead(id) {
    if (!confirm('Delete this lead permanently?')) return;
    BD.leads = BD.leads.filter(l => l.id !== id);
    BD.saveLeads();
    BD.notify.success('Lead deleted');
    BD.renderCurrentPage();
    BD.updateBadges();
  },

  // ================================
  // PROPOSALS
  // ================================
  renderProposals() {
    const table = document.getElementById('bdProposalsTableBody');
    if (!table) return;
    const proposals = BD.leads.filter(l => l.proposal);
    table.innerHTML = proposals.map(l => `<tr>
      <td><strong>${l.proposal.num}</strong></td>
      <td>${l.customerName}<br><span style="font-size:12px;color:var(--gray-500)">${l.company}</span></td>
      <td>${l.proposal.date}</td>
      <td><strong>$${l.proposal.estValue.toLocaleString()}</strong></td>
      <td><span class="status-badge ${l.proposal.status === 'Accepted' ? 'status-approved' : (l.proposal.status === 'Submitted' ? 'status-pending' : 'status-inactive')}">${l.proposal.status}</span></td>
      <td>${l.proposal.notes.substring(0, 40)}${l.proposal.notes.length > 40 ? '...' : ''}</td>
      <td><button class="btn btn-primary btn-xs" onclick="BD.viewLead('${l.id}')">View</button></td>
    </tr>`).join('');
    document.getElementById('bdProposalsCount').textContent = proposals.length;
    BD.updateBadges();
  },

  // ================================
  // CONTRACTS
  // ================================
  renderContracts() {
    const table = document.getElementById('bdContractsTableBody');
    if (!table) return;
    const contracts = BD.leads.filter(l => l.contract);
    table.innerHTML = contracts.map(l => `<tr>
      <td><strong>${l.contract.num}</strong></td>
      <td>${l.customerName}<br><span style="font-size:12px;color:var(--gray-500)">${l.company}</span></td>
      <td>${l.contract.date}</td>
      <td><strong style="color:var(--success)">$${l.contract.value.toLocaleString()}</strong></td>
      <td>${l.contract.signed}</td>
      <td><span class="status-badge ${l.contract.forwardedToOSCM ? 'status-approved' : 'status-pending'}">${l.contract.forwardedToOSCM ? 'Forwarded' : 'Pending'}</span></td>
      <td><button class="btn btn-primary btn-xs" onclick="BD.viewLead('${l.id}')">View</button>
      ${!l.contract.forwardedToOSCM ? `<button class="btn btn-success btn-xs" onclick="BD.forwardToOSCM('${l.id}')">Forward</button>` : ''}
    </td>
    </tr>`).join('');
    document.getElementById('bdContractsCount').textContent = contracts.length;
    BD.updateBadges();
  },

  forwardToOSCM(leadId) {
    const l = BD.leads.find(lead => lead.id === leadId);
    if (!l || !l.contract) return;
    l.contract.forwardedToOSCM = true;
    l.stage = 'Forwarded To OSCM';
    l.status = 'Forwarded To OSCM';
    BD.saveLeads();

    try {
      const existing = JSON.parse(localStorage.getItem('ger_oscm_batches') || '[]');
      const maxNum = existing.reduce((max, b) => {
        const num = parseInt(b.id.replace('BCH-', '')) || 0;
        return num > max ? num : max;
      }, 1000);
      const batchId = 'BCH-' + (maxNum + 1);
      const newBatch = {
        id: batchId,
        contractId: l.contract.num,
        customer: l.company || l.customerName,
        date: new Date().toISOString().split('T')[0],
        weight: l.material?.estWeight || 0,
        stage: 'Contract Closed',
        collectionDate: null, receivedDate: null,
        inspector: null, inspectionNotes: null,
        classification: null, segregation: null,
        warehouseLoc: null, status: 'pending',
      };
      existing.push(newBatch);
      localStorage.setItem('ger_oscm_batches', JSON.stringify(existing));
      BD.notify.success(`Contract ${l.contract.num} forwarded → Batch ${batchId} created in OSCM`);
    } catch (e) {
      BD.notify.error('Could not create OSCM batch: ' + e.message);
    }

    BD.renderCurrentPage();
  },

  // ================================
  // INIT
  // ================================
  init() {
    const session = BD.auth.getSession();
    if (session) {
      BD.currentUser = BD.bdUsers.find(u => u.id === session.id);
    } else {
      const path = window.location.pathname;
      if (!path.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    if (BD.currentUser) {
      document.querySelectorAll('.admin-name').forEach(el => el.textContent = BD.currentUser.name);
      document.querySelectorAll('.admin-role').forEach(el => el.textContent = BD.currentUser.role + ' · ' + BD.currentUser.region + ' Region');
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = BD.currentUser.name.split(' ').map(w => w[0]).join('');
      });
      BD.loadLeads();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) BD.navigate(item.dataset.page); });
    });
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { BD.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    BD.navigate(params.get('page') || 'dashboard');
    BD.updateBadges();
  },

  updateBadges() {
    const el = id => document.getElementById(id);
    const l = el('leadBadge'); if (l) l.textContent = BD.leads.length;
    const p = el('propBadge'); if (p) p.textContent = BD.leads.filter(ld => ld.proposal).length;
    const c = el('contractBadge'); if (c) c.textContent = BD.leads.filter(ld => ld.contract).length;
  }
};

document.addEventListener('DOMContentLoaded', () => BD.init());
