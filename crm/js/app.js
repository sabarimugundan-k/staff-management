// ============================
// GREEN ERA RECYCLERS - APP
// ============================
const App = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  // ================================
  // DATA STORE
  // ================================
  data: {
    users: [
      { id: 1, name: 'Alice Johnson', email: 'alice@greenrecyclers.com', role: 'Operations Manager', department: 'Operations', status: 'active', avatar: 'AJ', joined: '2024-01-15', phone: '+1 555-0101' },
      { id: 2, name: 'Bob Smith', email: 'bob@greenrecyclers.com', role: 'Sales Lead', department: 'Sales', status: 'active', avatar: 'BS', joined: '2024-02-20', phone: '+1 555-0102' },
      { id: 3, name: 'Carol Davis', email: 'carol@greenrecyclers.com', role: 'Compliance Officer', department: 'Compliance', status: 'active', avatar: 'CD', joined: '2024-03-10', phone: '+1 555-0103' },
      { id: 4, name: 'David Lee', email: 'david@greenrecyclers.com', role: 'Financial Analyst', department: 'Finance', status: 'active', avatar: 'DL', joined: '2024-04-05', phone: '+1 555-0104' },
      { id: 5, name: 'Eva Martinez', email: 'eva@greenrecyclers.com', role: 'Warehouse Lead', department: 'Logistics', status: 'active', avatar: 'EM', joined: '2024-05-12', phone: '+1 555-0105' },
      { id: 6, name: 'Frank Wilson', email: 'frank@greenrecyclers.com', role: 'Sales Rep', department: 'Sales', status: 'inactive', avatar: 'FW', joined: '2024-06-01', phone: '+1 555-0106' },
      { id: 7, name: 'Grace Kim', email: 'grace@greenrecyclers.com', role: 'HR Coordinator', department: 'HR', status: 'active', avatar: 'GK', joined: '2024-07-18', phone: '+1 555-0107' },
    ],
    kpis: [
      { id: 1, name: 'Monthly Lead Target', department: 'Sales', target: 120, actual: 98, unit: 'leads', period: 'Monthly', assignee: 'Bob Smith', status: 'on-track', weight: 'High' },
      { id: 2, name: 'Waste Processing Rate', department: 'Operations', target: 500, actual: 420, unit: 'tons', period: 'Weekly', assignee: 'Alice Johnson', status: 'on-track', weight: 'High' },
      { id: 3, name: 'Revenue Growth', department: 'Finance', target: 15, actual: 12, unit: '%', period: 'Quarterly', assignee: 'David Lee', status: 'on-track', weight: 'High' },
      { id: 4, name: 'Compliance Score', department: 'Compliance', target: 100, actual: 88, unit: '%', period: 'Monthly', assignee: 'Carol Davis', status: 'at-risk', weight: 'Critical' },
      { id: 5, name: 'Collection Efficiency', department: 'Logistics', target: 95, actual: 91, unit: '%', period: 'Weekly', assignee: 'Eva Martinez', status: 'on-track', weight: 'Medium' },
      { id: 6, name: 'Refurbishment Output', department: 'Operations', target: 200, actual: 165, unit: 'units', period: 'Monthly', assignee: 'Alice Johnson', status: 'on-track', weight: 'Medium' },
      { id: 7, name: 'Customer Satisfaction', department: 'Sales', target: 4.5, actual: 4.2, unit: 'rating', period: 'Monthly', assignee: 'Bob Smith', status: 'on-track', weight: 'High' },
      { id: 8, name: 'Safety Incidents', department: 'Operations', target: 0, actual: 1, unit: 'incidents', period: 'Monthly', assignee: 'Alice Johnson', status: 'at-risk', weight: 'Critical' },
    ],
    compliance: [
      { id: 1, title: 'EPA Waste Audit - Q2', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-30', status: 'in-progress', priority: 'High', description: 'Complete quarterly EPA waste management audit for all facilities.' },
      { id: 2, title: 'Safety Training Certification', department: 'Operations', assignee: 'Alice Johnson', due: '2026-07-15', status: 'pending', priority: 'Critical', description: 'Renew safety training certification for all operations staff.' },
      { id: 3, title: 'Emissions Report Submission', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-10', status: 'overdue', priority: 'High', description: 'Submit quarterly emissions report to regulatory body.' },
      { id: 4, title: 'Hazardous Material Handling Review', department: 'Logistics', assignee: 'Eva Martinez', due: '2026-07-01', status: 'pending', priority: 'Medium', description: 'Review and update hazardous material handling procedures.' },
      { id: 5, title: 'Recycling Facility Inspection', department: 'Operations', assignee: 'Alice Johnson', due: '2026-06-20', status: 'in-progress', priority: 'High', description: 'Schedule and conduct annual recycling facility inspection.' },
      { id: 6, title: 'Data Privacy Compliance Check', department: 'IT', assignee: 'Grace Kim', due: '2026-07-30', status: 'pending', priority: 'Medium', description: 'Ensure all customer data handling meets privacy regulations.' },
      { id: 7, title: 'Waste Water Treatment Report', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-05', status: 'overdue', priority: 'Critical', description: 'File monthly waste water treatment compliance report.' },
    ],
    transactions: [
      { id: 1, vendor: 'EcoHaul Logistics', amount: 45000, category: 'Transportation', department: 'Logistics', submitted: '2026-06-01', status: 'pending', submittedBy: 'Eva Martinez', description: 'Monthly fleet fuel & maintenance' },
      { id: 2, vendor: 'GreenTech Parts Supply', amount: 28500, category: 'Parts & Equipment', department: 'Operations', submitted: '2026-06-02', status: 'pending', submittedBy: 'Alice Johnson', description: 'Refurbishment parts - Q2 order' },
      { id: 3, vendor: 'WastePro Disposal', amount: 12000, category: 'Disposal Fees', department: 'Operations', submitted: '2026-06-03', status: 'approved', submittedBy: 'Alice Johnson', description: 'Non-recyclable waste disposal fees' },
      { id: 4, vendor: 'SafeWear PPE Supplies', amount: 8400, category: 'Safety Equipment', department: 'Logistics', submitted: '2026-06-04', status: 'pending', submittedBy: 'Eva Martinez', description: 'Annual PPE restock for warehouse team' },
      { id: 5, vendor: 'PowerGrid Energy', amount: 32000, category: 'Utilities', department: 'Operations', submitted: '2026-06-05', status: 'rejected', submittedBy: 'Alice Johnson', description: 'Monthly utility bill - reprocessing plant' },
      { id: 6, vendor: 'OfficeMax Corp', amount: 3600, category: 'Office Supplies', department: 'Admin', submitted: '2026-06-06', status: 'pending', submittedBy: 'Grace Kim', description: 'Q3 office supplies and equipment' },
      { id: 7, vendor: 'RecycleSoft Solutions', amount: 18000, category: 'Software Licenses', department: 'IT', submitted: '2026-06-07', status: 'approved', submittedBy: 'Grace Kim', description: 'Annual recycling management software license' },
      { id: 8, vendor: 'CleanAir Filters Inc.', amount: 9500, category: 'Maintenance', department: 'Operations', submitted: '2026-06-08', status: 'pending', submittedBy: 'Alice Johnson', description: 'Air filtration system replacement filters' },
    ],
    notifications: [
      { id: 1, type: 'warning', title: 'Compliance Task Overdue', message: 'Emissions Report Submission is overdue', time: '2 hours ago', read: false },
      { id: 2, type: 'info', title: 'New User Added', message: 'Grace Kim has joined the HR department', time: '1 day ago', read: false },
      { id: 3, type: 'success', title: 'KPI Updated', message: 'Monthly Lead Target is on track at 82%', time: '2 days ago', read: false },
      { id: 4, type: 'warning', title: 'Pending Approvals', message: '3 financial transactions need your approval', time: '3 days ago', read: true },
      { id: 5, type: 'info', title: 'Report Ready', message: 'Q2 Analytics Report is ready for review', time: '4 days ago', read: true },
    ],
    leads: { total: 284, active: 156, closed: 98, conversion: 34.5 },
    wasteIntake: { total: 18420, thisWeek: 3200, recycled: 82, diverted: 6 },
    refurbishment: { total: 1280, inProgress: 345, completed: 890, quality: 96 },
    revenue: { total: 2840000, target: 3500000, growth: 12.4, yoy: 8.7 },
    departments: [
      { name: 'Operations', headcount: 48, leads: 0, revenue: 980000, kpi: 87, color: '#0d7a3e' },
      { name: 'Sales', headcount: 24, leads: 284, revenue: 620000, kpi: 82, color: '#2563eb' },
      { name: 'Finance', headcount: 12, leads: 0, revenue: 340000, kpi: 90, color: '#7c3aed' },
      { name: 'Compliance', headcount: 8, leads: 0, revenue: 150000, kpi: 78, color: '#f59e0b' },
      { name: 'Logistics', headcount: 32, leads: 0, revenue: 500000, kpi: 85, color: '#dc2626' },
      { name: 'HR', headcount: 6, leads: 0, revenue: 100000, kpi: 92, color: '#06b6d4' },
      { name: 'IT', headcount: 8, leads: 0, revenue: 150000, kpi: 80, color: '#ec4899' },
    ],
    inventory: { totalItems: 15420, refurbished: 1280, parts: 3420, rawMaterials: 5600, wasteStock: 5120 },
    pendingPayments: { count: 5, total: 99500, overdue: 2 },
  },

  // ================================
  // AUTH
  // ================================
  auth: {
    superAdmin: { email: 'admin@greenrecyclers.com', password: 'Admin@123', name: 'Marcus Green', role: 'Super Admin' },
    isLoggedIn() { return sessionStorage.getItem('sa_session') !== null; },
    login(email, password) {
      const sa = App.auth.superAdmin;
      if (email === sa.email && password === sa.password) {
        sessionStorage.setItem('sa_session', JSON.stringify({ name: sa.name, email: sa.email, role: sa.role }));
        App.currentUser = sa;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('sa_session'); App.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('sa_session'); return s ? JSON.parse(s) : null; },
  },

  // ================================
  // NOTIFICATIONS
  // ================================
  notify: {
    toast(type, title, message) {
      const container = document.getElementById('notifContainer') || (() => {
        const c = document.createElement('div'); c.id = 'notifContainer'; c.className = 'notif-container';
        document.body.appendChild(c); return c;
      })();
      const icons = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };
      const toast = document.createElement('div');
      toast.className = `notif-toast ${type}`;
      toast.innerHTML = `<span class="notif-icon">${icons[type] || 'ℹ'}</span>
        <div class="notif-text"><h4>${title}</h4><p>${message}</p></div>
        <button class="notif-close" onclick="this.parentElement.remove()">&times;</button>`;
      container.appendChild(toast);
      setTimeout(() => { if (toast.parentElement) { toast.style.animation = 'slideOut 0.3s ease'; setTimeout(() => toast.remove(), 300); } }, 4000);
    },
    success(m) { this.toast('success', 'Success', m); },
    error(m) { this.toast('error', 'Error', m); },
    warning(m) { this.toast('warning', 'Warning', m); },
    info(m) { this.toast('info', 'Info', m); },
  },

  // ================================
  // CHART HELPERS
  // ================================
  charts: {
    instances: {},
    colors: { primary: '#0d7a3e', primaryLight: '#12a158', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', pink: '#ec4899' },
    getChartColors() {
      return { green: '#0d7a3e', greenLight: '#12a158', greenBg: 'rgba(13,122,62,0.1)', greenBgStrong: 'rgba(13,122,62,0.2)',
        blue: '#2563eb', blueBg: 'rgba(37,99,235,0.1)', yellow: '#f59e0b', yellowBg: 'rgba(245,158,11,0.1)',
        red: '#dc2626', redBg: 'rgba(220,38,38,0.1)', purple: '#7c3aed', purpleBg: 'rgba(124,58,237,0.1)',
        cyan: '#06b6d4', pink: '#ec4899', gray: '#9ca3af' };
    },
    destroy(id) { if (this.instances[id]) { this.instances[id].destroy(); delete this.instances[id]; } },
    create(ctx, config) {
      this.destroy(ctx.canvas.id);
      this.instances[ctx.canvas.id] = new Chart(ctx, config);
      return this.instances[ctx.canvas.id];
    },
  },

  // ================================
  // NAVIGATION
  // ================================
  navigate(page) {
    App.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') App.renderDashboard();
    else if (page === 'users') App.renderUsers();
    else if (page === 'kpi') App.renderKPI();
    else if (page === 'compliance') App.renderCompliance();
    else if (page === 'finance') App.renderFinance();
    else if (page === 'analytics') App.renderAnalytics();
    else if (page === 'department') App.renderDepartment();
    else if (page === 'reports') App.renderReports();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar').classList.remove('open');
  },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const d = App.data;
    // Stat cards
    document.getElementById('statTotalLeads').textContent = d.leads.total;
    document.getElementById('statActiveLeads').textContent = d.leads.active;
    document.getElementById('statClosedDeals').textContent = d.leads.closed;
    document.getElementById('statWasteIntake').textContent = (d.wasteIntake.total / 1000).toFixed(1) + 'K';
    document.getElementById('statRefurbAssets').textContent = d.refurbishment.total;
    document.getElementById('statRevenue').textContent = '₹' + (d.revenue.total / 100000).toFixed(2) + 'L';
    document.getElementById('statRevenueGrowth').textContent = '+' + d.revenue.growth + '%';
    document.getElementById('statDeptPerf').textContent = Math.round(d.departments.reduce((s, dept) => s + dept.kpi, 0) / d.departments.length) + '%';
    document.getElementById('statPendingCompliance').textContent = d.compliance.filter(c => c.status === 'pending' || c.status === 'overdue').length;
    document.getElementById('statPendingPayments').textContent = '₹' + d.pendingPayments.total.toLocaleString('en-IN');

    // KPI Overview Table
    const kpiTable = document.getElementById('kpiOverviewTable');
    if (kpiTable) {
      kpiTable.innerHTML = d.kpis.map(k => {
        const pct = Math.round((k.actual / k.target) * 100);
        const barClass = k.status === 'at-risk' ? 'danger' : (pct < 70 ? 'warning' : '');
        return `<tr>
          <td><strong>${k.name}</strong></td>
          <td>${k.department}</td>
          <td>${k.assignee}</td>
          <td>${k.actual} / ${k.target} ${k.unit}</td>
          <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${Math.min(pct,100)}%"></div></div></td>
          <td><span class="status-badge ${k.status === 'on-track' ? 'status-active' : 'status-overdue'}">${k.status === 'on-track' ? 'On Track' : 'At Risk'}</span></td>
        </tr>`;
      }).join('');
    }

    // Pending Compliance
    const compList = document.getElementById('pendingCompList');
    if (compList) {
      const pending = d.compliance.filter(c => c.status === 'pending' || c.status === 'overdue').slice(0, 4);
      compList.innerHTML = pending.map(c => `<div class="timeline-item">
        <div class="timeline-dot ${c.status === 'overdue' ? 'overdue' : 'pending'}">${c.status === 'overdue' ? '!' : '○'}</div>
        <div class="timeline-content"><h4>${c.title}</h4>
        <p>Due: ${c.due} · ${c.assignee} · <span class="status-badge ${c.status === 'overdue' ? 'status-overdue' : 'status-pending'}">${c.status}</span></p></div>
      </div>`).join('');
    }

    // Pending Payments
    const payList = document.getElementById('pendingPayList');
    if (payList) {
      const pending = d.transactions.filter(t => t.status === 'pending').slice(0, 4);
      payList.innerHTML = pending.map(t => `<div class="flex-between" style="padding:8px 0;border-bottom:1px solid var(--gray-50)">
        <div><strong>₹${t.amount.toLocaleString('en-IN')}</strong><br><span style="font-size:13px;color:var(--gray-500)">${t.vendor}</span></div>
        <span class="status-badge status-pending">Pending</span>
      </div>`).join('');
    }

    // Recent Activity
    const actList = document.getElementById('recentActivity');
    if (actList) {
      const acts = [
        { icon: '👤', text: 'New user Grace Kim added to HR', time: '2 hours ago' },
        { icon: '💰', text: 'Transaction approved: RecycleSoft Solutions (₹18,000)', time: '5 hours ago' },
        { icon: '📊', text: 'KPI "Safety Incidents" marked At Risk', time: '1 day ago' },
        { icon: '✅', text: 'Compliance task "EPA Waste Audit" started', time: '2 days ago' },
        { icon: '📈', text: 'Monthly revenue report generated', time: '3 days ago' },
      ];
      actList.innerHTML = acts.map(a => `<div class="flex" style="gap:12px;padding:10px 0;border-bottom:1px solid var(--gray-50)">
        <span style="font-size:18px">${a.icon}</span>
        <div><p style="font-size:14px">${a.text}</p><span style="font-size:12px;color:var(--gray-400)">${a.time}</span></div>
      </div>`).join('');
    }

    App.initDashboardCharts();
  },

  initDashboardCharts() {
    const cc = App.charts.getChartColors();
    const months = ['Jan','Feb','Mar','Apr','May','Jun'];

    // Revenue Trend
    const revCtx = document.getElementById('revenueChart');
    if (revCtx) App.charts.create(revCtx, {
      type: 'line', data: {
        labels: months,
        datasets: [
          { label: '2026 Revenue', data: [380,420,450,480,520,560], borderColor: cc.green, backgroundColor: cc.greenBg, fill: true, tension: 0.4, pointRadius: 4 },
          { label: '2025 Revenue', data: [320,350,380,400,430,460], borderColor: cc.gray, backgroundColor: 'transparent', fill: false, tension: 0.4, borderDash: [5,5], pointRadius: 3 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 100).toFixed(1) + 'L' } } } }
    });

    // Waste Intake Breakdown (Pie Chart)
    const wasteCtx = document.getElementById('wasteChart');
    if (wasteCtx) {
      const recycledTotal = [2800,3100,2900,3400,3200,3500].reduce((a,b) => a+b, 0);
      const divertedTotal = [200,250,180,300,220,280].reduce((a,b) => a+b, 0);
      const landfillTotal = [400,350,420,380,360,320].reduce((a,b) => a+b, 0);
      App.charts.create(wasteCtx, {
        type: 'doughnut', data: {
          labels: [`Recycled (${(recycledTotal/1000).toFixed(0)}K tons)`, `Diverted (${(divertedTotal/1000).toFixed(0)}K tons)`, `Landfill (${(landfillTotal/1000).toFixed(0)}K tons)`],
          datasets: [{ data: [recycledTotal, divertedTotal, landfillTotal], backgroundColor: [cc.green, cc.yellow, cc.red], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '55%',
          plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14, font: { size: 12 } } } } }
      });
    }

    // Department KPI Performance (Bar Graph)
    const deptCtx = document.getElementById('deptPerfChart');
    if (deptCtx) {
      const depts = App.data.departments;
      const deptColors = ['#0d7a3e','#2563eb','#7c3aed','#f59e0b','#dc2626','#06b6d4','#ec4899'];
      App.charts.create(deptCtx, {
        type: 'bar', data: {
          labels: depts.map(d => d.name),
          datasets: [{
            label: 'KPI Score (%)', data: depts.map((d, i) => ({ x: d.name, y: d.kpi, color: deptColors[i % deptColors.length] })),
            backgroundColor: depts.map((_, i) => deptColors[i % deptColors.length] + 'CC'),
            borderColor: depts.map((_, i) => deptColors[i % deptColors.length]),
            borderWidth: 1, borderRadius: 4
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y',
          plugins: { legend: { display: false } },
          scales: { x: { beginAtZero: true, max: 100, title: { display: true, text: 'Score (%)', font: { size: 11 } } },
                    y: { title: { display: true, text: 'Department', font: { size: 11 } } } } }
      });
    }

    // Lead Pipeline (Bar Graph)
    const leadCtx = document.getElementById('leadPipelineChart');
    if (leadCtx) App.charts.create(leadCtx, {
      type: 'bar', data: {
        labels: ['New Leads', 'In Negotiation', 'Closed Won', 'Lost'],
        datasets: [{ label: 'Count', data: [98, 58, 88, 40],
          backgroundColor: [cc.blue, cc.yellow, cc.green, cc.red],
          borderColor: [cc.blue, cc.yellow, cc.green, cc.red],
          borderWidth: 1, borderRadius: 4 }]
      },
      options: { responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, title: { display: true, text: 'Lead Count', font: { size: 11 } } },
                  x: { title: { display: true, text: 'Stage', font: { size: 11 } } } } }
    });

    // Inventory Distribution (Pie Chart)
    const invCtx = document.getElementById('inventoryChart');
    if (invCtx) {
      const inv = App.data.inventory;
      const items = [
        { label: 'Refurbished Assets', value: inv.refurbished },
        { label: 'Parts', value: inv.parts },
        { label: 'Raw Materials', value: inv.rawMaterials },
        { label: 'Waste Stock', value: inv.wasteStock },
      ];
      const total = items.reduce((s, i) => s + i.value, 0);
      App.charts.create(invCtx, {
        type: 'pie', data: {
          labels: items.map(i => `${i.label} (${Math.round(i.value/total*100)}%)`),
          datasets: [{ data: items.map(i => i.value), backgroundColor: [cc.greenBg, cc.blueBg, cc.yellowBg, cc.redBg],
            borderColor: [cc.green, cc.blue, cc.yellow, cc.red], borderWidth: 1 }]
        },
        options: { responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 12 } } } } }
      });
    }
  },

  // ================================
  // USER MANAGEMENT
  // ================================
  renderUsers() {
    const table = document.getElementById('usersTableBody');
    if (!table) return;
    table.innerHTML = App.data.users.map(u => `<tr>
      <td><div class="user-cell"><div class="user-avatar" style="background:${App.getAvatarColor(u.name)}">${u.avatar}</div>
        <div><strong>${u.name}</strong><br><span style="font-size:12px;color:var(--gray-400)">${u.email}</span></div></div></td>
      <td>${u.role}</td>
      <td>${u.department}</td>
      <td><span class="status-badge ${u.status === 'active' ? 'status-active' : 'status-inactive'}">${u.status}</span></td>
      <td>${u.joined}</td>
      <td><div class="action-btns">
        <button class="action-btn edit" onclick="App.editUser(${u.id})" title="Edit">✎</button>
        <button class="action-btn ${u.status === 'active' ? 'delete' : 'view'}" onclick="App.toggleUserStatus(${u.id})" title="${u.status === 'active' ? 'Deactivate' : 'Activate'}">${u.status === 'active' ? '⊘' : '✓'}</button>
        <button class="action-btn delete" onclick="App.deleteUser(${u.id})" title="Delete">✕</button>
      </div></td>
    </tr>`).join('');
    App.updateBadges();
  },

  getAvatarColor(name) {
    const colors = ['#0d7a3e','#2563eb','#7c3aed','#dc2626','#f59e0b','#06b6d4','#ec4899'];
    let hash = 0; for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  },

  openUserModal(user) {
    const modal = document.getElementById('userModal');
    if (!modal) return;
    const isEdit = !!user;
    document.getElementById('userModalTitle').textContent = isEdit ? 'Edit User' : 'Create New User';
    document.getElementById('userId').value = isEdit ? user.id : '';
    document.getElementById('userName').value = isEdit ? user.name : '';
    document.getElementById('userEmail').value = isEdit ? user.email : '';
    document.getElementById('userPassword').value = '';
    document.getElementById('userPassword').required = !isEdit;
    document.getElementById('userRole').value = isEdit ? user.role : '';
    document.getElementById('userDept').value = isEdit ? user.department : '';
    document.getElementById('userPhone').value = isEdit ? user.phone : '';
    document.getElementById('userStatus').value = isEdit ? user.status : 'active';
    modal.classList.add('open');
  },

  closeUserModal() { document.getElementById('userModal')?.classList.remove('open'); },

  saveUser() {
    const id = document.getElementById('userId').value;
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const password = document.getElementById('userPassword').value;
    const role = document.getElementById('userRole').value;
    const department = document.getElementById('userDept').value;
    const phone = document.getElementById('userPhone').value.trim();
    const status = document.getElementById('userStatus').value;
    if (!name || !email || !role || !department) { App.notify.error('Please fill in all required fields'); return; }
    if (!id && (!password || password.length < 6)) { App.notify.error('Password is required (min 6 characters)'); return; }

    if (!id) {
      var token = sessionStorage.getItem('sa_token');
      if (token) {
        fetch('/api/v1/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
          body: JSON.stringify({
            employeeId: email.split('@')[0].toUpperCase(),
            name: name,
            email: email,
            password: password,
            role: role,
            phone: phone,
          }),
        })
        .then(function(r) { return r.json(); })
        .then(function(res) {
          if (res.success) {
            App.notify.success('User created in system successfully');
          } else {
            App.notify.error(res.message || 'Failed to create user in system');
          }
        })
        .catch(function() {
          App.notify.error('Cannot connect to server. User saved locally only.');
        });
      } else {
        App.notify.warning('No API token. User saved locally only.');
      }
      App.data.users.push({ id: App.data.users.length + 1, name, email, password, role, department, status, avatar: name.split(' ').map(w => w[0]).join('').substring(0,2).toUpperCase(), joined: new Date().toISOString().split('T')[0], phone });
      App.notify.success(`User ${name} created successfully`);
    } else {
      const u = App.data.users.find(u => u.id === parseInt(id));
      if (u) { Object.assign(u, { name, email, role, department, phone, status }); u.avatar = name.split(' ').map(w => w[0]).join('').substring(0,2).toUpperCase(); }
      App.notify.success(`User ${name} updated successfully`);
    }
    App.closeUserModal();
    App.renderUsers();
    App.updateBadges();
  },

  editUser(id) { const u = App.data.users.find(u => u.id === id); if (u) App.openUserModal(u); },
  toggleUserStatus(id) {
    const u = App.data.users.find(u => u.id === id);
    if (u) { u.status = u.status === 'active' ? 'inactive' : 'active'; App.notify.success(`${u.name} ${u.status === 'active' ? 'activated' : 'deactivated'}`); App.renderUsers(); }
  },
  deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    App.data.users = App.data.users.filter(u => u.id !== id);
    App.notify.success('User deleted successfully');
    App.renderUsers();
    App.updateBadges();
  },

  // ================================
  // KPI MANAGEMENT
  // ================================
  renderKPI() {
    const table = document.getElementById('kpiTableBody');
    if (!table) return;
    table.innerHTML = App.data.kpis.map(k => {
      const pct = Math.round((k.actual / k.target) * 100);
      const barClass = k.status === 'at-risk' ? 'danger' : (pct < 70 ? 'warning' : '');
      return `<tr>
        <td><strong>${k.name}</strong></td>
        <td>${k.department}</td>
        <td>${k.assignee}</td>
        <td>${k.period}</td>
        <td>${k.weight}</td>
        <td>${k.actual} / ${k.target} ${k.unit}</td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${Math.min(pct,100)}%"></div></div>
            <span style="font-size:12px;color:var(--gray-500)">${pct}%</span></td>
        <td><span class="status-badge ${k.status === 'on-track' ? 'status-active' : 'status-overdue'}">${k.status === 'on-track' ? 'On Track' : 'At Risk'}</span></td>
        <td><div class="action-btns">
          <button class="action-btn edit" onclick="App.editKPI(${k.id})" title="Edit">✎</button>
          <button class="action-btn delete" onclick="App.deleteKPI(${k.id})" title="Delete">✕</button>
        </div></td>
      </tr>`;
    }).join('');
    App.updateBadges();
  },

  openKPIModal(kpi) {
    const modal = document.getElementById('kpiModal');
    if (!modal) return;
    document.getElementById('kpiModalTitle').textContent = kpi ? 'Edit KPI' : 'Create New KPI';
    document.getElementById('kpiId').value = kpi ? kpi.id : '';
    document.getElementById('kpiName').value = kpi ? kpi.name : '';
    document.getElementById('kpiDept').value = kpi ? kpi.department : '';
    document.getElementById('kpiTarget').value = kpi ? kpi.target : '';
    document.getElementById('kpiActual').value = kpi ? kpi.actual : '';
    document.getElementById('kpiUnit').value = kpi ? kpi.unit : '';
    document.getElementById('kpiPeriod').value = kpi ? kpi.period : 'Monthly';
    document.getElementById('kpiAssignee').value = kpi ? kpi.assignee : '';
    document.getElementById('kpiWeight').value = kpi ? kpi.weight : 'Medium';
    modal.classList.add('open');
  },

  closeKPIModal() { document.getElementById('kpiModal')?.classList.remove('open'); },

  saveKPI() {
    const id = document.getElementById('kpiId').value;
    const name = document.getElementById('kpiName').value.trim();
    const department = document.getElementById('kpiDept').value;
    const target = parseFloat(document.getElementById('kpiTarget').value);
    const actual = parseFloat(document.getElementById('kpiActual').value);
    const unit = document.getElementById('kpiUnit').value.trim();
    const period = document.getElementById('kpiPeriod').value;
    const assignee = document.getElementById('kpiAssignee').value.trim();
    const weight = document.getElementById('kpiWeight').value;
    if (!name || !department || !target || !unit || !assignee) { App.notify.error('Please fill in all required fields'); return; }
    const status = actual >= target ? 'on-track' : (actual / target >= 0.8 ? 'on-track' : 'at-risk');
    if (id) {
      const k = App.data.kpis.find(k => k.id === parseInt(id));
      if (k) Object.assign(k, { name, department, target, actual, unit, period, assignee, weight, status });
      App.notify.success('KPI updated successfully');
    } else {
      App.data.kpis.push({ id: App.data.kpis.length + 1, name, department, target, actual, unit, period, assignee, weight, status });
      App.notify.success('KPI created successfully');
    }
    App.closeKPIModal();
    App.renderKPI();
  },

  editKPI(id) { const k = App.data.kpis.find(k => k.id === id); if (k) App.openKPIModal(k); },
  deleteKPI(id) { if (!confirm('Delete this KPI?')) return; App.data.kpis = App.data.kpis.filter(k => k.id !== id); App.notify.success('KPI deleted'); App.renderKPI(); },

  // ================================
  // COMPLIANCE MANAGEMENT
  // ================================
  renderCompliance() {
    const table = document.getElementById('complianceTableBody');
    if (!table) return;
    table.innerHTML = App.data.compliance.map(c => `<tr>
      <td><strong>${c.title}</strong><br><span style="font-size:12px;color:var(--gray-500)">${c.description.substring(0,60)}...</span></td>
      <td>${c.department}</td>
      <td>${c.assignee}</td>
      <td>${c.due}</td>
      <td><span class="status-badge ${c.priority === 'Critical' ? 'status-overdue' : (c.priority === 'High' ? 'status-pending' : 'status-active')}">${c.priority}</span></td>
      <td><span class="status-badge ${c.status === 'completed' ? 'status-approved' : (c.status === 'overdue' ? 'status-overdue' : (c.status === 'in-progress' ? 'status-pending' : 'status-inactive'))}">${c.status}</span></td>
      <td><div class="action-btns">
        <button class="action-btn edit" onclick="App.editCompliance(${c.id})" title="Edit">✎</button>
        ${c.status !== 'completed' ? `<button class="action-btn view" onclick="App.completeCompliance(${c.id})" title="Mark Complete">✓</button>` : ''}
        <button class="action-btn delete" onclick="App.deleteCompliance(${c.id})" title="Delete">✕</button>
      </div></td>
    </tr>`).join('');
  },

  openComplianceModal(task) {
    const modal = document.getElementById('complianceModal');
    if (!modal) return;
    document.getElementById('compModalTitle').textContent = task ? 'Edit Compliance Task' : 'Create Compliance Task';
    document.getElementById('compId').value = task ? task.id : '';
    document.getElementById('compTitle').value = task ? task.title : '';
    document.getElementById('compDept').value = task ? task.department : '';
    document.getElementById('compAssignee').value = task ? task.assignee : '';
    document.getElementById('compDue').value = task ? task.due : '';
    document.getElementById('compPriority').value = task ? task.priority : 'Medium';
    document.getElementById('compDesc').value = task ? task.description : '';
    modal.classList.add('open');
  },

  closeComplianceModal() { document.getElementById('complianceModal')?.classList.remove('open'); },

  saveCompliance() {
    const id = document.getElementById('compId').value;
    const title = document.getElementById('compTitle').value.trim();
    const department = document.getElementById('compDept').value;
    const assignee = document.getElementById('compAssignee').value.trim();
    const due = document.getElementById('compDue').value;
    const priority = document.getElementById('compPriority').value;
    const description = document.getElementById('compDesc').value.trim();
    if (!title || !department || !assignee || !due) { App.notify.error('Please fill in all required fields'); return; }
    if (id) {
      const c = App.data.compliance.find(c => c.id === parseInt(id));
      if (c) Object.assign(c, { title, department, assignee, due, priority, description });
      App.notify.success('Compliance task updated');
    } else {
      App.data.compliance.unshift({ id: App.data.compliance.length + 1, title, department, assignee, due, status: 'pending', priority, description });
      App.notify.success('Compliance task created');
    }
    App.closeComplianceModal();
    App.renderCompliance();
  },

  editCompliance(id) { const c = App.data.compliance.find(c => c.id === id); if (c) App.openComplianceModal(c); },
  completeCompliance(id) { const c = App.data.compliance.find(c => c.id === id); if (c) { c.status = 'completed'; App.notify.success('Task completed'); App.renderCompliance(); } },
  deleteCompliance(id) { if (!confirm('Delete this task?')) return; App.data.compliance = App.data.compliance.filter(c => c.id !== id); App.notify.success('Task deleted'); App.renderCompliance(); },

  // ================================
  // FINANCIAL APPROVAL CENTER
  // ================================
  renderFinance() {
    const d = App.data;
    const pending = d.transactions.filter(t => t.status === 'pending');
    const approved = d.transactions.filter(t => t.status === 'approved');
    const rejected = d.transactions.filter(t => t.status === 'rejected');
    const totalPending = pending.reduce((s, t) => s + t.amount, 0);
    const totalApproved = approved.reduce((s, t) => s + t.amount, 0);
    const totalRejected = rejected.reduce((s, t) => s + t.amount, 0);

    document.getElementById('financePending').textContent = pending.length;
    document.getElementById('financePendingAmount').textContent = '₹' + totalPending.toLocaleString('en-IN');
    document.getElementById('financeApprovedAmount').textContent = '₹' + totalApproved.toLocaleString('en-IN');
    document.getElementById('financeRejectedAmount').textContent = '₹' + totalRejected.toLocaleString('en-IN');

    const table = document.getElementById('financeTableBody');
    if (!table) return;
    table.innerHTML = d.transactions.map(t => {
      const statusClass = t.status === 'approved' ? 'status-approved' : (t.status === 'rejected' ? 'status-rejected' : 'status-pending');
      return `<tr>
        <td><strong>${t.vendor}</strong><br><span style="font-size:12px;color:var(--gray-500)">${t.description.substring(0,50)}</span></td>
        <td>${t.category}</td>
        <td>${t.department}</td>
        <td><strong>₹${t.amount.toLocaleString('en-IN')}</strong></td>
        <td>${t.submitted}</td>
        <td>${t.submittedBy}</td>
        <td><span class="status-badge ${statusClass}">${t.status}</span></td>
        <td>${t.status === 'pending' ? `<div class="action-btns"><button class="action-btn view" onclick="App.approveTransaction(${t.id})" title="Approve">✓</button><button class="action-btn delete" onclick="App.rejectTransaction(${t.id})" title="Reject">✕</button></div>` : '-'}</td>
      </tr>`;
    }).join('');
  },

  approveTransaction(id) {
    const t = App.data.transactions.find(t => t.id === id);
    if (t) { t.status = 'approved'; App.notify.success(`₹${t.amount.toLocaleString('en-IN')} approved for ${t.vendor}`); App.renderFinance(); }
  },
  rejectTransaction(id) {
    const t = App.data.transactions.find(t => t.id === id);
    if (t) { t.status = 'rejected'; App.notify.warning(`Transaction for ${t.vendor} rejected`); App.renderFinance(); }
  },

  // ================================
  // ANALYTICS
  // ================================
  renderAnalytics() {
    App.initAnalyticsCharts();
    const d = App.data;
    document.getElementById('analyticsTotalRevenue').textContent = '₹' + (d.revenue.total / 100000).toFixed(2) + 'L';
    document.getElementById('analyticsRevenueTarget').textContent = 'Target: ₹' + (d.revenue.target / 100000).toFixed(2) + 'L';
    document.getElementById('analyticsGrowth').textContent = '+' + d.revenue.growth + '%';
    document.getElementById('analyticsYoY').textContent = '+' + d.revenue.yoy + '% YoY';
    document.getElementById('analyticsTotalLeads').textContent = d.leads.total;
    document.getElementById('analyticsActiveLeads').textContent = d.leads.active;
    document.getElementById('analyticsConversion').textContent = d.leads.conversion + '%';
    document.getElementById('analyticsWasteTotal').textContent = d.wasteIntake.total.toLocaleString('en-IN');
    document.getElementById('analyticsRecycled').textContent = d.wasteIntake.recycled + '%';
    document.getElementById('analyticsRefurbTotal').textContent = d.refurbishment.total;
    document.getElementById('analyticsRefurbCompleted').textContent = d.refurbishment.completed;
    document.getElementById('analyticsQuality').textContent = d.refurbishment.quality + '%';
  },

  initAnalyticsCharts() {
    const cc = App.charts.getChartColors();
    const months = ['Jan','Feb','Mar','Apr','May','Jun'];

    const revCtx = document.getElementById('analyticsRevenueChart');
    if (revCtx) App.charts.create(revCtx, {
      type: 'bar', data: {
        labels: months,
        datasets: [
          { label: 'Revenue', data: [380,420,450,480,520,560], backgroundColor: cc.green, borderRadius: 4 },
          { label: 'Target', data: [400,450,470,500,550,580], backgroundColor: cc.greenBg, borderRadius: 4 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 100).toFixed(1) + 'L' } } } }
    });

    const leadCtx = document.getElementById('analyticsLeadChart');
    if (leadCtx) App.charts.create(leadCtx, {
      type: 'line', data: {
        labels: months,
        datasets: [
          { label: 'New Leads', data: [45,52,48,60,55,58], borderColor: cc.blue, backgroundColor: cc.blueBg, fill: true, tension: 0.4 },
          { label: 'Closed Deals', data: [18,22,20,25,23,28], borderColor: cc.green, backgroundColor: cc.greenBg, fill: true, tension: 0.4 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } } },
        scales: { y: { beginAtZero: true } } }
    });

    const wasteCtx = document.getElementById('analyticsWasteChart');
    if (wasteCtx) App.charts.create(wasteCtx, {
      type: 'doughnut', data: {
        labels: ['Recycled', 'Diverted', 'Landfill'],
        datasets: [{ data: [82, 6, 12], backgroundColor: [cc.green, cc.blue, cc.red], borderWidth: 0 }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 12 } } } } }
    });

    const refCtx = document.getElementById('analyticsRefurbChart');
    if (refCtx) App.charts.create(refCtx, {
      type: 'line', data: {
        labels: months,
        datasets: [{
          label: 'Refurbished Units', data: [180,195,210,225,240,260],
          borderColor: cc.purple, backgroundColor: cc.purpleBg, fill: true, tension: 0.4,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } } },
        scales: { y: { beginAtZero: true } } }
    });
  },

  // ================================
  // DEPARTMENT ANALYTICS
  // ================================
  renderDepartment() {
    const grid = document.getElementById('deptGrid');
    if (!grid) return;
    const deptIcons = { 'Operations': '🏭', 'Sales': '📈', 'Finance': '💰', 'Compliance': '📋', 'Logistics': '🚚', 'HR': '👥', 'IT': '💻' };
    const deptColors = { 'Operations': '#e8f5ee', 'Sales': '#eff6ff', 'Finance': '#f3e8ff', 'Compliance': '#fffbeb', 'Logistics': '#fef2f2', 'HR': '#ecfeff', 'IT': '#fdf2f8' };
    grid.innerHTML = App.data.departments.map(d => {
      const progressClass = d.kpi < 70 ? 'danger' : (d.kpi < 85 ? 'warning' : '');
      return `<div class="dept-card">
        <div class="dept-card-header">
          <div class="dept-icon" style="background:${deptColors[d.name] || '#e8f5ee'}">${deptIcons[d.name] || '📊'}</div>
          <div><div class="dept-name">${d.name}</div><div class="dept-members">${d.headcount} team members</div></div>
        </div>
        <div class="dept-stats">
          <div class="dept-stat"><div class="dept-stat-value">${d.leads || '-'}</div><div class="dept-stat-label">Leads</div></div>
          <div class="dept-stat"><div class="dept-stat-value">₹${(d.revenue / 100000).toFixed(1)}L</div><div class="dept-stat-label">Revenue</div></div>
          <div class="dept-stat"><div class="dept-stat-value">${d.kpi}%</div><div class="dept-stat-label">KPI Score</div></div>
          <div class="dept-stat"><div class="dept-stat-value">${d.headcount}</div><div class="dept-stat-label">Headcount</div></div>
        </div>
        <div class="dept-progress">
          <div class="flex-between"><span style="font-size:12px;color:var(--gray-500)">Performance</span><span style="font-size:12px;font-weight:600">${d.kpi}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill ${progressClass}" style="width:${d.kpi}%;background:${d.color}"></div></div>
        </div>
      </div>`;
    }).join('');
    App.initDeptChart();
  },

  initDeptChart() {
    const ctx = document.getElementById('deptComparisonChart');
    if (!ctx) return;
    const d = App.data.departments;
    App.charts.create(ctx, {
      type: 'bar', data: {
        labels: d.map(d => d.name),
        datasets: [
          { label: 'KPI Score', data: d.map(d => d.kpi), backgroundColor: d.map(d => d.color), borderRadius: 4 },
          { label: 'Headcount', data: d.map(d => d.headcount), backgroundColor: 'rgba(156,163,175,0.3)', borderRadius: 4 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16, font: { size: 12 } } } },
        scales: { y: { beginAtZero: true } } }
    });
  },

  // ================================
  // REPORTS CENTER
  // ================================
  renderReports() {
    const grid = document.getElementById('reportGrid');
    if (!grid) return;
    const reports = [
      { icon: '📊', iconBg: '#e8f5ee', title: 'Executive Summary', desc: 'High-level overview of all operations, revenue, and KPIs for executive decision-making.', pages: 12, updated: '2 days ago' },
      { icon: '💰', iconBg: '#eff6ff', title: 'Financial Report', desc: 'Detailed financial analysis including revenue breakdown, expenses, and profit margins.', pages: 24, updated: '1 week ago' },
      { icon: '♻️', iconBg: '#f0fdf4', title: 'Sustainability Impact', desc: 'Environmental impact assessment including waste diversion rates and carbon footprint.', pages: 18, updated: '3 days ago' },
      { icon: '📋', iconBg: '#fffbeb', title: 'Compliance Summary', desc: 'Regulatory compliance status, audit findings, and remediation行动计划.', pages: 8, updated: '5 days ago' },
      { icon: '👥', iconBg: '#f3e8ff', title: 'Department Performance', desc: 'Department-wise KPI attainment, resource utilization, and productivity metrics.', pages: 16, updated: '1 week ago' },
      { icon: '📈', iconBg: '#fef2f2', title: 'Sales Pipeline', desc: 'End-to-end sales funnel analysis with conversion rates and revenue projections.', pages: 10, updated: '4 days ago' },
      { icon: '🚚', iconBg: '#ecfeff', title: 'Logistics & Inventory', desc: 'Supply chain efficiency, inventory turnover, fleet utilization, and warehouse metrics.', pages: 14, updated: '6 days ago' },
      { icon: '🏭', iconBg: '#fdf2f8', title: 'Operations Report', desc: 'Plant operations, waste processing throughput, refurbishment output, and quality metrics.', pages: 20, updated: '1 week ago' },
      { icon: '🎯', iconBg: '#f5f5ff', title: 'KPI Dashboard Export', desc: 'Complete KPI tracking report with trends, forecasts, and variance analysis.', pages: 6, updated: '2 days ago' },
      { icon: '📅', iconBg: '#fff7ed', title: 'Quarterly Review', desc: 'Q2 2026 comprehensive business review including achievements, challenges, and outlook.', pages: 32, updated: 'Today' },
    ];
    grid.innerHTML = reports.map(r => `<div class="report-card" onclick="App.notify.info('Report download started')">
      <div class="report-icon" style="background:${r.iconBg}">${r.icon}</div>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      <div class="report-meta"><span>📄 ${r.pages} pages</span><span>🕐 ${r.updated}</span></div>
      <div class="report-actions">
        <button class="btn btn-primary btn-xs" onclick="event.stopPropagation();App.notify.success('Report downloaded as PDF')">Download PDF</button>
        <button class="btn btn-secondary btn-xs" onclick="event.stopPropagation();App.notify.info('Report preview opened')">Preview</button>
        <button class="btn btn-secondary btn-xs" onclick="event.stopPropagation();App.notify.info('Report shared via email')">Share</button>
      </div>
    </div>`).join('');
  },

  // ================================
  // INIT
  // ================================
  init() {
    // Check auth
    const session = App.auth.getSession();
    if (session) {
      App.currentUser = session;
    } else {
      const path = window.location.pathname;
      if (!path.includes('login.html')) {
        window.location.href = '../login.html';
        return;
      }
    }

    // Set user info
    document.querySelectorAll('.admin-name').forEach(el => { if (App.currentUser) el.textContent = App.currentUser.name; });
    document.querySelectorAll('.admin-role').forEach(el => { if (App.currentUser) el.textContent = App.currentUser.role; });
    if (App.currentUser) {
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = App.currentUser.name.split(' ').map(w => w[0]).join('');
      });
    }

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) App.navigate(item.dataset.page); });
    });

    // Menu toggle
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });

    // Logout
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { App.auth.logout(); window.location.href = '../index.html'; });
    });

    // Load initial page
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page') || 'dashboard';
    App.navigate(page);

    // Notifications
    const notifCount = App.data.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.notif-count').forEach(el => { el.textContent = notifCount; });

    // Update sidebar badges
    App.updateBadges();
  },

  updateBadges() {
    const el = id => document.getElementById(id);
    const userBadge = el('userCountBadge'); if(userBadge) userBadge.textContent = App.data.users.length;
    const kpiBadge = el('kpiCountBadge'); if(kpiBadge) kpiBadge.textContent = App.data.kpis.length;
    const compBadge = el('compCountBadge'); if(compBadge) compBadge.textContent = App.data.compliance.filter(c => c.status === 'pending' || c.status === 'overdue').length;
    const finBadge = el('financeCountBadge'); if(finBadge) finBadge.textContent = App.data.transactions.filter(t => t.status === 'pending').length;
    const userCount = document.getElementById('userCount'); if(userCount) userCount.textContent = App.data.users.length;
    const compCount = document.getElementById('compCount'); if(compCount) compCount.textContent = App.data.compliance.length;
  }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => App.init());
