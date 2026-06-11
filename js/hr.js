// ============================
// GREEN ERA RECYCLERS - HR MODULE
// ============================
const HR = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  data: {
    trainingRecords: [
      { id: 1, employee: 'Alice Johnson', course: 'Advanced Waste Processing', provider: 'GreenCert Academy', date: '2026-03-15', status: 'completed', expiry: '2027-03-15' },
      { id: 2, employee: 'Bob Smith', course: 'Sales Leadership Program', provider: 'SalesForce Training', date: '2026-04-10', status: 'completed', expiry: '2027-04-10' },
      { id: 3, employee: 'Carol Davis', course: 'Environmental Compliance', provider: 'EPA Certified', date: '2026-05-20', status: 'in-progress', expiry: '-' },
      { id: 4, employee: 'David Lee', course: 'Financial Modeling Advanced', provider: 'CFA Institute', date: '2026-06-01', status: 'pending', expiry: '-' },
      { id: 5, employee: 'Eva Martinez', course: 'Logistics & Supply Chain', provider: 'LogiPro', date: '2026-02-28', status: 'completed', expiry: '2027-02-28' },
      { id: 6, employee: 'Frank Wilson', course: 'Sales Negotiation', provider: 'SalesForce Training', date: '2026-06-15', status: 'pending', expiry: '-' },
      { id: 7, employee: 'Grace Kim', course: 'HR Analytics & Reporting', provider: 'HRPro', date: '2026-05-05', status: 'completed', expiry: '2027-05-05' },
      { id: 8, employee: 'Alice Johnson', course: 'Safety Management', provider: 'OSHA', date: '2026-07-01', status: 'pending', expiry: '-' },
    ],
    notifications: [
      { id: 1, type: 'info', title: 'Training Deadline', message: 'Carol Davis - Environmental Compliance due in 2 weeks', time: '1 day ago', read: false },
      { id: 2, type: 'success', title: 'KPI Update', message: 'Operations department KPI improved by 5%', time: '2 days ago', read: false },
      { id: 3, type: 'warning', title: 'Low Performer Alert', message: 'Safety Incidents KPI is at risk', time: '3 days ago', read: true },
      { id: 4, type: 'info', title: 'New Employee Onboarding', message: 'Next onboarding session scheduled for July', time: '5 days ago', read: true },
    ],
  },

  employees: [
    { id: 'EMP001', name: 'Alice Johnson', department: 'Operations', role: 'Operations Manager', email: 'alice@greenrecyclers.com', phone: '+1 555-0101', status: 'active', joined: '2024-01-15', responsibilities: ['Oversee waste processing operations', 'Manage refurbishment team', 'Quality control oversight', 'Production scheduling'], kpis: [
      { name: 'Waste Processing Rate', target: 500, actual: 420, unit: 'tons', status: 'on-track' },
      { name: 'Refurbishment Output', target: 200, actual: 165, unit: 'units', status: 'on-track' },
      { name: 'Safety Incidents', target: 0, actual: 1, unit: 'incidents', status: 'at-risk' },
    ]},
    { id: 'EMP002', name: 'Bob Smith', department: 'Sales', role: 'Sales Lead', email: 'bob@greenrecyclers.com', phone: '+1 555-0102', status: 'active', joined: '2024-02-20', responsibilities: ['Lead sales team', 'Client acquisition', 'Revenue target achievement', 'Market expansion'], kpis: [
      { name: 'Monthly Lead Target', target: 120, actual: 98, unit: 'leads', status: 'on-track' },
      { name: 'Customer Satisfaction', target: 4.5, actual: 4.2, unit: 'rating', status: 'on-track' },
    ]},
    { id: 'EMP003', name: 'Carol Davis', department: 'Compliance', role: 'Compliance Officer', email: 'carol@greenrecyclers.com', phone: '+1 555-0103', status: 'active', joined: '2024-03-10', responsibilities: ['Regulatory compliance monitoring', 'Environmental audits', 'Report filing', 'Policy enforcement'], kpis: [
      { name: 'Compliance Score', target: 100, actual: 88, unit: '%', status: 'at-risk' },
    ]},
    { id: 'EMP004', name: 'David Lee', department: 'Finance', role: 'Financial Analyst', email: 'david@greenrecyclers.com', phone: '+1 555-0104', status: 'active', joined: '2024-04-05', responsibilities: ['Financial analysis', 'Budget planning', 'Revenue forecasting', 'Cost optimization'], kpis: [
      { name: 'Revenue Growth', target: 15, actual: 12, unit: '%', status: 'on-track' },
    ]},
    { id: 'EMP005', name: 'Eva Martinez', department: 'Logistics', role: 'Warehouse Lead', email: 'eva@greenrecyclers.com', phone: '+1 555-0105', status: 'active', joined: '2024-05-12', responsibilities: ['Warehouse operations', 'Fleet management', 'Inventory control', 'Shipping coordination'], kpis: [
      { name: 'Collection Efficiency', target: 95, actual: 91, unit: '%', status: 'on-track' },
    ]},
    { id: 'EMP006', name: 'Frank Wilson', department: 'Sales', role: 'Sales Rep', email: 'frank@greenrecyclers.com', phone: '+1 555-0106', status: 'inactive', joined: '2024-06-01', responsibilities: ['Client meetings', 'Lead generation', 'Sales reporting'], kpis: [
      { name: 'Monthly Lead Target', target: 40, actual: 28, unit: 'leads', status: 'at-risk' },
    ]},
    { id: 'EMP007', name: 'Grace Kim', department: 'HR', role: 'HR Coordinator', email: 'grace@greenrecyclers.com', phone: '+1 555-0107', status: 'active', joined: '2024-07-18', responsibilities: ['Employee records', 'Payroll coordination', 'Training coordination', 'Recruitment support'], kpis: [
      { name: 'Employee Satisfaction', target: 90, actual: 85, unit: '%', status: 'on-track' },
    ]},
  ],

  departments: [
    { name: 'Operations', headcount: 48, budget: '$1.2M', kpiAvg: 87, manager: 'Alice Johnson', color: '#0d7a3e' },
    { name: 'Sales', headcount: 24, budget: '$800K', kpiAvg: 82, manager: 'Bob Smith', color: '#2563eb' },
    { name: 'Finance', headcount: 12, budget: '$400K', kpiAvg: 90, manager: 'David Lee', color: '#7c3aed' },
    { name: 'Compliance', headcount: 8, budget: '$250K', kpiAvg: 78, manager: 'Carol Davis', color: '#f59e0b' },
    { name: 'Logistics', headcount: 32, budget: '$600K', kpiAvg: 85, manager: 'Eva Martinez', color: '#dc2626' },
    { name: 'HR', headcount: 6, budget: '$200K', kpiAvg: 92, manager: 'Grace Kim', color: '#06b6d4' },
    { name: 'IT', headcount: 8, budget: '$350K', kpiAvg: 80, manager: 'TBD', color: '#ec4899' },
  ],

  // ================================
  // AUTH
  // ================================
  auth: {
    credentials: { email: 'hr@greenrecyclers.com', password: 'HR@Green2026', name: 'Grace Kim', role: 'HR Manager' },
    isLoggedIn() { return sessionStorage.getItem('hr_session') !== null; },
    login(email, password) {
      const c = this.credentials;
      if (email === c.email && password === c.password) {
        sessionStorage.setItem('hr_session', JSON.stringify({ name: c.name, email: c.email, role: c.role }));
        HR.currentUser = c;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('hr_session'); HR.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('hr_session'); return s ? JSON.parse(s) : null; },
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
    colors: { green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', pink: '#ec4899', gray: '#9ca3af',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)', purpleBg: 'rgba(124,58,237,0.1)' },
  },

  // ================================
  // NAVIGATION
  // ================================
  navigate(page) {
    HR.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') HR.renderDashboard();
    else if (page === 'employees') HR.renderEmployeeDirectory();
    else if (page === 'profiles') HR.renderProfiles();
    else if (page === 'departments') HR.renderDepartments();
    else if (page === 'kpi') HR.renderKPIMonitoring();
    else if (page === 'performance') HR.renderPerformanceReports();
    else if (page === 'training') HR.renderTraining();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const empCount = HR.employees.length;
    const deptCount = HR.departments.length;
    const activeEmps = HR.employees.filter(e => e.status === 'active').length;
    const avgKpi = Math.round(HR.employees.reduce((s, e) => {
      const avg = e.kpis.length ? Math.round(e.kpis.reduce((ks, k) => ks + (k.actual/k.target)*100, 0) / e.kpis.length) : 0;
      return s + avg;
    }, 0) / empCount);
    const topPerformers = HR.getTopPerformers(3);
    const lowPerformers = HR.getLowPerformers(3);

    document.getElementById('hrTotalEmployees').textContent = empCount;
    document.getElementById('hrActiveEmployees').textContent = activeEmps;
    document.getElementById('hrDepartments').textContent = deptCount;
    document.getElementById('hrAvgKpi').textContent = avgKpi + '%';
    document.getElementById('hrTrainingCompleted').textContent = HR.data.trainingRecords.filter(t => t.status === 'completed').length;

    // Top Performers
    const topEl = document.getElementById('hrTopPerformers');
    if (topEl) topEl.innerHTML = topPerformers.map((e, i) => `<div class="flex" style="gap:12px;padding:12px 0;border-bottom:1px solid var(--gray-50);align-items:center">
      <div style="width:28px;height:28px;border-radius:50%;background:${i===0?'#f59e0b':i===1?'#9ca3af':'#cd7f32'};color:white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${i+1}</div>
      <div style="flex:1"><strong>${e.name}</strong><br><span style="font-size:12px;color:var(--gray-500)">${e.department} · ${e.role}</span></div>
      <div style="text-align:right"><strong style="color:var(--success)">${Math.round(e.kpis.reduce((s,k)=>s+(k.actual/k.target)*100,0)/e.kpis.length)}%</strong><br><span style="font-size:11px;color:var(--gray-400)">KPI</span></div>
    </div>`).join('') || '<div class="empty-state"><p>No data available</p></div>';

    // Low Performers
    const lowEl = document.getElementById('hrLowPerformers');
    if (lowEl) lowEl.innerHTML = lowPerformers.map(e => `<div class="flex" style="gap:12px;padding:12px 0;border-bottom:1px solid var(--gray-50);align-items:center">
      <div style="width:8px;height:8px;border-radius:50%;background:var(--danger);flex-shrink:0"></div>
      <div style="flex:1"><strong>${e.name}</strong><br><span style="font-size:12px;color:var(--gray-500)">${e.department} · ${e.role}</span></div>
      <div style="text-align:right"><strong style="color:var(--danger)">${Math.round(e.kpis.reduce((s,k)=>s+(k.actual/k.target)*100,0)/e.kpis.length)}%</strong><br><span style="font-size:11px;color:var(--gray-400)">KPI</span></div>
    </div>`).join('') || '<div class="empty-state"><p>No data available</p></div>';

    // Department Performance mini list
    const deptPerfEl = document.getElementById('hrDeptPerfList');
    if (deptPerfEl) deptPerfEl.innerHTML = HR.departments.sort((a,b) => b.kpiAvg - a.kpiAvg).map(d => {
      const barClass = d.kpiAvg < 70 ? 'danger' : d.kpiAvg < 85 ? 'warning' : '';
      return `<div class="flex-between" style="padding:8px 0;border-bottom:1px solid var(--gray-50)">
        <div><strong style="font-size:14px">${d.name}</strong></div>
        <div style="text-align:right"><strong>${d.kpiAvg}%</strong></div>
      </div>
      <div class="kpi-progress-bar" style="margin-bottom:4px"><div class="kpi-progress-fill ${barClass}" style="width:${d.kpiAvg}%;background:${d.color}"></div></div>`;
    }).join('');

    HR.initDashboardCharts();
  },

  getTopPerformers(n) {
    return HR.employees.filter(e => e.status === 'active' && e.kpis.length)
      .map(e => ({ ...e, avgKpi: Math.round(e.kpis.reduce((s, k) => s + (k.actual/k.target)*100, 0) / e.kpis.length) }))
      .sort((a, b) => b.avgKpi - a.avgKpi).slice(0, n);
  },

  getLowPerformers(n) {
    return HR.employees.filter(e => e.status === 'active' && e.kpis.length)
      .map(e => ({ ...e, avgKpi: Math.round(e.kpis.reduce((s, k) => s + (k.actual/k.target)*100, 0) / e.kpis.length) }))
      .sort((a, b) => a.avgKpi - b.avgKpi).slice(0, n);
  },

  initDashboardCharts() {
    const cc = HR.charts.colors;

    // Department Distribution
    const deptCtx = document.getElementById('hrDeptDistChart');
    if (deptCtx) HR.charts.create(deptCtx, {
      type: 'doughnut', data: {
        labels: HR.departments.map(d => d.name),
        datasets: [{ data: HR.departments.map(d => d.headcount), backgroundColor: HR.departments.map(d => d.color), borderWidth: 0 }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '60%',
        plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 11 } } } } }
    });

    // KPI Achievement by Department
    const kpiCtx = document.getElementById('hrKpiAchievementChart');
    if (kpiCtx) HR.charts.create(kpiCtx, {
      type: 'bar', data: {
        labels: HR.departments.map(d => d.name),
        datasets: [{
          label: 'KPI Achievement %',
          data: HR.departments.map(d => d.kpiAvg),
          backgroundColor: HR.departments.map(d => d.color),
          borderRadius: 4,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' } } } }
    });

    // Employee Status
    const statusCtx = document.getElementById('hrEmployeeStatusChart');
    if (statusCtx) {
      const active = HR.employees.filter(e => e.status === 'active').length;
      const inactive = HR.employees.filter(e => e.status === 'inactive').length;
      HR.charts.create(statusCtx, {
        type: 'doughnut', data: {
          labels: ['Active', 'Inactive'],
          datasets: [{ data: [active, inactive], backgroundColor: [cc.green, cc.gray], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '70%',
          plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 12 } } } } }
      });
    }
  },

  // ================================
  // EMPLOYEE DIRECTORY
  // ================================
  renderEmployeeDirectory() {
    const table = document.getElementById('empDirTableBody');
    if (!table) return;
    table.innerHTML = HR.employees.map(e => `<tr>
      <td><div class="user-cell"><div class="user-avatar" style="background:${HR.getColor(e.name)}">${e.name.split(' ').map(w=>w[0]).join('')}</div>
        <div><strong>${e.name}</strong><br><span style="font-size:12px;color:var(--gray-400)">${e.id}</span></div></div></td>
      <td>${e.department}</td>
      <td>${e.role}</td>
      <td><span class="status-badge ${e.status === 'active' ? 'status-active' : 'status-inactive'}">${e.status}</span></td>
      <td>${e.joined}</td>
      <td><button class="btn btn-primary btn-xs" onclick="HR.viewProfile('${e.id}')">View Profile</button></td>
    </tr>`).join('');
    document.getElementById('empDirCount').textContent = HR.employees.length;
  },

  // ================================
  // EMPLOYEE PROFILES
  // ================================
  renderProfiles() {
    const grid = document.getElementById('profilesGrid');
    if (!grid) return;
    grid.innerHTML = HR.employees.map(e => {
      const avgKpi = e.kpis.length ? Math.round(e.kpis.reduce((s, k) => s + (k.actual/k.target)*100, 0) / e.kpis.length) : 0;
      const kpiBarClass = avgKpi < 60 ? 'danger' : avgKpi < 80 ? 'warning' : '';
      return `<div class="dept-card" style="cursor:pointer" onclick="HR.viewProfile('${e.id}')">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
          <div class="user-avatar" style="width:48px;height:48px;border-radius:12px;background:${HR.getColor(e.name)};display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:white">${e.name.split(' ').map(w=>w[0]).join('')}</div>
          <div><div style="font-size:16px;font-weight:700">${e.name}</div>
          <div style="font-size:13px;color:var(--gray-500)">${e.id} · ${e.role}</div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
          <div style="font-size:13px;color:var(--gray-500)">🏢 ${e.department}</div>
          <div style="font-size:13px;color:var(--gray-500)">✉ ${e.email}</div>
        </div>
        <div style="margin-bottom:12px">
          <div style="font-size:12px;font-weight:600;color:var(--gray-500);margin-bottom:4px">RESPONSIBILITIES</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px">${e.responsibilities.slice(0,2).map(r => `<span style="background:var(--gray-50);padding:4px 8px;border-radius:4px;font-size:12px;color:var(--gray-600)">${r}</span>`).join('')}${e.responsibilities.length > 2 ? `<span style="font-size:12px;color:var(--gray-400)">+${e.responsibilities.length-2} more</span>` : ''}</div>
        </div>
        <div>
          <div class="flex-between"><span style="font-size:12px;color:var(--gray-500)">KPI Achievement</span><span style="font-size:13px;font-weight:600">${avgKpi}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill ${kpiBarClass}" style="width:${Math.min(avgKpi,100)}%"></div></div>
        </div>
        <div style="margin-top:12px;">
          ${e.kpis.slice(0,2).map(k => {
            const pct = Math.round((k.actual/k.target)*100);
            return `<div class="flex-between" style="font-size:12px;padding:2px 0"><span>${k.name}</span><span style="color:${k.status==='on-track'?'var(--success)':'var(--danger)'}">${pct}%</span></div>`;
          }).join('')}
          ${e.kpis.length > 2 ? `<div style="font-size:12px;color:var(--gray-400);text-align:center;padding:4px">+${e.kpis.length-2} more KPIs</div>` : ''}
        </div>
      </div>`;
    }).join('');
  },

  viewProfile(id) {
    const e = HR.employees.find(emp => emp.id === id);
    if (!e) return;
    const modal = document.getElementById('empModal');
    if (!modal) return;
    const avgKpi = e.kpis.length ? Math.round(e.kpis.reduce((s, k) => s + (k.actual/k.target)*100, 0) / e.kpis.length) : 0;

    document.getElementById('empModalTitle').textContent = e.name;
    document.getElementById('empProfileBody').innerHTML = `
      <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px;padding:24px;background:var(--gray-50);border-radius:12px">
        <div class="user-avatar" style="width:72px;height:72px;border-radius:16px;background:${HR.getColor(e.name)};display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:white">${e.name.split(' ').map(w=>w[0]).join('')}</div>
        <div><h2 style="font-size:22px;font-weight:800">${e.name}</h2>
        <p style="color:var(--gray-500);font-size:14px">${e.id} · ${e.role} · ${e.department}</p>
        <div style="display:flex;gap:16px;margin-top:8px;font-size:13px;color:var(--gray-500)"><span>✉ ${e.email}</span><span>📞 ${e.phone}</span><span>📅 Joined ${e.joined}</span></div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px">
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">🎯 Responsibilities</h4>
          <ul style="list-style:none;padding:0">${e.responsibilities.map(r => `<li style="padding:6px 0;border-bottom:1px solid var(--gray-50);font-size:13px;display:flex;gap:8px"><span style="color:var(--primary)">•</span>${r}</li>`).join('')}</ul>
        </div>
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📊 KPI Performance (${avgKpi}%)</h4>
          <div class="kpi-progress-bar" style="margin-bottom:16px"><div class="kpi-progress-fill ${avgKpi < 60 ? 'danger' : avgKpi < 80 ? 'warning' : ''}" style="width:${Math.min(avgKpi,100)}%"></div></div>
          ${e.kpis.map(k => {
            const pct = Math.round((k.actual/k.target)*100);
            return `<div class="flex-between" style="font-size:13px;padding:8px 0;border-bottom:1px solid var(--gray-50)">
              <span>${k.name}</span>
              <span><strong>${k.actual}</strong>/${k.target} ${k.unit} · <span style="color:${k.status==='on-track'?'var(--success)':'var(--danger)'}">${pct}%</span></span>
            </div>`;
          }).join('')}
        </div>
      </div>
      <div class="info-card" style="padding:16px">
        <div class="flex-between"><h4 style="font-size:14px;font-weight:700">📚 Training Records</h4>
        <button class="btn btn-primary btn-xs" onclick="HR.notify.success('Feature: Task assignment can be added here')">+ Add Training</button></div>
        <div style="margin-top:12px">${HR.data.trainingRecords.filter(t => t.employee === e.name).map(t => `
          <div class="flex-between" style="padding:10px 0;border-bottom:1px solid var(--gray-50)">
            <div><strong style="font-size:14px">${t.course}</strong><br><span style="font-size:12px;color:var(--gray-500)">${t.provider}</span></div>
            <div style="text-align:right"><span class="status-badge ${t.status === 'completed' ? 'status-approved' : (t.status === 'pending' ? 'status-pending' : 'status-inactive')}">${t.status}</span><br><span style="font-size:11px;color:var(--gray-400)">${t.date}</span></div>
          </div>
        `).join('') || '<p style="font-size:13px;color:var(--gray-400)">No training records found</p>'}
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--gray-100)">
          <p style="font-size:12px;color:var(--gray-400);font-style:italic">🔧 Task assignment module is prepared for future integration. Assign tasks, projects, and goals to employees.</p>
        </div>
      </div>
    `;
    modal.classList.add('open');
  },

  closeEmpModal() { document.getElementById('empModal')?.classList.remove('open'); },

  // ================================
  // DEPARTMENTS
  // ================================
  renderDepartments() {
    const grid = document.getElementById('deptInfoGrid');
    if (!grid) return;
    const deptIcons = { 'Operations': '🏭', 'Sales': '📈', 'Finance': '💰', 'Compliance': '📋', 'Logistics': '🚚', 'HR': '👥', 'IT': '💻' };
    grid.innerHTML = HR.departments.map(d => {
      const empInDept = HR.employees.filter(e => e.department === d.name);
      const avgKpi = empInDept.length ? Math.round(empInDept.reduce((s, e) => {
        const ea = e.kpis.length ? Math.round(e.kpis.reduce((ks, k) => ks + (k.actual/k.target)*100, 0) / e.kpis.length) : 0;
        return s + ea;
      }, 0) / empInDept.length) : 0;
      const barClass = avgKpi < 70 ? 'danger' : avgKpi < 85 ? 'warning' : '';
      return `<div class="dept-card">
        <div class="dept-card-header">
          <div class="dept-icon" style="background:${d.color}15;color:${d.color}">${deptIcons[d.name] || '📊'}</div>
          <div><div class="dept-name">${d.name}</div><div class="dept-members">Manager: ${d.manager}</div></div>
        </div>
        <div class="dept-stats">
          <div class="dept-stat"><div class="dept-stat-value">${d.headcount}</div><div class="dept-stat-label">Employees</div></div>
          <div class="dept-stat"><div class="dept-stat-value">${d.budget}</div><div class="dept-stat-label">Budget</div></div>
          <div class="dept-stat"><div class="dept-stat-value">${avgKpi}%</div><div class="dept-stat-label">Avg KPI</div></div>
          <div class="dept-stat"><div class="dept-stat-value">${empInDept.filter(e => e.status === 'active').length}</div><div class="dept-stat-label">Active</div></div>
        </div>
        <div class="dept-progress">
          <div class="flex-between"><span style="font-size:12px;color:var(--gray-500)">Performance</span><span style="font-size:12px;font-weight:600">${avgKpi}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${avgKpi}%;background:${d.color}"></div></div>
        </div>
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--gray-100)">
          <div style="font-size:12px;font-weight:600;color:var(--gray-500);margin-bottom:6px">TEAM MEMBERS</div>
          ${empInDept.map(e => `<div class="flex" style="gap:8px;padding:4px 0;font-size:13px;align-items:center">
            <div style="width:6px;height:6px;border-radius:50%;background:${e.status==='active'?'var(--success)':'var(--gray-300)'}"></div>
            <span>${e.name}</span><span style="color:var(--gray-400);font-size:12px">${e.role}</span>
          </div>`).join('')}
        </div>
      </div>`;
    }).join('');
  },

  // ================================
  // KPI MONITORING
  // ================================
  renderKPIMonitoring() {
    const table = document.getElementById('kpiMonitorTableBody');
    if (!table) return;
    let rows = '';
    HR.employees.forEach(e => {
      e.kpis.forEach(k => {
        const pct = Math.round((k.actual/k.target)*100);
        const barClass = k.status === 'at-risk' ? 'danger' : (pct < 70 ? 'warning' : '');
        rows += `<tr>
          <td><strong>${e.name}</strong><br><span style="font-size:12px;color:var(--gray-500)">${e.id}</span></td>
          <td>${e.department}</td>
          <td>${k.name}</td>
          <td>${k.actual} / ${k.target} ${k.unit}</td>
          <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${Math.min(pct,100)}%"></div></div><span style="font-size:12px;color:var(--gray-500)">${pct}%</span></td>
          <td><span class="status-badge ${k.status === 'on-track' ? 'status-active' : 'status-overdue'}">${k.status === 'on-track' ? 'On Track' : 'At Risk'}</span></td>
        </tr>`;
      });
    });
    table.innerHTML = rows;

    // KPI Achievement Tracking summary
    const summary = document.getElementById('kpiAchieveSummary');
    if (summary) {
      const allKPIs = HR.employees.flatMap(e => e.kpis);
      const onTrack = allKPIs.filter(k => k.status === 'on-track').length;
      const atRisk = allKPIs.filter(k => k.status === 'at-risk').length;
      summary.innerHTML = `
        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
          <div class="stat-card" style="padding:16px;text-align:center"><div style="font-size:28px;font-weight:800;color:var(--success)">${allKPIs.length}</div><div style="font-size:13px;color:var(--gray-500)">Total KPIs</div></div>
          <div class="stat-card" style="padding:16px;text-align:center"><div style="font-size:28px;font-weight:800;color:var(--success)">${onTrack}</div><div style="font-size:13px;color:var(--gray-500)">On Track</div></div>
          <div class="stat-card" style="padding:16px;text-align:center"><div style="font-size:28px;font-weight:800;color:var(--danger)">${atRisk}</div><div style="font-size:13px;color:var(--gray-500)">At Risk</div></div>
          <div class="stat-card" style="padding:16px;text-align:center"><div style="font-size:28px;font-weight:800;color:var(--primary)">${Math.round((onTrack/allKPIs.length)*100)}%</div><div style="font-size:13px;color:var(--gray-500)">Achievement Rate</div></div>
        </div>`;
    }
  },

  // ================================
  // PERFORMANCE REPORTS
  // ================================
  renderPerformanceReports() {
    const grid = document.getElementById('perfReportGrid');
    if (!grid) return;
    const reports = [
      { icon: '📊', bg: '#e8f5ee', title: 'Overall KPI Performance Report', desc: 'Company-wide KPI attainment summary with department breakdowns and trend analysis.', updated: '2 days ago' },
      { icon: '👤', bg: '#eff6ff', title: 'Individual Performance Summary', desc: 'Per-employee KPI scores, rankings, and performance comparisons across teams.', updated: '1 week ago' },
      { icon: '🏢', bg: '#f3e8ff', title: 'Department Comparison Report', desc: 'Side-by-side department performance metrics, headcount analysis, and budget efficiency.', updated: '3 days ago' },
      { icon: '📈', bg: '#fffbeb', title: 'Top vs Low Performers Analysis', desc: 'Identify high-potential employees and those needing performance improvement plans.', updated: '5 days ago' },
      { icon: '📋', bg: '#fef2f2', title: 'KPI Trend Analysis', desc: 'Monthly KPI progression charts, forecasting, and variance analysis across all departments.', updated: '1 week ago' },
      { icon: '🏆', bg: '#fdf2f8', title: 'Achievement & Recognition Report', desc: 'Employees who exceeded targets, top quartile performers, and departmental achievements.', updated: '4 days ago' },
    ];
    grid.innerHTML = reports.map(r => `<div class="report-card" onclick="HR.notify.info('Generating report: ${r.title}')">
      <div class="report-icon" style="background:${r.bg}">${r.icon}</div>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      <div class="report-meta"><span>🕐 ${r.updated}</span></div>
      <div class="report-actions">
        <button class="btn btn-primary btn-xs" onclick="event.stopPropagation();HR.notify.success('Report generated as PDF')">Generate PDF</button>
        <button class="btn btn-secondary btn-xs" onclick="event.stopPropagation();HR.notify.info('Report preview opened')">Preview</button>
      </div>
    </div>`).join('');
  },

  // ================================
  // TRAINING RECORDS
  // ================================
  renderTraining() {
    const table = document.getElementById('trainingTableBody');
    if (!table) return;
    table.innerHTML = HR.data.trainingRecords.map(t => `<tr>
      <td><strong>${t.employee}</strong></td>
      <td>${t.course}</td>
      <td>${t.provider}</td>
      <td>${t.date}</td>
      <td>${t.expiry}</td>
      <td><span class="status-badge ${t.status === 'completed' ? 'status-approved' : (t.status === 'pending' ? 'status-pending' : 'status-inactive')}">${t.status}</span></td>
      <td><button class="btn btn-secondary btn-xs" onclick="HR.notify.info('Training details opened for ${t.course}')">View</button></td>
    </tr>`).join('');
    document.getElementById('trainingCount').textContent = HR.data.trainingRecords.length;

    // Summary stats
    const total = HR.data.trainingRecords.length;
    const completed = HR.data.trainingRecords.filter(t => t.status === 'completed').length;
    const inProgress = HR.data.trainingRecords.filter(t => t.status === 'in-progress').length;
    const pending = HR.data.trainingRecords.filter(t => t.status === 'pending').length;
    document.getElementById('trainingTotal').textContent = total;
    document.getElementById('trainingCompleted').textContent = completed;
    document.getElementById('trainingInProgress').textContent = inProgress;
    document.getElementById('trainingPending').textContent = pending;
  },

  getColor(name) {
    const colors = ['#0d7a3e','#2563eb','#7c3aed','#dc2626','#f59e0b','#06b6d4','#ec4899'];
    let hash = 0; for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  },

  // ================================
  // INIT
  // ================================
  init() {
    const session = HR.auth.getSession();
    if (session) {
      HR.currentUser = session;
    } else {
      const path = window.location.pathname;
      if (!path.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    document.querySelectorAll('.admin-name').forEach(el => { if (HR.currentUser) el.textContent = HR.currentUser.name; });
    document.querySelectorAll('.admin-role').forEach(el => { if (HR.currentUser) el.textContent = HR.currentUser.role; });
    if (HR.currentUser) {
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = HR.currentUser.name.split(' ').map(w => w[0]).join('');
      });
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) HR.navigate(item.dataset.page); });
    });

    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });

    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { HR.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    const page = params.get('page') || 'dashboard';
    HR.navigate(page);

    const notifCount = HR.data.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.notif-count').forEach(el => { el.textContent = notifCount; });
  }
};

document.addEventListener('DOMContentLoaded', () => HR.init());
