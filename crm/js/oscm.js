// ============================
// GREEN ERA RECYCLERS - OSCM MODULE
// ============================
const OSCM = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  oscmUsers: [
    { id: 'OSCM001', name: 'Alice Johnson', email: 'alice@greenrecyclers.com', password: 'Alice@123', role: 'OSCM Manager' },
  ],

  // Data keys
  BATCHES_KEY: 'ger_oscm_batches',
  INVENTORY_KEY: 'ger_oscm_inventory',
  WAREHOUSE_KEY: 'ger_oscm_warehouse',
  INTAKE_KEY: 'ger_oscm_daily_intake',

  segregationMaterials: ['Copper', 'Aluminium', 'Plastic', 'Wires', 'PCB Boards', 'Steel', 'Other Materials'],
  classifications: ['Refurbishable', 'Reusable Parts', 'Scrap Material'],
  workflowStages: ['Contract Closed', 'Collection Scheduled', 'In Transit', 'Material Received', 'Inspected', 'Classified', 'Inventory Entered'],

  loadBatches() {
    const stored = localStorage.getItem(OSCM.BATCHES_KEY);
    if (stored) { OSCM.batches = JSON.parse(stored); return; }
    OSCM.seedBatches();
  },
  saveBatches() {
    localStorage.setItem(OSCM.BATCHES_KEY, JSON.stringify(OSCM.batches));
  },
  seedBatches() {
    OSCM.batches = [
      { id: 'BCH-1001', contractId: 'CT-2026-001', customer: 'Acme Corporation', date: '2026-03-20', weight: 25000, stage: 'Inventory Entered', collectionDate: '2026-03-18', receivedDate: '2026-03-20', inspector: 'Alice Johnson', inspectionNotes: 'All items meet quality standards. Minor sorting needed.', classification: { refurbishable: 35, reusableParts: 20, scrap: 45 }, segregation: { Copper: 3000, Aluminium: 2000, Plastic: 4000, Wires: 1500, 'PCB Boards': 2500, Steel: 8000, 'Other Materials': 4000 }, warehouseLoc: 'WH-A-12', status: 'completed' },
      { id: 'BCH-1002', contractId: 'CT-2026-002', customer: 'GreenTech Solutions Inc.', date: '2026-04-05', weight: 8000, stage: 'Material Received', collectionDate: '2026-04-02', receivedDate: '2026-04-05', inspector: null, inspectionNotes: null, classification: null, segregation: null, warehouseLoc: null, status: 'in-progress' },
      { id: 'BCH-1003', contractId: 'CT-2026-004', customer: 'TechDispose Inc.', date: '2026-05-28', weight: 18000, stage: 'Inspected', collectionDate: '2026-05-25', receivedDate: '2026-05-28', inspector: 'Alice Johnson', inspectionNotes: 'High refurbishment potential. Premium e-waste.', classification: { refurbishable: 45, reusableParts: 25, scrap: 30 }, segregation: null, warehouseLoc: null, status: 'in-progress' },
      { id: 'BCH-1004', contractId: 'CT-2026-005', customer: 'SteelWorks Industries', date: '2026-05-05', weight: 120000, stage: 'Collection Scheduled', collectionDate: '2026-05-10', receivedDate: null, inspector: null, inspectionNotes: null, classification: null, segregation: null, warehouseLoc: null, status: 'pending' },
      { id: 'BCH-1005', contractId: 'CT-2026-003', customer: 'City Municipal Corporation', date: '2026-04-15', weight: 75000, stage: 'In Transit', collectionDate: '2026-04-12', receivedDate: null, inspector: null, inspectionNotes: null, classification: null, segregation: null, warehouseLoc: null, status: 'in-progress' },
    ];
    OSCM.saveBatches();
  },

  loadInventory() {
    const stored = localStorage.getItem(OSCM.INVENTORY_KEY);
    if (stored) { OSCM.inventory = JSON.parse(stored); return; }
    OSCM.seedInventory();
  },
  saveInventory() {
    localStorage.setItem(OSCM.INVENTORY_KEY, JSON.stringify(OSCM.inventory));
  },
  seedInventory() {
    OSCM.inventory = [
      { category: 'Refurbishable', quantity: 1280, location: 'WH-A', lastUpdated: '2026-06-09', status: 'in-stock' },
      { category: 'Reusable Parts', quantity: 3420, location: 'WH-B', lastUpdated: '2026-06-09', status: 'in-stock' },
      { category: 'Scrap Material', quantity: 5120, location: 'WH-C', lastUpdated: '2026-06-08', status: 'in-stock' },
    ];
    OSCM.saveInventory();
  },

  loadWarehouse() {
    const stored = localStorage.getItem(OSCM.WAREHOUSE_KEY);
    if (stored) { OSCM.warehouse = JSON.parse(stored); return; }
    OSCM.seedWarehouse();
  },
  saveWarehouse() {
    localStorage.setItem(OSCM.WAREHOUSE_KEY, JSON.stringify(OSCM.warehouse));
  },
  seedWarehouse() {
    const zones = ['WH-A-01', 'WH-A-02', 'WH-B-01', 'WH-B-02', 'WH-C-01', 'WH-C-02', 'WH-D-01'];
    const types = ['Refurbishable', 'Reusable Parts', 'Scrap', 'Scrap', 'Refurbishable', 'Reusable Parts', 'Mixed'];
    OSCM.warehouse = zones.map((z, i) => ({
      zone: z, category: types[i], capacity: 5000, used: Math.round(2000 + Math.random() * 2500),
      lastAudit: '2026-06-0' + (i + 1), status: 'active',
    }));
    OSCM.saveWarehouse();
  },

  loadDailyIntake() {
    const stored = localStorage.getItem(OSCM.INTAKE_KEY);
    if (stored) { OSCM.dailyIntake = JSON.parse(stored); return; }
    OSCM.seedDailyIntake();
  },
  saveDailyIntake() {
    localStorage.setItem(OSCM.INTAKE_KEY, JSON.stringify(OSCM.dailyIntake));
  },
  seedDailyIntake() {
    const days = 30;
    const today = new Date();
    OSCM.dailyIntake = [];
    const segregations = OSCM.segregationMaterials;
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const materials = segregations.map(m => ({
        material: m, weight: Math.round(200 + Math.random() * 1800),
        classification: ['Refurbishable', 'Reusable Parts', 'Scrap Material'][Math.floor(Math.random() * 3)],
      }));
      const totalWt = materials.reduce((s, m) => s + m.weight, 0);
      OSCM.dailyIntake.push({ date: dateStr, totalWeight: totalWt, materials, batchCount: Math.floor(1 + Math.random() * 4) });
    }
    OSCM.saveDailyIntake();
  },

  notifications: [
    { id: 1, type: 'info', title: 'Collection Scheduled', message: 'BCH-1004 collection scheduled for May 10', time: '1 day ago', read: false },
    { id: 2, type: 'warning', title: 'Inspection Required', message: 'BCH-1002 inspection pending', time: '2 days ago', read: false },
  ],

  // ================================
  // AUTH
  // ================================
  auth: {
    login(email, password) {
      const user = OSCM.oscmUsers.find(u => u.email === email && u.password === password);
      if (user) {
        sessionStorage.setItem('oscm_session', JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role }));
        OSCM.currentUser = user;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('oscm_session'); OSCM.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('oscm_session'); return s ? JSON.parse(s) : null; },
    isLoggedIn() { return sessionStorage.getItem('oscm_session') !== null; },
  },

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

  charts: {
    instances: {},
    destroy(id) { if (this.instances[id]) { this.instances[id].destroy(); delete this.instances[id]; } },
    create(ctx, config) { this.destroy(ctx.canvas.id); this.instances[ctx.canvas.id] = new Chart(ctx, config); return this.instances[ctx.canvas.id]; },
    colors: { green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', orange: '#ea580c', pink: '#ec4899', gray: '#9ca3af', teal: '#0d9488',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)', purpleBg: 'rgba(124,58,237,0.1)' },
  },

  navigate(page) {
    OSCM.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') OSCM.renderDashboard();
    else if (page === 'collection') OSCM.renderCollection();
    else if (page === 'receiving') OSCM.renderReceiving();
    else if (page === 'inspection') OSCM.renderInspection();
    else if (page === 'inventory') OSCM.renderInventory();
    else if (page === 'warehouse') OSCM.renderWarehouse();
    else if (page === 'production') OSCM.renderProduction();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },

  renderCurrentPage() { OSCM.navigate(OSCM.currentPage); },

  getStageIdx(stage) { return OSCM.workflowStages.indexOf(stage); },

  advanceBatch(id) {
    const b = OSCM.batches.find(bb => bb.id === id);
    if (!b) return;
    const idx = OSCM.getStageIdx(b.stage);
    if (idx < OSCM.workflowStages.length - 1) {
      const next = OSCM.workflowStages[idx + 1];
      b.stage = next;
      if (next === 'In Transit') { b.collectionDate = new Date().toISOString().split('T')[0]; }
      if (next === 'Material Received') { b.receivedDate = new Date().toISOString().split('T')[0]; }
      if (next === 'Inventory Entered') { b.status = 'completed'; b.warehouseLoc = 'WH-' + String.fromCharCode(65 + Math.floor(Math.random() * 4)) + '-' + String(Math.floor(10 + Math.random() * 90)); }
      OSCM.saveBatches();
      OSCM.notify.success(`Batch ${id} advanced to: ${next}`);
      OSCM.renderCurrentPage();
    }
  },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const today = new Date().toISOString().split('T')[0];
    const todayIntake = OSCM.dailyIntake.find(d => d.date === today) || OSCM.dailyIntake[OSCM.dailyIntake.length - 1];
    const monthIntake = OSCM.dailyIntake.reduce((s, d) => s + d.totalWeight, 0);
    const monthStr = new Date().toLocaleString('default', { month: 'long' });

    document.getElementById('oscmTodayIntake').textContent = (todayIntake?.totalWeight || 0).toLocaleString() + ' kg';
    document.getElementById('oscmMonthIntake').textContent = (monthIntake / 1000).toFixed(1) + 'K kg';
    document.getElementById('oscmMonthLabel').textContent = monthStr;
    document.getElementById('oscmActiveBatches').textContent = OSCM.batches.filter(b => b.status === 'in-progress').length;
    document.getElementById('oscmCompletedBatches').textContent = OSCM.batches.filter(b => b.status === 'completed').length;
    document.getElementById('oscmInventoryItems').textContent = OSCM.inventory.reduce((s, i) => s + i.quantity, 0).toLocaleString();
    document.getElementById('oscmWarehouseZones').textContent = OSCM.warehouse.length;

    // Material Breakdown Pie
    const latest = OSCM.dailyIntake.slice(-7);
    const matTotals = {};
    OSCM.segregationMaterials.forEach(m => { matTotals[m] = 0; });
    latest.forEach(d => d.materials.forEach(m => { matTotals[m.material] = (matTotals[m.material] || 0) + m.weight; }));
    const pieLabels = Object.keys(matTotals).filter(k => matTotals[k] > 0);
    const pieData = pieLabels.map(k => matTotals[k]);

    const pieCtx = document.getElementById('oscmMatBreakdownChart');
    if (pieCtx) {
      const pieColors = [OSCM.charts.colors.orange, OSCM.charts.colors.blue, OSCM.charts.colors.yellow, OSCM.charts.colors.cyan, OSCM.charts.colors.green, OSCM.charts.colors.gray, OSCM.charts.colors.purple];
      OSCM.charts.create(pieCtx, {
        type: 'doughnut', data: { labels: pieLabels, datasets: [{ data: pieData, backgroundColor: pieColors.slice(0, pieLabels.length), borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Daily Intake Trend
    const trendCtx = document.getElementById('oscmIntakeTrendChart');
    if (trendCtx) {
      const last14 = OSCM.dailyIntake.slice(-14);
      OSCM.charts.create(trendCtx, {
        type: 'bar', data: {
          labels: last14.map(d => d.date.substring(5)),
          datasets: [{ label: 'Daily Intake (kg)', data: last14.map(d => d.totalWeight), backgroundColor: OSCM.charts.colors.greenBg, borderColor: OSCM.charts.colors.green, borderWidth: 1, borderRadius: 3 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { callback: v => v + ' kg' } } } }
      });
    }

    // Inventory Levels
    const invCtx = document.getElementById('oscmInventoryLevelChart');
    if (invCtx) OSCM.charts.create(invCtx, {
      type: 'bar', data: {
        labels: OSCM.inventory.map(i => i.category),
        datasets: [{ label: 'Quantity', data: OSCM.inventory.map(i => i.quantity), backgroundColor: [OSCM.charts.colors.green, OSCM.charts.colors.blue, OSCM.charts.colors.red], borderRadius: 4 }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true } } }
    });

    // Warehouse Stock
    const whCtx = document.getElementById('oscmWarehouseStockChart');
    if (whCtx) OSCM.charts.create(whCtx, {
      type: 'bar', data: {
        labels: OSCM.warehouse.map(w => w.zone),
        datasets: [
          { label: 'Used', data: OSCM.warehouse.map(w => w.used), backgroundColor: OSCM.charts.colors.green, borderRadius: 3 },
          { label: 'Available', data: OSCM.warehouse.map(w => w.capacity - w.used), backgroundColor: OSCM.charts.colors.gray, borderRadius: 3 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } },
        scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } } }
    });

    // Classification Summary (last 7 days)
    const classCtx = document.getElementById('oscmClassChart');
    if (classCtx) {
      const recent = OSCM.dailyIntake.slice(-7);
      const classes = { 'Refurbishable': 0, 'Reusable Parts': 0, 'Scrap Material': 0 };
      recent.forEach(d => d.materials.forEach(m => { if (classes[m.classification] !== undefined) classes[m.classification] += m.weight; }));
      OSCM.charts.create(classCtx, {
        type: 'doughnut', data: {
          labels: Object.keys(classes), datasets: [{ data: Object.values(classes), backgroundColor: [OSCM.charts.colors.green, OSCM.charts.colors.blue, OSCM.charts.colors.red], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Recent batches
    const recentEl = document.getElementById('oscmRecentBatches');
    if (recentEl) {
      recentEl.innerHTML = OSCM.batches.slice(0, 4).map(b => `<div class="flex" style="gap:12px;padding:10px 0;border-bottom:1px solid var(--gray-50);align-items:center">
        <div style="width:10px;height:10px;border-radius:50%;background:${b.status === 'completed' ? '#16a34a' : '#f59e0b'};flex-shrink:0"></div>
        <div style="flex:1"><strong style="font-size:14px">${b.id}</strong> - ${b.customer}<br><span style="font-size:12px;color:var(--gray-500)">${b.stage} · ${b.weight.toLocaleString()} kg</span></div>
        <span class="status-badge ${b.status === 'completed' ? 'status-approved' : 'status-pending'}" style="font-size:11px">${b.stage}</span>
      </div>`).join('');
    }
  },

  // ================================
  // COLLECTION TRACKING
  // ================================
  renderCollection() {
    const table = document.getElementById('oscmCollectionTableBody');
    if (!table) return;
    table.innerHTML = OSCM.batches.map(b => `<tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.contractId}<br><span style="font-size:12px;color:var(--gray-500)">${b.customer}</span></td>
      <td>${b.weight.toLocaleString()} kg</td>
      <td>${b.collectionDate || '-'}</td>
      <td>${b.receivedDate || '-'}</td>
      <td><span class="status-badge ${b.status === 'completed' ? 'status-approved' : 'status-pending'}">${b.stage}</span></td>
      <td><div class="action-btns">
        <button class="action-btn view" onclick="OSCM.viewBatch('${b.id}')" title="View">🔍</button>
        ${OSCM.getStageIdx(b.stage) < 3 ? `<button class="action-btn edit" onclick="OSCM.advanceBatch('${b.id}')" title="Advance">→</button>` : ''}
      </div></td>
    </tr>`).join('');
  },

  // ================================
  // MATERIAL RECEIVING
  // ================================
  renderReceiving() {
    const table = document.getElementById('oscmReceivingTableBody');
    if (!table) return;
    const receiving = OSCM.batches.filter(b => OSCM.getStageIdx(b.stage) >= 2 && OSCM.getStageIdx(b.stage) < 5);
    table.innerHTML = receiving.map(b => `<tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.customer}</td>
      <td>${b.weight.toLocaleString()} kg</td>
      <td>${b.collectionDate || '-'}</td>
      <td>${b.receivedDate || 'Pending'}</td>
      <td><span class="status-badge status-pending">${b.stage}</span></td>
      <td><div class="action-btns">
        <button class="action-btn view" onclick="OSCM.viewBatch('${b.id}')" title="View">🔍</button>
        ${OSCM.getStageIdx(b.stage) === 2 ? `<button class="action-btn edit" onclick="OSCM.advanceBatch('${b.id}')" title="Receive">📦</button>` : ''}
        ${OSCM.getStageIdx(b.stage) === 3 ? `<button class="action-btn edit" onclick="OSCM.advanceBatch('${b.id}')" title="Inspect">🔍</button>` : ''}
      </div></td>
    </tr>`).join('');
  },

  // ================================
  // INSPECTION
  // ================================
  renderInspection() {
    const table = document.getElementById('oscmInspectionTableBody');
    if (!table) return;
    const forInspection = OSCM.batches.filter(b => OSCM.getStageIdx(b.stage) >= 3 && OSCM.getStageIdx(b.stage) < 6);
    table.innerHTML = forInspection.map(b => `<tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.customer}</td>
      <td>${b.weight.toLocaleString()} kg</td>
      <td>${b.receivedDate || '-'}</td>
      <td>${b.inspector || '-'}</td>
      <td>${b.inspectionNotes ? b.inspectionNotes.substring(0, 40) + '...' : '-'}</td>
      <td><span class="status-badge status-pending">${b.stage}</span></td>
      <td><div class="action-btns">
        <button class="action-btn view" onclick="OSCM.viewBatch('${b.id}')" title="View">🔍</button>
        ${OSCM.getStageIdx(b.stage) === 3 ? `<button class="action-btn edit" onclick="OSCM.openInspection('${b.id}')" title="Inspect">🔍</button>` : ''}
        ${OSCM.getStageIdx(b.stage) === 4 ? `<button class="action-btn edit" onclick="OSCM.openClassification('${b.id}')" title="Classify">📋</button>` : ''}
      </div></td>
    </tr>`).join('');
  },

  openInspection(batchId) {
    OSCM.inspectingBatchId = batchId;
    const modal = document.getElementById('inspectModal');
    if (!modal) return;
    document.getElementById('inspectBatchId').value = batchId;
    document.getElementById('inspectModalTitle').textContent = `Inspection - ${batchId}`;
    document.getElementById('inspectNotes').value = '';
    modal.classList.add('open');
  },

  closeInspectModal() { document.getElementById('inspectModal')?.classList.remove('open'); },

  saveInspection() {
    const id = document.getElementById('inspectBatchId').value;
    const b = OSCM.batches.find(bb => bb.id === id);
    if (!b) return;
    const notes = document.getElementById('inspectNotes').value.trim();
    if (!notes) { OSCM.notify.error('Please enter inspection notes'); return; }
    b.inspectionNotes = notes;
    b.inspector = OSCM.currentUser?.name || 'OSCM Manager';
    b.stage = 'Inspected';
    OSCM.saveBatches();
    OSCM.closeInspectModal();
    OSCM.notify.success(`Inspection completed for ${id}`);
    OSCM.renderCurrentPage();
  },

  openClassification(batchId) {
    OSCM.classifyingBatchId = batchId;
    const modal = document.getElementById('classifyModal');
    if (!modal) return;
    document.getElementById('classBatchId').value = batchId;
    document.getElementById('classModalTitle').textContent = `Classification & Segregation - ${batchId}`;
    document.getElementById('classRefurb').value = '';
    document.getElementById('classReuse').value = '';
    document.getElementById('classScrap').value = '';
    OSCM.segregationMaterials.forEach(m => {
      const el = document.getElementById('seg_' + m.replace(/[^a-zA-Z]/g, ''));
      if (el) el.value = '';
    });
    modal.classList.add('open');
  },

  closeClassifyModal() { document.getElementById('classifyModal')?.classList.remove('open'); },

  saveClassification() {
    const id = document.getElementById('classBatchId').value;
    const b = OSCM.batches.find(bb => bb.id === id);
    if (!b) return;
    const refurb = parseFloat(document.getElementById('classRefurb').value) || 0;
    const reuse = parseFloat(document.getElementById('classReuse').value) || 0;
    const scrap = parseFloat(document.getElementById('classScrap').value) || 0;
    const totalPct = refurb + reuse + scrap;
    if (totalPct === 0) { OSCM.notify.error('Please enter classification percentages'); return; }
    const segregation = {};
    OSCM.segregationMaterials.forEach(m => {
      const el = document.getElementById('seg_' + m.replace(/[^a-zA-Z]/g, ''));
      segregation[m] = parseFloat(el?.value) || 0;
    });
    b.classification = { refurbishable: refurb, reusableParts: reuse, scrap };
    b.segregation = segregation;
    b.stage = 'Classified';
    OSCM.saveBatches();
    OSCM.closeClassifyModal();
    OSCM.notify.success(`Classification completed for ${id}`);
    OSCM.renderCurrentPage();
  },

  // ================================
  // INVENTORY
  // ================================
  renderInventory() {
    const table = document.getElementById('oscmInventoryTableBody');
    if (!table) return;
    table.innerHTML = OSCM.inventory.map(i => {
      const usage = Math.round((i.quantity / 10000) * 100);
      const barClass = usage > 80 ? 'danger' : usage > 50 ? 'warning' : '';
      return `<tr>
        <td><strong>${i.category}</strong></td>
        <td>${i.quantity.toLocaleString()}</td>
        <td>${i.location}</td>
        <td>${i.lastUpdated}</td>
        <td><span class="status-badge ${i.status === 'in-stock' ? 'status-active' : 'status-inactive'}">${i.status}</span></td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${Math.min(usage, 100)}%"></div></div><span style="font-size:12px;color:var(--gray-500)">${usage}%</span></td>
      </tr>`;
    }).join('');

    // Also show segregation materials table
    const segTable = document.getElementById('oscmSegregationTableBody');
    if (segTable) {
      const totals = {};
      OSCM.segregationMaterials.forEach(m => { totals[m] = 0; });
      OSCM.batches.filter(b => b.segregation).forEach(b => {
        Object.entries(b.segregation).forEach(([mat, wt]) => { if (totals[mat] !== undefined) totals[mat] += wt; });
      });
      segTable.innerHTML = Object.entries(totals).map(([mat, wt]) => `<tr>
        <td><strong>${mat}</strong></td>
        <td>${wt.toLocaleString()} kg</td>
        <td>${((wt / Object.values(totals).reduce((s, v) => s + v, 0)) * 100).toFixed(1)}%</td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill" style="width:${Math.min((wt / Object.values(totals).reduce((s, v) => s + v, 0)) * 100, 100)}%"></div></div></td>
      </tr>`).join('');
    }
  },

  // ================================
  // WAREHOUSE
  // ================================
  renderWarehouse() {
    const table = document.getElementById('oscmWarehouseTableBody');
    if (!table) return;
    table.innerHTML = OSCM.warehouse.map(w => {
      const usage = Math.round((w.used / w.capacity) * 100);
      const barClass = usage > 85 ? 'danger' : usage > 60 ? 'warning' : '';
      return `<tr>
        <td><strong>${w.zone}</strong></td>
        <td>${w.category}</td>
        <td>${w.capacity.toLocaleString()}</td>
        <td>${w.used.toLocaleString()}</td>
        <td>${(w.capacity - w.used).toLocaleString()}</td>
        <td><div class="kpi-progress-bar"><div class="kpi-progress-fill ${barClass}" style="width:${usage}%"></div></div><span style="font-size:12px;color:${usage > 85 ? 'var(--danger)' : 'var(--gray-500)'}">${usage}%</span></td>
        <td>${w.lastAudit}</td>
        <td><span class="status-badge status-active">${w.status}</span></td>
      </tr>`;
    }).join('');
  },

  // ================================
  // PRODUCTION ANALYTICS
  // ================================
  renderProduction() {
    // Refresh charts
    OSCM.initProductionCharts();

    // Summary cards
    const totalProcessed = OSCM.dailyIntake.reduce((s, d) => s + d.totalWeight, 0);
    const avgDaily = Math.round(totalProcessed / OSCM.dailyIntake.length);
    const batchCount = OSCM.batches.length;
    const completedCount = OSCM.batches.filter(b => b.status === 'completed').length;
    const segregationTotals = {};
    OSCM.segregationMaterials.forEach(m => { segregationTotals[m] = 0; });
    OSCM.batches.filter(b => b.segregation).forEach(b => {
      Object.entries(b.segregation).forEach(([mat, wt]) => { if (segregationTotals[mat] !== undefined) segregationTotals[mat] += wt; });
    });
    const topMaterial = Object.entries(segregationTotals).sort((a, b) => b[1] - a[1])[0];

    document.getElementById('prodTotalProcessed').textContent = (totalProcessed / 1000).toFixed(1) + 'K';
    document.getElementById('prodAvgDaily').textContent = avgDaily.toLocaleString() + ' kg';
    document.getElementById('prodTotalBatches').textContent = batchCount;
    document.getElementById('prodCompletedBatches').textContent = completedCount;
    document.getElementById('prodTopMaterial').textContent = topMaterial ? topMaterial[0] : '-';
    document.getElementById('prodEfficiency').textContent = batchCount > 0 ? Math.round((completedCount / batchCount) * 100) + '%' : '0%';
  },

  initProductionCharts() {
    const cc = OSCM.charts.colors;

    // Monthly trend
    const ctx1 = document.getElementById('prodMonthlyTrend');
    if (ctx1) {
      const byMonth = {};
      OSCM.dailyIntake.forEach(d => {
        const m = d.date.substring(0, 7);
        byMonth[m] = (byMonth[m] || 0) + d.totalWeight;
      });
      const labels = Object.keys(byMonth);
      OSCM.charts.create(ctx1, {
        type: 'line', data: {
          labels: labels.map(l => { const p = l.split('-'); return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(p[1])-1] + ' ' + p[0]; }),
          datasets: [{ label: 'Monthly Intake', data: Object.values(byMonth), borderColor: cc.green, backgroundColor: cc.greenBg, fill: true, tension: 0.4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { callback: v => (v / 1000) + 'K' } } } }
      });
    }

    // Segregation pie
    const ctx2 = document.getElementById('prodSegregationChart');
    if (ctx2) {
      const totals = {};
      OSCM.segregationMaterials.forEach(m => { totals[m] = 0; });
      OSCM.batches.filter(b => b.segregation).forEach(b => {
        Object.entries(b.segregation).forEach(([mat, wt]) => { if (totals[mat] !== undefined) totals[mat] += wt; });
      });
      const labels = Object.keys(totals).filter(k => totals[k] > 0);
      const data = labels.map(k => totals[k]);
      const pieColors = [cc.orange, cc.blue, cc.yellow, cc.cyan, cc.green, cc.gray, cc.purple];
      OSCM.charts.create(ctx2, {
        type: 'pie', data: { labels, datasets: [{ data, backgroundColor: pieColors.slice(0, labels.length), borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Classification over time stacked
    const ctx3 = document.getElementById('prodClassTrendChart');
    if (ctx3) {
      const last14 = OSCM.dailyIntake.slice(-14);
      const classOverTime = { 'Refurbishable': [], 'Reusable Parts': [], 'Scrap Material': [] };
      last14.forEach(d => {
        let r = 0, u = 0, s = 0;
        d.materials.forEach(m => {
          if (m.classification === 'Refurbishable') r += m.weight;
          else if (m.classification === 'Reusable Parts') u += m.weight;
          else s += m.weight;
        });
        classOverTime['Refurbishable'].push(r);
        classOverTime['Reusable Parts'].push(u);
        classOverTime['Scrap Material'].push(s);
      });
      OSCM.charts.create(ctx3, {
        type: 'bar', data: {
          labels: last14.map(d => d.date.substring(5)),
          datasets: [
            { label: 'Refurbishable', data: classOverTime['Refurbishable'], backgroundColor: cc.green },
            { label: 'Reusable Parts', data: classOverTime['Reusable Parts'], backgroundColor: cc.blue },
            { label: 'Scrap', data: classOverTime['Scrap Material'], backgroundColor: cc.red },
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } },
          scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } } }
      });
    }
  },

  // ================================
  // BATCH DETAIL
  // ================================
  viewBatch(id) {
    const b = OSCM.batches.find(bb => bb.id === id);
    if (!b) return;
    const modal = document.getElementById('batchModal');
    if (!modal) return;
    document.getElementById('batchModalTitle').textContent = `Batch: ${b.id} - ${b.customer}`;
    const stages = OSCM.workflowStages;
    const stageIdx = OSCM.getStageIdx(b.stage);
    let html = `
      <div style="margin-bottom:20px">
        <div class="flex-between" style="margin-bottom:8px"><strong>Workflow</strong><span class="status-badge ${b.status === 'completed' ? 'status-approved' : 'status-pending'}">${b.stage}</span></div>
        <div style="display:flex;gap:4px;flex-wrap:wrap">${stages.map((s, i) => `
          <div style="flex:1;min-width:50px;text-align:center;padding:6px 3px;border-radius:6px;font-size:10px;font-weight:600;background:${i <= stageIdx ? '#0d7a3e' : '#e5e7eb'};color:${i <= stageIdx ? 'white' : '#9ca3af'}">${s.substring(0, 6)}</div>
        `).join('')}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📄 Batch Details</h4>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Contract:</span><strong>${b.contractId}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Customer:</span><strong>${b.customer}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Weight:</span><strong>${b.weight.toLocaleString()} kg</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Collection:</span><strong>${b.collectionDate || '-'}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Received:</span><strong>${b.receivedDate || '-'}</strong></div>
          ${b.warehouseLoc ? `<div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Location:</span><strong>${b.warehouseLoc}</strong></div>` : ''}
        </div>
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">👁 Inspection</h4>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Inspector:</span><strong>${b.inspector || '-'}</strong></div>
          <div style="padding:4px 0"><span style="color:var(--gray-500)">Notes:</span>
            <p style="background:var(--gray-50);padding:8px;border-radius:6px;margin-top:4px;font-size:13px">${b.inspectionNotes || 'Not inspected yet'}</p>
          </div>
        </div>
      </div>`;

    if (b.classification) {
      html += `<div class="info-card" style="padding:16px;margin-bottom:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📊 Classification</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;text-align:center">
          <div><div style="font-size:24px;font-weight:800;color:var(--success)">${b.classification.refurbishable}%</div><div style="font-size:12px;color:var(--gray-500)">Refurbishable</div></div>
          <div><div style="font-size:24px;font-weight:800;color:var(--info)">${b.classification.reusableParts}%</div><div style="font-size:12px;color:var(--gray-500)">Reusable Parts</div></div>
          <div><div style="font-size:24px;font-weight:800;color:var(--gray-500)">${b.classification.scrap}%</div><div style="font-size:12px;color:var(--gray-500)">Scrap</div></div>
        </div>
      </div>`;
    }

    if (b.segregation) {
      html += `<div class="info-card" style="padding:16px;margin-bottom:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">🧱 Material Segregation</h4>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${Object.entries(b.segregation).filter(([, w]) => w > 0).map(([m, w]) => `
          <div style="background:var(--gray-50);padding:8px;border-radius:6px;text-align:center"><div style="font-size:14px;font-weight:700">${w.toLocaleString()}</div><div style="font-size:11px;color:var(--gray-500)">${m}</div></div>
        `).join('')}</div>
      </div>`;
    }

    document.getElementById('batchModalBody').innerHTML = html;
    modal.classList.add('open');
  },

  closeBatchModal() { document.getElementById('batchModal')?.classList.remove('open'); },

  // ================================
  // INIT
  // ================================
  init() {
    const session = OSCM.auth.getSession();
    if (session) {
      OSCM.currentUser = OSCM.oscmUsers.find(u => u.id === session.id);
    } else {
      if (!window.location.pathname.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    if (OSCM.currentUser) {
      document.querySelectorAll('.admin-name').forEach(el => el.textContent = OSCM.currentUser.name);
      document.querySelectorAll('.admin-role').forEach(el => el.textContent = OSCM.currentUser.role);
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = OSCM.currentUser.name.split(' ').map(w => w[0]).join('');
      });
      OSCM.loadBatches();
      OSCM.loadInventory();
      OSCM.loadWarehouse();
      OSCM.loadDailyIntake();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) OSCM.navigate(item.dataset.page); });
    });
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { OSCM.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    OSCM.navigate(params.get('page') || 'dashboard');

    const notifCount = OSCM.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.notif-count').forEach(el => { el.textContent = notifCount; });
  }
};

document.addEventListener('DOMContentLoaded', () => OSCM.init());
