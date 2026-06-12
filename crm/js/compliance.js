// ============================
// GREEN ERA RECYCLERS - COMPLIANCE MODULE
// ============================
const COMP = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  compUsers: [
    { id: 'CMP001', name: 'Carol Davis', email: 'carol@greenrecyclers.com', password: 'Carol@123', role: 'Compliance Officer' },
    { id: 'CMP002', name: 'Robert Chen', email: 'robert@greenrecyclers.com', password: 'Robert@123', role: 'Compliance Officer' },
  ],

  // Shared task data stored in localStorage (read/write by both Super Admin & Compliance)
  TASK_KEY: 'ger_compliance_tasks',
  EVIDENCE_KEY: 'ger_compliance_evidence',

  loadTasks() {
    const stored = localStorage.getItem(COMP.TASK_KEY);
    if (stored) { COMP.tasks = JSON.parse(stored); return; }
    COMP.seedTasks();
  },

  saveTasks() {
    localStorage.setItem(COMP.TASK_KEY, JSON.stringify(COMP.tasks));
  },

  loadEvidence() {
    const stored = localStorage.getItem(COMP.EVIDENCE_KEY);
    COMP.evidence = stored ? JSON.parse(stored) : [];
  },

  saveEvidence() {
    localStorage.setItem(COMP.EVIDENCE_KEY, JSON.stringify(COMP.evidence));
  },

  seedTasks() {
    COMP.tasks = [
      { id: 'CT-1001', name: 'EPA Waste Audit - Q2', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-30', priority: 'High', status: 'in-progress', created: '2026-06-01', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Complete quarterly EPA waste management audit for all recycling facilities.' },
      { id: 'CT-1002', name: 'Safety Training Certification', department: 'Operations', assignee: 'Alice Johnson', due: '2026-07-15', priority: 'Critical', status: 'pending', created: '2026-06-02', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Renew safety training certification for all operations staff. Includes hazardous material handling.' },
      { id: 'CT-1003', name: 'Emissions Report Submission', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-10', priority: 'High', status: 'overdue', created: '2026-05-15', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Submit quarterly emissions report to environmental regulatory body.' },
      { id: 'CT-1004', name: 'Hazardous Material Handling Review', department: 'Logistics', assignee: 'Eva Martinez', due: '2026-07-01', priority: 'Medium', status: 'pending', created: '2026-06-05', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Review and update hazardous material handling and storage procedures.' },
      { id: 'CT-1005', name: 'Recycling Facility Inspection', department: 'Operations', assignee: 'Alice Johnson', due: '2026-06-20', priority: 'High', status: 'in-progress', created: '2026-05-20', createdBy: 'Super Admin', verifiedBy: 'Carol Davis', closedAt: null, description: 'Schedule and conduct annual recycling facility structural and equipment inspection.' },
      { id: 'CT-1006', name: 'Data Privacy Compliance Check', department: 'IT', assignee: 'Grace Kim', due: '2026-07-30', priority: 'Medium', status: 'pending', created: '2026-06-08', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Ensure all customer and partner data handling meets GDPR and local privacy regulations.' },
      { id: 'CT-1007', name: 'Waste Water Treatment Report', department: 'Compliance', assignee: 'Carol Davis', due: '2026-06-05', priority: 'Critical', status: 'overdue', created: '2026-05-10', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'File monthly waste water treatment compliance report with environmental agency.' },
      { id: 'CT-1008', name: 'Chemical Storage Inventory', department: 'Operations', assignee: 'Alice Johnson', due: '2026-08-01', priority: 'Low', status: 'pending', created: '2026-06-10', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Complete annual chemical storage inventory and safety data sheet audit.' },
      { id: 'CT-1009', name: 'Air Quality Monitoring', department: 'Compliance', assignee: 'Robert Chen', due: '2026-06-25', priority: 'High', status: 'in-progress', created: '2026-06-01', createdBy: 'Super Admin', verifiedBy: null, closedAt: null, description: 'Conduct monthly air quality monitoring at all processing plant locations.' },
      { id: 'CT-1010', name: 'Waste Diversion Report', department: 'Logistics', assignee: 'Eva Martinez', due: '2026-07-10', priority: 'Medium', status: 'completed', created: '2026-05-01', createdBy: 'Super Admin', verifiedBy: 'Carol Davis', closedAt: '2026-06-01', description: 'Compile and submit monthly waste diversion rate report.' },
    ];
    COMP.saveTasks();
    // Seed some evidence
    COMP.loadEvidence();
    if (COMP.evidence.length === 0) {
      COMP.evidence = [
        { id: 1, taskId: 'CT-1005', type: 'Document', name: 'Inspection_Report_Q2.pdf', uploadedBy: 'Carol Davis', date: '2026-06-15', notes: 'Facility inspection findings and recommendations.' },
        { id: 2, taskId: 'CT-1010', type: 'Report', name: 'Waste_Diversion_May.xlsx', uploadedBy: 'Eva Martinez', date: '2026-06-01', notes: 'Monthly waste diversion calculations.' },
      ];
      COMP.saveEvidence();
    }
  },

  // Waste intake data (shared via localStorage)
  INTAKE_KEY: 'ger_waste_intake',
  loadWasteIntake() {
    const stored = localStorage.getItem(COMP.INTAKE_KEY);
    if (stored) { COMP.wasteIntake = JSON.parse(stored); return; }
    COMP.seedWasteIntake();
  },
  saveWasteIntake() {
    localStorage.setItem(COMP.INTAKE_KEY, JSON.stringify(COMP.wasteIntake));
  },
  seedWasteIntake() {
    const months = ['Jan','Feb','Mar','Apr','May','Jun'];
    const cats = ['E-Waste', 'Metals', 'Plastics', 'Paper', 'Glass', 'Mixed'];
    COMP.wasteIntake = months.map((m, mi) => ({
      month: m, monthIdx: mi + 1,
      categories: cats.map((c, ci) => ({
        category: c, received: Math.round(200 + Math.random() * 800), processed: Math.round(150 + Math.random() * 700),
        recycled: Math.round(100 + Math.random() * 500),
      })),
      totalReceived: 0, totalProcessed: 0, totalRecycled: 0,
    }));
    COMP.wasteIntake.forEach(w => {
      w.totalReceived = w.categories.reduce((s, c) => s + c.received, 0);
      w.totalProcessed = w.categories.reduce((s, c) => s + c.processed, 0);
      w.totalRecycled = w.categories.reduce((s, c) => s + c.recycled, 0);
    });
    COMP.saveWasteIntake();
  },

  // KPI data from main system (shared)
  KPI_KEY: 'ger_kpi_data',
  loadKPI() {
    const stored = localStorage.getItem(COMP.KPI_KEY);
    if (stored) { COMP.kpiData = JSON.parse(stored); return; }
    COMP.seedKPI();
  },
  saveKPI() {
    localStorage.setItem(COMP.KPI_KEY, JSON.stringify(COMP.kpiData));
  },
  seedKPI() {
    COMP.kpiData = [
      { id: 1, name: 'Monthly Lead Target', department: 'Sales', target: 120, actual: 98, unit: 'leads', status: 'on-track' },
      { id: 2, name: 'Waste Processing Rate', department: 'Operations', target: 500, actual: 420, unit: 'tons', status: 'on-track' },
      { id: 3, name: 'Revenue Growth', department: 'Finance', target: 15, actual: 12, unit: '%', status: 'on-track' },
      { id: 4, name: 'Compliance Score', department: 'Compliance', target: 100, actual: 88, unit: '%', status: 'at-risk' },
      { id: 5, name: 'Collection Efficiency', department: 'Logistics', target: 95, actual: 91, unit: '%', status: 'on-track' },
      { id: 6, name: 'Refurbishment Output', department: 'Operations', target: 200, actual: 165, unit: 'units', status: 'on-track' },
      { id: 7, name: 'Customer Satisfaction', department: 'Sales', target: 4.5, actual: 4.2, unit: 'rating', status: 'on-track' },
      { id: 8, name: 'Safety Incidents', department: 'Operations', target: 0, actual: 1, unit: 'incidents', status: 'at-risk' },
    ];
    COMP.saveKPI();
  },

  notifications: [
    { id: 1, type: 'warning', title: 'Overdue Tasks', message: '2 compliance tasks are overdue and need immediate attention', time: '1 hour ago', read: false },
    { id: 2, type: 'info', title: 'Task Review Pending', message: '3 tasks are pending your review and verification', time: '3 hours ago', read: false },
    { id: 3, type: 'success', title: 'Waste Intake Updated', message: 'June waste intake data has been recorded', time: '1 day ago', read: true },
    { id: 4, type: 'warning', title: 'KPI At Risk', message: 'Compliance Score KPI is at 88% - below target', time: '2 days ago', read: true },
  ],

  // ================================
  // AUTH
  // ================================
  auth: {
    login(email, password) {
      const user = COMP.compUsers.find(u => u.email === email && u.password === password);
      if (user) {
        sessionStorage.setItem('comp_session', JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role }));
        COMP.currentUser = user;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('comp_session'); COMP.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('comp_session'); return s ? JSON.parse(s) : null; },
    isLoggedIn() { return sessionStorage.getItem('comp_session') !== null; },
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
    colors: { green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', gray: '#9ca3af', orange: '#ea580c',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)' },
  },

  // ================================
  // NAVIGATION
  // ================================
  navigate(page) {
    COMP.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') COMP.renderDashboard();
    else if (page === 'tasks') COMP.renderTasks();
    else if (page === 'department') COMP.renderDepartmentVerification();
    else if (page === 'waste') COMP.renderWasteMonitoring();
    else if (page === 'kpi') COMP.renderKPIStatus();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },

  renderCurrentPage() { COMP.navigate(COMP.currentPage); },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const tasks = COMP.tasks;
    const openTasks = tasks.filter(t => t.status !== 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const overdue = tasks.filter(t => t.status === 'overdue').length;

    document.getElementById('compOpenTasks').textContent = openTasks;
    document.getElementById('compPendingTasks').textContent = pending;
    document.getElementById('compCompletedTasks').textContent = completed;
    document.getElementById('compOverdueTasks').textContent = overdue;

    // Department Activity Status
    const deptAct = document.getElementById('compDeptActivity');
    if (deptAct) {
      const depts = {};
      COMP.tasks.forEach(t => {
        if (!depts[t.department]) depts[t.department] = { total: 0, completed: 0, overdue: 0, pending: 0 };
        depts[t.department].total++;
        if (t.status === 'completed') depts[t.department].completed++;
        else if (t.status === 'overdue') depts[t.department].overdue++;
        else depts[t.department].pending++;
      });
      const deptIcons = { 'Compliance': '📋', 'Operations': '🏭', 'Logistics': '🚚', 'IT': '💻', 'Sales': '📈', 'Finance': '💰' };
      deptAct.innerHTML = Object.entries(depts).map(([name, d]) => {
        const rate = d.total > 0 ? Math.round((d.completed / d.total) * 100) : 0;
        return `<div class="flex-between" style="padding:10px 0;border-bottom:1px solid var(--gray-50)">
          <div><span style="font-size:18px;margin-right:8px">${deptIcons[name] || '📋'}</span><strong>${name}</strong>
          <span style="font-size:12px;color:var(--gray-500);margin-left:8px">${d.total} tasks</span></div>
          <div style="text-align:right">${d.overdue > 0 ? `<span class="status-badge status-overdue" style="font-size:11px">${d.overdue} overdue</span> ` : ''}
          <span style="font-size:13px;font-weight:600;color:${rate >= 80 ? 'var(--success)' : rate >= 50 ? 'var(--accent)' : 'var(--danger)'}">${rate}%</span></div>
        </div>`;
      }).join('');
    }

    // Waste Intake Summary
    const wasteSummary = document.getElementById('compWasteSummary');
    if (wasteSummary) {
      const latest = COMP.wasteIntake[COMP.wasteIntake.length - 1];
      const totalAll = COMP.wasteIntake.reduce((s, w) => s + w.totalReceived, 0);
      const processedAll = COMP.wasteIntake.reduce((s, w) => s + w.totalProcessed, 0);
      const recycledAll = COMP.wasteIntake.reduce((s, w) => s + w.totalRecycled, 0);
      const recycleRate = processedAll > 0 ? Math.round((recycledAll / processedAll) * 100) : 0;
      wasteSummary.innerHTML = `
        <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);gap:12px">
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--primary)">${(totalAll / 1000).toFixed(1)}K</div>
            <div style="font-size:12px;color:var(--gray-500)">Total Received (tons)</div>
          </div>
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--info)">${(processedAll / 1000).toFixed(1)}K</div>
            <div style="font-size:12px;color:var(--gray-500)">Total Processed (tons)</div>
          </div>
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--success)">${recycleRate}%</div>
            <div style="font-size:12px;color:var(--gray-500)">Recycling Rate</div>
          </div>
        </div>
        <div style="margin-top:12px;font-size:12px;color:var(--gray-500)">Latest: ${latest.month} - ${latest.totalReceived.toLocaleString()} tons received, ${latest.totalRecycled.toLocaleString()} tons recycled</div>
      `;
    }

    // KPI Compliance Status summary
    const kpiSummary = document.getElementById('compKpiSummary');
    if (kpiSummary) {
      const total = COMP.kpiData.length;
      const atRisk = COMP.kpiData.filter(k => k.status === 'at-risk').length;
      kpiSummary.innerHTML = `
        <div class="stats-grid" style="grid-template-columns:repeat(3,1fr);gap:12px">
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--gray-900)">${total}</div>
            <div style="font-size:12px;color:var(--gray-500)">Total KPIs</div>
          </div>
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--success)">${total - atRisk}</div>
            <div style="font-size:12px;color:var(--gray-500)">On Track</div>
          </div>
          <div style="background:var(--gray-50);padding:12px;border-radius:8px;text-align:center">
            <div style="font-size:24px;font-weight:800;color:var(--danger)">${atRisk}</div>
            <div style="font-size:12px;color:var(--gray-500)">At Risk</div>
          </div>
        </div>`;
    }

    COMP.initDashboardCharts();
  },

  initDashboardCharts() {
    const cc = COMP.charts.colors;

    // Task Status Distribution
    const taskCtx = document.getElementById('compTaskStatusChart');
    if (taskCtx) {
      const pending = COMP.tasks.filter(t => t.status === 'pending').length;
      const inProgress = COMP.tasks.filter(t => t.status === 'in-progress').length;
      const completed = COMP.tasks.filter(t => t.status === 'completed').length;
      const overdue = COMP.tasks.filter(t => t.status === 'overdue').length;
      COMP.charts.create(taskCtx, {
        type: 'doughnut', data: {
          labels: ['Pending', 'In Progress', 'Completed', 'Overdue'],
          datasets: [{ data: [pending, inProgress, completed, overdue], backgroundColor: [cc.yellow, cc.blue, cc.green, cc.red], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Waste Intake Trend
    const wasteCtx = document.getElementById('compWasteTrendChart');
    if (wasteCtx) {
      COMP.charts.create(wasteCtx, {
        type: 'bar', data: {
          labels: COMP.wasteIntake.map(w => w.month),
          datasets: [
            { label: 'Received', data: COMP.wasteIntake.map(w => Math.round(w.totalReceived / 10) * 10), backgroundColor: cc.blueBg, borderColor: cc.blue, borderWidth: 1, borderRadius: 3 },
            { label: 'Recycled', data: COMP.wasteIntake.map(w => Math.round(w.totalRecycled / 10) * 10), backgroundColor: cc.greenBg, borderColor: cc.green, borderWidth: 1, borderRadius: 3 },
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } },
          scales: { y: { beginAtZero: true, ticks: { callback: v => v + ' tons' } } } }
      });
    }

    // KPI Compliance Chart
    const kpiCtx = document.getElementById('compKpiChart');
    if (kpiCtx) {
      COMP.charts.create(kpiCtx, {
        type: 'bar', data: {
          labels: COMP.kpiData.map(k => k.name.substring(0, 12) + '…'),
          datasets: [{
            label: 'Achievement %',
            data: COMP.kpiData.map(k => Math.round((k.actual / k.target) * 100)),
            backgroundColor: COMP.kpiData.map(k => k.status === 'on-track' ? cc.green : cc.red),
            borderRadius: 4,
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } },
          scales: { x: { beginAtZero: true, max: 110, ticks: { callback: v => v + '%' } } } }
      });
    }
  },

  // ================================
  // TASKS
  // ================================
  renderTasks(filter) {
    const table = document.getElementById('compTasksTableBody');
    if (!table) return;
    let tasks = COMP.tasks;
    if (filter === 'pending') tasks = tasks.filter(t => t.status === 'pending');
    else if (filter === 'completed') tasks = tasks.filter(t => t.status === 'completed');
    else if (filter === 'overdue') tasks = tasks.filter(t => t.status === 'overdue');
    else if (filter === 'open') tasks = tasks.filter(t => t.status !== 'completed');

    table.innerHTML = tasks.map(t => {
      const evidence = COMP.evidence.filter(e => e.taskId === t.id);
      return `<tr>
        <td><strong>${t.id}</strong></td>
        <td><strong>${t.name}</strong><br><span style="font-size:12px;color:var(--gray-500)">${t.description.substring(0, 50)}${t.description.length > 50 ? '...' : ''}</span></td>
        <td>${t.department}</td>
        <td>${t.assignee}</td>
        <td>${t.due}</td>
        <td><span class="status-badge ${t.priority === 'Critical' ? 'status-overdue' : (t.priority === 'High' ? 'status-pending' : 'status-active')}">${t.priority}</span></td>
        <td><span class="status-badge ${t.status === 'completed' ? 'status-approved' : (t.status === 'overdue' ? 'status-overdue' : (t.status === 'in-progress' ? 'status-pending' : 'status-inactive'))}">${t.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="action-btn view" onclick="COMP.viewTask('${t.id}')" title="View">🔍</button>
            ${t.status === 'pending' ? `<button class="action-btn edit" onclick="COMP.startTask('${t.id}')" title="Start Review">▶</button>` : ''}
            ${t.status === 'in-progress' ? `<button class="action-btn edit" onclick="COMP.openEvidenceUpload('${t.id}')" title="Upload Evidence">📎</button>` : ''}
            ${t.status === 'in-progress' ? `<button class="action-btn view" onclick="COMP.closeTask('${t.id}')" title="Close Task">✓</button>` : ''}
            <button class="action-btn" onclick="COMP.viewEvidence('${t.id}')" title="View Evidence (${evidence.length})">📄</button>
          </div>
          ${evidence.length > 0 ? `<div style="font-size:11px;color:var(--gray-400);margin-top:4px">${evidence.length} evidence file(s)</div>` : ''}
        </td>
      </tr>`;
    }).join('');
    document.getElementById('compTasksCount').textContent = tasks.length;
    COMP.updateBadges();
  },

  viewTask(id) {
    const t = COMP.tasks.find(task => task.id === id);
    if (!t) return;
    const modal = document.getElementById('taskModal');
    if (!modal) return;
    const evidence = COMP.evidence.filter(e => e.taskId === id);
    document.getElementById('taskModalTitle').textContent = `${t.id} - ${t.name}`;
    document.getElementById('taskModalBody').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div><div style="font-size:12px;color:var(--gray-500)">Department</div><div style="font-weight:600">${t.department}</div></div>
        <div><div style="font-size:12px;color:var(--gray-500)">Assignee</div><div style="font-weight:600">${t.assignee}</div></div>
        <div><div style="font-size:12px;color:var(--gray-500)">Due Date</div><div style="font-weight:600">${t.due}</div></div>
        <div><div style="font-size:12px;color:var(--gray-500)">Priority</div><div><span class="status-badge ${t.priority === 'Critical' ? 'status-overdue' : (t.priority === 'High' ? 'status-pending' : 'status-active')}">${t.priority}</span></div></div>
        <div><div style="font-size:12px;color:var(--gray-500)">Status</div><div><span class="status-badge ${t.status === 'completed' ? 'status-approved' : (t.status === 'overdue' ? 'status-overdue' : (t.status === 'in-progress' ? 'status-pending' : 'status-inactive'))}">${t.status}</span></div></div>
        <div><div style="font-size:12px;color:var(--gray-500)">Created By</div><div style="font-weight:600">${t.createdBy}</div></div>
      </div>
      <div style="background:var(--gray-50);padding:16px;border-radius:8px;margin-bottom:16px">
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">Description</div>
        <div style="font-size:14px">${t.description}</div>
      </div>
      ${t.verifiedBy ? `<div style="background:#e8f5ee;padding:12px;border-radius:8px;margin-bottom:16px;font-size:13px">✅ Verified by: <strong>${t.verifiedBy}</strong></div>` : ''}
      ${t.closedAt ? `<div style="background:#e8f5ee;padding:12px;border-radius:8px;margin-bottom:16px;font-size:13px">✅ Closed on: <strong>${t.closedAt}</strong></div>` : ''}
      <div class="info-card" style="padding:16px">
        <div class="flex-between"><h4 style="font-size:14px;font-weight:700">📎 Evidence (${evidence.length})</h4>
        ${t.status === 'in-progress' ? `<button class="btn btn-primary btn-xs" onclick="COMP.openEvidenceUpload('${t.id}')">+ Add Evidence</button>` : ''}</div>
        ${evidence.length > 0 ? evidence.map(e => `
          <div class="flex-between" style="padding:10px 0;border-bottom:1px solid var(--gray-50)">
            <div><strong style="font-size:14px">${e.name}</strong><br><span style="font-size:12px;color:var(--gray-500)">${e.type} · ${e.date} · ${e.uploadedBy}</span></div>
            <span class="status-badge status-active" style="font-size:11px">${e.type}</span>
          </div>
        `).join('') : '<p style="font-size:13px;color:var(--gray-400);text-align:center;padding:12px">No evidence uploaded yet</p>'}
      </div>
    `;
    modal.classList.add('open');
  },

  closeTaskModal() { document.getElementById('taskModal')?.classList.remove('open'); },

  startTask(id) {
    const t = COMP.tasks.find(task => task.id === id);
    if (!t) return;
    t.status = 'in-progress';
    COMP.saveTasks();
    COMP.notify.success(`Task ${id} moved to In Progress`);
    COMP.renderCurrentPage();
  },

  closeTask(id) {
    const t = COMP.tasks.find(task => task.id === id);
    if (!t) return;
    if (!confirm(`Close task ${id}? Make sure all evidence has been uploaded.`)) return;
    t.status = 'completed';
    t.verifiedBy = COMP.currentUser?.name || 'Compliance Officer';
    t.closedAt = new Date().toISOString().split('T')[0];
    COMP.saveTasks();
    COMP.notify.success(`Task ${id} closed successfully`);
    COMP.renderCurrentPage();
  },

  // ================================
  // EVIDENCE UPLOAD
  // ================================
  openEvidenceUpload(taskId) {
    const modal = document.getElementById('evidenceModal');
    if (!modal) return;
    document.getElementById('evTaskId').value = taskId;
    document.getElementById('evModalTitle').textContent = `Upload Evidence - ${taskId}`;
    document.getElementById('evName').value = '';
    document.getElementById('evType').value = 'Document';
    document.getElementById('evNotes').value = '';
    modal.classList.add('open');
  },

  closeEvidenceModal() { document.getElementById('evidenceModal')?.classList.remove('open'); },

  saveEvidence() {
    const taskId = document.getElementById('evTaskId').value;
    const name = document.getElementById('evName').value.trim();
    const type = document.getElementById('evType').value;
    const notes = document.getElementById('evNotes').value.trim();
    if (!name) { COMP.notify.error('Please enter a file/document name'); return; }
    const t = COMP.tasks.find(task => task.id === taskId);
    COMP.evidence.push({
      id: COMP.evidence.length + 1,
      taskId,
      type,
      name: name + (type === 'Image' ? '.jpg' : type === 'PDF' ? '.pdf' : type === 'Document' ? '.docx' : '.xlsx'),
      uploadedBy: COMP.currentUser?.name || 'Compliance Officer',
      date: new Date().toISOString().split('T')[0],
      notes,
    });
    COMP.saveEvidence();
    COMP.closeEvidenceModal();
    COMP.notify.success(`Evidence "${name}" uploaded for ${taskId}`);
    COMP.renderCurrentPage();
  },

  viewEvidence(taskId) {
    const evidence = COMP.evidence.filter(e => e.taskId === taskId);
    if (evidence.length === 0) { COMP.notify.info('No evidence uploaded for this task'); return; }
    const list = evidence.map(e => `• ${e.name} (${e.type}) - ${e.uploadedBy} on ${e.date}${e.notes ? ': ' + e.notes : ''}`).join('\n');
    COMP.notify.info(`Evidence for ${taskId}:\n${list}`);
    // Also show in a simple alert-style
    const t = COMP.tasks.find(task => task.id === taskId);
    const modal = document.getElementById('taskModal');
    if (modal?.classList.contains('open')) {
      // Refresh the task view
      COMP.viewTask(taskId);
    }
  },

  // ================================
  // DEPARTMENT VERIFICATION
  // ================================
  renderDepartmentVerification() {
    const grid = document.getElementById('compDeptGrid');
    if (!grid) return;
    const deptIcons = { 'Compliance': '📋', 'Operations': '🏭', 'Logistics': '🚚', 'IT': '💻', 'Sales': '📈', 'Finance': '💰' };
    const deptColors = { 'Compliance': '#fffbeb', 'Operations': '#e8f5ee', 'Logistics': '#fef2f2', 'IT': '#fdf2f8', 'Sales': '#eff6ff', 'Finance': '#f3e8ff' };

    const deptMap = {};
    COMP.tasks.forEach(t => {
      if (!deptMap[t.department]) deptMap[t.department] = { name: t.department, tasks: [], completedCount: 0, overdueCount: 0, pendingCount: 0, inProgressCount: 0 };
      deptMap[t.department].tasks.push(t);
      if (t.status === 'completed') deptMap[t.department].completedCount++;
      else if (t.status === 'overdue') deptMap[t.department].overdueCount++;
      else if (t.status === 'in-progress') deptMap[t.department].inProgressCount++;
      else deptMap[t.department].pendingCount++;
    });

    grid.innerHTML = Object.values(deptMap).map(d => {
      const total = d.tasks.length;
      const completionRate = total > 0 ? Math.round((d.completedCount / total) * 100) : 0;
      const rateClass = completionRate >= 80 ? '' : (completionRate >= 50 ? 'warning' : 'danger');
      const recentTask = d.tasks.sort((a, b) => b.due.localeCompare(a.due))[0];
      return `<div class="dept-card">
        <div class="dept-card-header">
          <div class="dept-icon" style="background:${deptColors[d.name] || '#f9fafb'}">${deptIcons[d.name] || '📋'}</div>
          <div><div class="dept-name">${d.name}</div><div class="dept-members">${total} task(s) · ${d.completedCount} completed</div></div>
        </div>
        <div class="dept-stats">
          <div class="dept-stat"><div class="dept-stat-value" style="color:var(--yellow)">${d.pendingCount}</div><div class="dept-stat-label">Pending</div></div>
          <div class="dept-stat"><div class="dept-stat-value" style="color:var(--blue)">${d.inProgressCount}</div><div class="dept-stat-label">In Progress</div></div>
          <div class="dept-stat"><div class="dept-stat-value" style="color:var(--success)">${d.completedCount}</div><div class="dept-stat-label">Completed</div></div>
          <div class="dept-stat"><div class="dept-stat-value" style="color:var(--danger)">${d.overdueCount}</div><div class="dept-stat-label">Overdue</div></div>
        </div>
        <div class="dept-progress">
          <div class="flex-between"><span style="font-size:12px;color:var(--gray-500)">Completion Rate</span><span style="font-size:12px;font-weight:600">${completionRate}%</span></div>
          <div class="kpi-progress-bar"><div class="kpi-progress-fill ${rateClass}" style="width:${completionRate}%;background:${completionRate >= 80 ? '#0d7a3e' : completionRate >= 50 ? '#f59e0b' : '#dc2626'}"></div></div>
        </div>
        <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--gray-100)">
          <div style="font-size:12px;color:var(--gray-500)">Latest Task: <strong>${recentTask?.name || 'N/A'}</strong></div>
          <div style="font-size:12px;color:var(--gray-500)">Due: ${recentTask?.due || 'N/A'} · <span class="status-badge ${recentTask?.status === 'completed' ? 'status-approved' : (recentTask?.status === 'overdue' ? 'status-overdue' : 'status-pending')}" style="font-size:10px">${recentTask?.status || 'N/A'}</span></div>
        </div>
      </div>`;
    }).join('');
  },

  // ================================
  // WASTE INTAKE MONITORING
  // ================================
  renderWasteMonitoring() {
    // Summary
    const totalAll = COMP.wasteIntake.reduce((s, w) => s + w.totalReceived, 0);
    const processedAll = COMP.wasteIntake.reduce((s, w) => s + w.totalProcessed, 0);
    const recycledAll = COMP.wasteIntake.reduce((s, w) => s + w.totalRecycled, 0);
    document.getElementById('wasteTotalReceived').textContent = totalAll.toLocaleString();
    document.getElementById('wasteTotalProcessed').textContent = processedAll.toLocaleString();
    document.getElementById('wasteTotalRecycled').textContent = recycledAll.toLocaleString();
    document.getElementById('wasteRecycleRate').textContent = processedAll > 0 ? Math.round((recycledAll / processedAll) * 100) + '%' : '0%';

    // Table
    const table = document.getElementById('compWasteTableBody');
    if (!table) return;
    table.innerHTML = COMP.wasteIntake.flatMap(w => w.categories.map(c => {
      const recyclePct = c.processed > 0 ? Math.round((c.recycled / c.processed) * 100) : 0;
      return `<tr>
        <td><strong>${w.month}</strong></td>
        <td>${c.category}</td>
        <td>${c.received.toLocaleString()}</td>
        <td>${c.processed.toLocaleString()}</td>
        <td>${c.recycled.toLocaleString()}</td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill" style="width:${recyclePct}%;background:${recyclePct >= 70 ? '#0d7a3e' : recyclePct >= 40 ? '#f59e0b' : '#dc2626'}"></div></div><span style="font-size:12px;color:var(--gray-500)">${recyclePct}%</span></td>
      </tr>`;
    })).join('');

    COMP.initWasteChart();
  },

  initWasteChart() {
    const ctx = document.getElementById('compWasteCategoryChart');
    if (!ctx) return;
    const cc = COMP.charts.colors;
    const latest = COMP.wasteIntake[COMP.wasteIntake.length - 1];
    COMP.charts.create(ctx, {
      type: 'polarArea', data: {
        labels: latest.categories.map(c => c.category),
        datasets: [{ data: latest.categories.map(c => c.received), backgroundColor: [cc.greenBg, cc.blueBg, cc.yellowBg, cc.redBg, cc.purpleBg, cc.cyan],
          borderColor: [cc.green, cc.blue, cc.yellow, cc.red, cc.purple, cc.cyan], borderWidth: 1 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
    });
  },

  // ================================
  // KPI STATUS MONITORING
  // ================================
  renderKPIStatus() {
    const table = document.getElementById('compKPITableBody');
    if (!table) return;
    table.innerHTML = COMP.kpiData.map(k => {
      const pct = Math.round((k.actual / k.target) * 100);
      const barClass = k.status === 'at-risk' ? 'danger' : (pct < 70 ? 'warning' : '');
      return `<tr>
        <td><strong>${k.name}</strong></td>
        <td>${k.department}</td>
        <td>${k.actual} / ${k.target} ${k.unit}</td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${Math.min(pct, 100)}%"></div></div><span style="font-size:12px;color:var(--gray-500)">${pct}%</span></td>
        <td><span class="status-badge ${k.status === 'on-track' ? 'status-active' : 'status-overdue'}">${k.status === 'on-track' ? '✅ On Track' : '⚠ At Risk'}</span></td>
        <td><span style="font-size:12px;color:${pct >= 100 ? 'var(--success)' : pct >= 80 ? 'var(--accent)' : 'var(--danger)'}">${pct >= 100 ? 'Target Met' : pct >= 80 ? 'Near Target' : 'Below Target'}</span></td>
      </tr>`;
    }).join('');
    document.getElementById('compKPICount').textContent = COMP.kpiData.length;
    COMP.initKPIChart();
  },

  initKPIChart() {
    const ctx = document.getElementById('compKPIStatChart');
    if (!ctx) return;
    const cc = COMP.charts.colors;
    COMP.charts.create(ctx, {
      type: 'bar', data: {
        labels: COMP.kpiData.map(k => k.name.substring(0, 10) + '…'),
        datasets: [{
          label: 'Achievement %', data: COMP.kpiData.map(k => Math.round((k.actual / k.target) * 100)),
          backgroundColor: COMP.kpiData.map(k => k.status === 'on-track' ? cc.green : cc.red), borderRadius: 4,
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, max: 110, ticks: { callback: v => v + '%' } } } }
    });
  },

  // ================================
  // FILTER TASKS (quick filter from dashboard)
  // ================================
  filterTasks(status) {
    COMP.navigate('tasks');
    setTimeout(() => COMP.renderTasks(status), 100);
  },

  // ================================
  // BADGES
  // ================================
  updateBadges() {
    const overdue = COMP.tasks.filter(t => t.status === 'overdue').length;
    const pending = COMP.tasks.filter(t => t.status === 'pending').length;
    const el = id => document.getElementById(id);
    const o = el('overdueBadge'); if (o) { o.textContent = overdue; o.style.display = overdue > 0 ? 'inline' : 'none'; }
    const p = el('pendingBadge'); if (p) p.textContent = pending;
  },

  // ================================
  // INIT
  // ================================
  init() {
    const session = COMP.auth.getSession();
    if (session) {
      COMP.currentUser = COMP.compUsers.find(u => u.id === session.id);
    } else {
      const path = window.location.pathname;
      if (!path.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    if (COMP.currentUser) {
      document.querySelectorAll('.admin-name').forEach(el => el.textContent = COMP.currentUser.name);
      document.querySelectorAll('.admin-role').forEach(el => el.textContent = COMP.currentUser.role);
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = COMP.currentUser.name.split(' ').map(w => w[0]).join('');
      });
      COMP.loadTasks();
      COMP.loadEvidence();
      COMP.loadWasteIntake();
      COMP.loadKPI();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) COMP.navigate(item.dataset.page); });
    });
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { COMP.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    COMP.navigate(params.get('page') || 'dashboard');
    COMP.updateBadges();

    const notifCount = COMP.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.notif-count').forEach(el => { el.textContent = notifCount; });
  }
};

document.addEventListener('DOMContentLoaded', () => COMP.init());
