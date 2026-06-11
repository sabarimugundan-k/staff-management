const REF = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  refUsers: [
    { id: 'REF001', name: 'Michael Chen', email: 'ref@greenrecyclers.com', password: 'Ref@Green2026', role: 'Refurbishment Manager' },
  ],

  DEVICES_KEY: 'ger_refurb_devices',
  TESTING_KEY: 'ger_refurb_testing',
  REPAIRS_KEY: 'ger_refurb_repairs',
  QUALITY_KEY: 'ger_refurb_quality',
  RESALES_KEY: 'ger_refurb_resales',

  deviceTypes: ['Laptop', 'Desktop', 'Server', 'Router', 'Switch', 'Printer', 'Monitor', 'Phone', 'Tablet', 'Scanner', 'Projector', 'UPS', 'Other'],
  brands: ['Dell', 'HP', 'Lenovo', 'Apple', 'Cisco', 'IBM', 'Samsung', 'LG', 'Sony', 'Panasonic', 'Brother', 'Canon', 'Epson', 'Fujitsu', 'Acer', 'ASUS', 'Toshiba', 'Xerox', 'Other'],
  conditions: ['Good', 'Fair', 'Poor', 'Damaged'],
  workflowStages: ['Inspection', 'Device Intake', 'Testing', 'Repair Evaluation', 'Quality Check', 'Refurbished Inventory', 'Resale'],

  // ================================
  // DATA LAYER
  // ================================
  loadDevices() {
    const d = localStorage.getItem(REF.DEVICES_KEY);
    if (d) { REF.devices = JSON.parse(d); return; }
    REF.seedDevices();
  },
  saveDevices() { localStorage.setItem(REF.DEVICES_KEY, JSON.stringify(REF.devices)); },

  seedDevices() {
    REF.devices = [
      { id: 'DEV-1001', type: 'Laptop', brand: 'Dell', model: 'Latitude 5520', condition: 'Good', serial: 'SN-DL5520-1001', receivedDate: '2026-05-01', repairCost: 0, status: 'Refurbished Inventory', stage: 'Refurbished Inventory', estResaleValue: 650, notes: 'Minor cosmetic wear. Fully functional after testing.', customerSource: 'Acme Corp Batch - BCH-1001', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1002', type: 'Desktop', brand: 'HP', model: 'EliteDesk 800 G6', condition: 'Fair', serial: 'SN-HP800-1002', receivedDate: '2026-05-02', repairCost: 120, status: 'Resale', stage: 'Resale', estResaleValue: 400, notes: 'Replaced RAM and cleaned fans.', customerSource: 'Acme Corp Batch - BCH-1001', rejectionReason: null, resalePrice: 380, resaleDate: '2026-05-20', resold: true },
      { id: 'DEV-1003', type: 'Server', brand: 'Dell', model: 'PowerEdge R740', condition: 'Fair', serial: 'SN-DLPE740-1003', receivedDate: '2026-05-05', repairCost: 450, status: 'Quality Check', stage: 'Quality Check', estResaleValue: 2800, notes: 'Replaced hard drives. Testing complete, pending QC.', customerSource: 'GreenTech Batch', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1004', type: 'Monitor', brand: 'LG', model: '27UK850-W', condition: 'Good', serial: 'SN-LG2704-1004', receivedDate: '2026-05-08', repairCost: 0, status: 'Refurbished Inventory', stage: 'Refurbished Inventory', estResaleValue: 250, notes: 'Like new condition. Tested all inputs.', customerSource: 'Acme Corp Batch - BCH-1001', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1005', type: 'Phone', brand: 'Apple', model: 'iPhone 14 Pro', condition: 'Damaged', serial: 'SN-AP14P-1005', receivedDate: '2026-05-10', repairCost: 0, status: 'Rejected', stage: 'Rejected', estResaleValue: 200, notes: 'Water damage. Logic board corroded. Not repairable.', customerSource: 'Individual Drop-off', rejectionReason: 'Water damage - beyond economical repair', resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1006', type: 'Laptop', brand: 'Lenovo', model: 'ThinkPad X1 Carbon Gen 9', condition: 'Good', serial: 'SN-LNX1C9-1006', receivedDate: '2026-05-12', repairCost: 0, status: 'Refurbished Inventory', stage: 'Refurbished Inventory', estResaleValue: 720, notes: 'Excellent condition. All tests passed.', customerSource: 'TechDispose Batch - BCH-1003', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1007', type: 'Router', brand: 'Cisco', model: 'ISR 4321', condition: 'Fair', serial: 'SN-CS4321-1007', receivedDate: '2026-05-15', repairCost: 80, status: 'Testing', stage: 'Testing', estResaleValue: 350, notes: 'Minor port damage. Awaiting testing.', customerSource: 'GreenTech Batch', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1008', type: 'Desktop', brand: 'Dell', model: 'OptiPlex 7080', condition: 'Fair', serial: 'SN-DLOP7080-1008', receivedDate: '2026-05-18', repairCost: 200, status: 'Repair Evaluation', stage: 'Repair Evaluation', estResaleValue: 500, notes: 'Needs new SSD and power supply.', customerSource: 'City Municipal Batch', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1009', type: 'Printer', brand: 'HP', model: 'LaserJet Pro M404dn', condition: 'Poor', serial: 'SN-HPLJ404-1009', receivedDate: '2026-05-20', repairCost: 0, status: 'Rejected', stage: 'Rejected', estResaleValue: 0, notes: 'Extensive mechanical wear. Not cost effective to repair.', customerSource: 'City Municipal Batch', rejectionReason: 'Extensive mechanical damage', resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1010', type: 'Laptop', brand: 'Apple', model: 'MacBook Pro 14" M2', condition: 'Good', serial: 'SN-APMBP14-1010', receivedDate: '2026-05-22', repairCost: 0, status: 'Inspection', stage: 'Inspection', estResaleValue: 1200, notes: 'Pending initial inspection.', customerSource: 'Individual Drop-off', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1011', type: 'Tablet', brand: 'Samsung', model: 'Galaxy Tab S9', condition: 'Damaged', serial: 'SN-SGT9-1011', receivedDate: '2026-05-25', repairCost: 0, status: 'Inspection', stage: 'Inspection', estResaleValue: 300, notes: 'Cracked screen. Needs inspection to assess.', customerSource: 'Individual Drop-off', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
      { id: 'DEV-1012', type: 'Switch', brand: 'Cisco', model: 'Catalyst 9300', condition: 'Good', serial: 'SN-CS9300-1012', receivedDate: '2026-06-01', repairCost: 0, status: 'Device Intake', stage: 'Device Intake', estResaleValue: 1800, notes: 'Enterprise switch from data center refresh.', customerSource: 'TechDispose Batch - BCH-1003', rejectionReason: null, resalePrice: null, resaleDate: null, resold: false },
    ];
    REF.saveDevices();
  },

  loadTesting() {
    const d = localStorage.getItem(REF.TESTING_KEY);
    if (d) { REF.testing = JSON.parse(d); return; }
    REF.testing = [
      { id: 'TST-1001', deviceId: 'DEV-1001', tester: 'Michael Chen', date: '2026-05-02', category: 'Hardware', result: 'Pass', details: 'All hardware components functional. RAM, storage, CPU, display all OK.', nextSteps: 'Ready for refurbished inventory' },
      { id: 'TST-1002', deviceId: 'DEV-1002', tester: 'Michael Chen', date: '2026-05-03', category: 'Hardware', result: 'Pass with Issues', details: 'RAM module faulty - replaced. System now functional.', nextSteps: 'Proceed to repair evaluation' },
      { id: 'TST-1003', deviceId: 'DEV-1003', tester: 'Michael Chen', date: '2026-05-06', category: 'Hardware', result: 'Pass with Issues', details: '2 of 6 hard drives failed. Replaced with refurbished units. RAID rebuilt.', nextSteps: 'Proceed to quality check' },
      { id: 'TST-1004', deviceId: 'DEV-1004', tester: 'Michael Chen', date: '2026-05-09', category: 'Display', result: 'Pass', details: 'All pixels functional. Inputs tested. Color accuracy excellent.', nextSteps: 'Ready for refurbished inventory' },
      { id: 'TST-1005', deviceId: 'DEV-1005', tester: 'Michael Chen', date: '2026-05-11', category: 'Diagnostic', result: 'Fail', details: 'Water damage detected. Logic board short circuit. Not repairable.', nextSteps: 'Recommend rejection' },
      { id: 'TST-1006', deviceId: 'DEV-1006', tester: 'Michael Chen', date: '2026-05-13', category: 'Hardware', result: 'Pass', details: 'All systems functional. Battery health at 92%. Excellent condition.', nextSteps: 'Ready for refurbished inventory' },
    ];
    REF.saveTesting();
  },
  saveTesting() { localStorage.setItem(REF.TESTING_KEY, JSON.stringify(REF.testing)); },

  loadRepairs() {
    const d = localStorage.getItem(REF.REPAIRS_KEY);
    if (d) { REF.repairs = JSON.parse(d); return; }
    REF.repairs = [
      { id: 'RPR-1001', deviceId: 'DEV-1002', technician: 'Michael Chen', date: '2026-05-04', parts: '8GB DDR4 RAM Module', cost: 120, description: 'Replaced faulty RAM module. Cleaned internal components.', status: 'Completed', completedDate: '2026-05-04' },
      { id: 'RPR-1002', deviceId: 'DEV-1003', technician: 'Michael Chen', date: '2026-05-07', parts: '2x 2TB SAS Hard Drives', cost: 450, description: 'Replaced failed hard drives. Rebuilt RAID 5 array. Updated firmware.', status: 'Completed', completedDate: '2026-05-07' },
      { id: 'RPR-1003', deviceId: 'DEV-1007', technician: 'Michael Chen', date: '2026-05-16', parts: 'Ethernet Port Module', cost: 80, description: 'Repair damaged RJ45 port. Solder work needed.', status: 'Pending', completedDate: null },
      { id: 'RPR-1004', deviceId: 'DEV-1008', technician: 'Michael Chen', date: '2026-05-19', parts: '512GB NVMe SSD + 250W PSU', cost: 200, description: 'Replace aging SSD and failing power supply.', status: 'In Progress', completedDate: null },
    ];
    REF.saveRepairs();
  },
  saveRepairs() { localStorage.setItem(REF.REPAIRS_KEY, JSON.stringify(REF.repairs)); },

  loadQuality() {
    const d = localStorage.getItem(REF.QUALITY_KEY);
    if (d) { REF.quality = JSON.parse(d); return; }
    REF.quality = [
      { id: 'QC-1001', deviceId: 'DEV-1001', inspector: 'Michael Chen', date: '2026-05-03', result: 'Pass', details: 'Cosmetic grade B. Fully functional. Minor scratches on lid.', nextSteps: 'Move to refurbished inventory' },
      { id: 'QC-1002', deviceId: 'DEV-1004', inspector: 'Michael Chen', date: '2026-05-10', result: 'Pass', details: 'Excellent condition. No defects found.', nextSteps: 'Move to refurbished inventory' },
      { id: 'QC-1003', deviceId: 'DEV-1006', inspector: 'Michael Chen', date: '2026-05-14', result: 'Pass', details: 'Grade A condition. All tests passed. Ready for resale.', nextSteps: 'Move to refurbished inventory' },
    ];
    REF.saveQuality();
  },
  saveQuality() { localStorage.setItem(REF.QUALITY_KEY, JSON.stringify(REF.quality)); },

  loadResales() {
    const d = localStorage.getItem(REF.RESALES_KEY);
    if (d) { REF.resales = JSON.parse(d); return; }
    REF.resales = [
      { id: 'RSL-1001', deviceId: 'DEV-1002', customer: 'John Smith', date: '2026-05-20', salePrice: 380, margin: 260, paymentMethod: 'Credit Card', notes: 'Sold via eBay. Shipping included.', status: 'Completed' },
    ];
    REF.saveResales();
  },
  saveResales() { localStorage.setItem(REF.RESALES_KEY, JSON.stringify(REF.resales)); },

  getStageIdx(stage) { return REF.workflowStages.indexOf(stage); },

  // ================================
  // AUTH
  // ================================
  auth: {
    login(email, password) {
      const u = REF.refUsers.find(u => u.email === email && u.password === password);
      if (u) {
        sessionStorage.setItem('ref_session', JSON.stringify({ id: u.id, name: u.name, email: u.email, role: u.role }));
        REF.currentUser = u;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('ref_session'); REF.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('ref_session'); return s ? JSON.parse(s) : null; },
    isLoggedIn() { return sessionStorage.getItem('ref_session') !== null; },
  },

  notify: {
    toast(type, title, message) {
      const container = document.getElementById('notifContainer') || (() => { const c = document.createElement('div'); c.id = 'notifContainer'; c.className = 'notif-container'; document.body.appendChild(c); return c; })();
      const icons = { success: '✓', error: '✗', warning: '⚠', info: 'ℹ' };
      const toast = document.createElement('div');
      toast.className = 'notif-toast ' + type;
      toast.innerHTML = '<span class="notif-icon">' + icons[type] + '</span><div class="notif-text"><h4>' + title + '</h4><p>' + message + '</p></div><button class="notif-close" onclick="this.parentElement.remove()">&times;</button>';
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
    colors: {
      green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', orange: '#ea580c', pink: '#ec4899', gray: '#9ca3af', teal: '#0d9488',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)', purpleBg: 'rgba(124,58,237,0.1)',
    },
  },

  // ================================
  // NAVIGATION
  // ================================
  navigate(page) {
    REF.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === 'page-' + page ? 'block' : 'none');
    if (page === 'dashboard') REF.renderDashboard();
    else if (page === 'intake') REF.renderDeviceIntake();
    else if (page === 'testing') REF.renderTesting();
    else if (page === 'repairs') REF.renderRepairs();
    else if (page === 'quality') REF.renderQuality();
    else if (page === 'inventory') REF.renderInventory();
    else if (page === 'resale') REF.renderResale();
    else if (page === 'reports') REF.renderReports();
    document.getElementById('pageTitle').textContent = (document.querySelector('[data-page="' + page + '"]')?.textContent?.trim()) || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },
  renderCurrentPage() { REF.navigate(REF.currentPage); },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const devices = REF.devices;
    const total = devices.length;
    const received = devices.filter(d => d.stage === 'Inspection' || d.stage === 'Device Intake').length;
    const refurbished = devices.filter(d => d.status === 'Refurbished Inventory').length;
    const resold = devices.filter(d => d.resold).length;
    const rejected = devices.filter(d => d.status === 'Rejected').length;
    const totalRepairCost = devices.reduce((s, d) => s + (d.repairCost || 0), 0);
    const completedCount = refurbished + resold;
    const successRate = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    const expectedRev = devices.filter(d => d.status !== 'Rejected').reduce((s, d) => s + (d.estResaleValue || 0), 0);
    const resaleInv = devices.filter(d => d.stage === 'Refurbished Inventory').length;

    document.getElementById('refDevicesReceived').textContent = received;
    document.getElementById('refDevicesRefurbished').textContent = completedCount;
    document.getElementById('refDevicesRejected').textContent = rejected;
    document.getElementById('refRepairCost').textContent = '$' + totalRepairCost.toLocaleString();
    document.getElementById('refSuccessRate').textContent = successRate + '%';
    document.getElementById('refExpectedRevenue').textContent = '$' + expectedRev.toLocaleString();
    document.getElementById('refResaleInventory').textContent = resaleInv;

    const my = REF.charts.colors;

    // Status distribution pie
    const statusCtx = document.getElementById('refStatusChart');
    if (statusCtx) {
      const statuses = {};
      const stages = ['Inspection', 'Device Intake', 'Testing', 'Repair Evaluation', 'Quality Check', 'Refurbished Inventory', 'Resale', 'Rejected'];
      stages.forEach(s => { statuses[s] = devices.filter(d => d.stage === s).length; });
      REF.charts.create(statusCtx, {
        type: 'doughnut', data: {
          labels: Object.keys(statuses).filter(k => statuses[k] > 0),
          datasets: [{ data: Object.values(statuses).filter(v => v > 0), backgroundColor: [my.yellow, my.cyan, my.blue, my.orange, my.purple, my.green, my.teal, my.red], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 8, font: { size: 10 } } } } }
      });
    }

    // Weekly device intake trend
    const trendCtx = document.getElementById('refTrendChart');
    if (trendCtx) {
      const weekly = { 'Week 1': 0, 'Week 2': 0, 'Week 3': 0, 'Week 4': 0 };
      devices.forEach(d => {
        const day = parseInt(d.receivedDate?.split('-')[2]) || 1;
        if (day <= 7) weekly['Week 1']++;
        else if (day <= 14) weekly['Week 2']++;
        else if (day <= 21) weekly['Week 3']++;
        else weekly['Week 4']++;
      });
      REF.charts.create(trendCtx, {
        type: 'bar', data: {
          labels: Object.keys(weekly),
          datasets: [{ label: 'Devices Received', data: Object.values(weekly), backgroundColor: my.blueBg, borderColor: my.blue, borderWidth: 1, borderRadius: 3 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
      });
    }

    // Device types breakdown
    const typeCtx = document.getElementById('refTypeChart');
    if (typeCtx) {
      const types = {};
      devices.forEach(d => { types[d.type] = (types[d.type] || 0) + 1; });
      REF.charts.create(typeCtx, {
        type: 'doughnut', data: {
          labels: Object.keys(types), datasets: [{ data: Object.values(types), backgroundColor: [my.green, my.blue, my.orange, my.yellow, my.purple, my.cyan, my.red, my.gray], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 8, font: { size: 10 } } } } }
      });
    }

    // Repair cost by device
    const costCtx = document.getElementById('refCostChart');
    if (costCtx) {
      const withCosts = devices.filter(d => d.repairCost > 0).slice(0, 8);
      REF.charts.create(costCtx, {
        type: 'bar', data: {
          labels: withCosts.map(d => d.id),
          datasets: [{ label: 'Repair Cost ($)', data: withCosts.map(d => d.repairCost), backgroundColor: my.redBg, borderColor: my.red, borderWidth: 1, borderRadius: 3 }]
        },
        options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true } } }
      });
    }

    // Recent devices table
    const recentEl = document.getElementById('refRecentDevices');
    if (recentEl) {
      recentEl.innerHTML = devices.slice(0, 5).map(d => {
        const stageColor = d.stage === 'Refurbished Inventory' || d.stage === 'Resale' ? '#16a34a' : d.stage === 'Rejected' ? '#dc2626' : '#f59e0b';
        return '<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #f3f4f6;align-items:center">' +
          '<div style="width:8px;height:8px;border-radius:50%;background:' + stageColor + ';flex-shrink:0"></div>' +
          '<div style="flex:1"><strong style="font-size:13px">' + d.id + '</strong> - ' + d.brand + ' ' + d.model +
          '<br><span style="font-size:11px;color:var(--gray-500)">' + d.type + ' · ' + d.stage + '</span></div>' +
          '<span class="status-badge ' + (d.stage === 'Refurbished Inventory' || d.stage === 'Resale' ? 'status-approved' : d.stage === 'Rejected' ? 'status-inactive' : 'status-pending') + '" style="font-size:10px">' + d.stage + '</span>' +
          '</div>';
      }).join('');
    }
  },

  // ================================
  // DEVICE INTAKE
  // ================================
  renderDeviceIntake() {
    const table = document.getElementById('refIntakeTableBody');
    if (!table) return;
    table.innerHTML = REF.devices.filter(d => REF.getStageIdx(d.stage) <= 1).map(d => {
      const stageIdx = REF.getStageIdx(d.stage);
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.serial + '</td>' +
        '<td><span class="status-badge status-pending" style="font-size:10px">' + d.condition + '</span></td>' +
        '<td>' + d.receivedDate + '</td>' +
        '<td><span class="status-badge status-pending">' + d.stage + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          '<button class="action-btn edit" onclick="REF.advanceDevice(\'' + d.id + '\')" title="Advance Stage">→</button>' +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  openDeviceModal(device) {
    const modal = document.getElementById('deviceModal');
    if (!modal) return;
    const isEdit = !!device;
    document.getElementById('deviceModalTitle').textContent = isEdit ? 'Edit Device - ' + device.id : 'New Device Intake';
    document.getElementById('devId').value = device ? device.id : '';
    document.getElementById('devType').value = device ? device.type : 'Laptop';
    document.getElementById('devBrand').value = device ? device.brand : 'Dell';
    document.getElementById('devModel').value = device ? device.model : '';
    document.getElementById('devSerial').value = device ? (device.serial || '') : '';
    document.getElementById('devCondition').value = device ? device.condition : 'Good';
    document.getElementById('devEstValue').value = device ? (device.estResaleValue || 0) : '';
    document.getElementById('devRepairCost').value = device ? (device.repairCost || 0) : 0;
    document.getElementById('devReceivedDate').value = device ? device.receivedDate : new Date().toISOString().split('T')[0];
    document.getElementById('devSource').value = device ? (device.customerSource || '') : '';
    document.getElementById('devNotes').value = device ? (device.notes || '') : '';
    document.getElementById('devRejection').value = device ? (device.rejectionReason || '') : '';
    const rejGroup = document.getElementById('devRejectionGroup');
    if (rejGroup) rejGroup.style.display = device && device.status === 'Rejected' ? 'block' : 'none';
    modal.classList.add('open');
  },
  closeDeviceModal() { document.getElementById('deviceModal')?.classList.remove('open'); },

  saveDevice() {
    const id = document.getElementById('devId').value;
    const type = document.getElementById('devType').value;
    const brand = document.getElementById('devBrand').value;
    const model = document.getElementById('devModel').value.trim();
    const serial = document.getElementById('devSerial').value.trim();
    const condition = document.getElementById('devCondition').value;
    const estVal = parseFloat(document.getElementById('devEstValue').value) || 0;
    const repairCost = parseFloat(document.getElementById('devRepairCost').value) || 0;
    const receivedDate = document.getElementById('devReceivedDate').value;
    const source = document.getElementById('devSource').value.trim();
    const notes = document.getElementById('devNotes').value.trim();

    if (!model) { REF.notify.error('Please enter the device model'); return; }
    if (!serial) { REF.notify.error('Please enter the serial number'); return; }

    if (id) {
      const d = REF.devices.find(dev => dev.id === id);
      if (!d) return;
      d.type = type; d.brand = brand; d.model = model; d.serial = serial;
      d.condition = condition; d.estResaleValue = estVal; d.repairCost = repairCost;
      d.receivedDate = receivedDate; d.customerSource = source; d.notes = notes;
      if (d.status === 'Rejected') d.rejectionReason = document.getElementById('devRejection').value.trim();
      REF.notify.success('Device ' + id + ' updated');
    } else {
      const existing = REF.devices;
      const maxNum = existing.reduce((max, d) => { const n = parseInt(d.id.replace('DEV-', '')) || 0; return n > max ? n : max; }, 1000);
      const newDev = {
        id: 'DEV-' + (maxNum + 1),
        type, brand, model, serial, condition,
        receivedDate, repairCost,
        status: 'Inspection', stage: 'Inspection',
        estResaleValue: estVal,
        notes, customerSource: source,
        rejectionReason: null, resalePrice: null, resaleDate: null, resold: false,
      };
      REF.devices.push(newDev);
      REF.notify.success('Device ' + newDev.id + ' registered for inspection');
    }
    REF.saveDevices();
    REF.closeDeviceModal();
    REF.renderCurrentPage();
  },

  editDevice(id) {
    const d = REF.devices.find(dev => dev.id === id);
    if (d) REF.openDeviceModal(d);
  },

  viewDevice(id) {
    const d = REF.devices.find(dev => dev.id === id);
    if (!d) return;
    const modal = document.getElementById('detailModal');
    if (!modal) return;
    document.getElementById('detailModalTitle').textContent = d.id + ' - ' + d.brand + ' ' + d.model;

    const testRecords = REF.testing.filter(t => t.deviceId === id);
    const repairRecords = REF.repairs.filter(r => r.deviceId === id);
    const qcRecords = REF.quality.filter(q => q.deviceId === id);
    const resaleRecord = REF.resales.find(r => r.deviceId === id);

    let html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">' +
      '<div class="info-card" style="padding:12px">' +
        '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">📋 Device Info</h4>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Type:</span> <strong>' + d.type + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Brand:</span> <strong>' + d.brand + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Model:</span> <strong>' + d.model + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Serial:</span> <strong>' + d.serial + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Condition:</span> <span class="status-badge status-pending" style="font-size:10px">' + d.condition + '</span></div>' +
      '</div>' +
      '<div class="info-card" style="padding:12px">' +
        '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">💰 Financial</h4>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Est. Resale Value:</span> <strong>$' + (d.estResaleValue || 0).toLocaleString() + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Repair Cost:</span> <strong>$' + (d.repairCost || 0).toLocaleString() + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Net Value:</span> <strong>$' + ((d.estResaleValue || 0) - (d.repairCost || 0)).toLocaleString() + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Resold:</span> <strong>' + (d.resold ? 'Yes - $' + d.resalePrice : 'No') + '</strong></div>' +
        '<div style="font-size:12px;padding:2px 0"><span style="color:var(--gray-500)">Status:</span> <span class="status-badge ' + (d.stage === 'Refurbished Inventory' || d.stage === 'Resale' ? 'status-approved' : d.stage === 'Rejected' ? 'status-inactive' : 'status-pending') + '" style="font-size:10px">' + d.stage + '</span></div>' +
      '</div></div>';

    html += '<div class="info-card" style="padding:12px;margin-bottom:12px">' +
      '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">📝 Notes</h4>' +
      '<p style="font-size:12px;color:var(--gray-500);background:var(--gray-50);padding:8px;border-radius:6px">' + (d.notes || 'No notes') + '</p>' +
      (d.rejectionReason ? '<p style="font-size:12px;color:var(--danger);margin-top:4px">Rejection: ' + d.rejectionReason + '</p>' : '') +
    '</div>';

    // Workflow timeline
    const stages = REF.workflowStages;
    const currentIdx = REF.getStageIdx(d.stage);
    html += '<div class="info-card" style="padding:12px;margin-bottom:12px">' +
      '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">🔄 Workflow</h4>' +
      '<div style="display:flex;gap:3px;flex-wrap:wrap">' +
      stages.map((s, i) => '<div style="flex:1;min-width:40px;text-align:center;padding:4px 2px;border-radius:4px;font-size:9px;font-weight:600;background:' + (i <= currentIdx && d.stage !== 'Rejected' ? '#0d7a3e' : '#e5e7eb') + ';color:' + (i <= currentIdx && d.stage !== 'Rejected' ? 'white' : '#9ca3af') + '">' + s.substring(0, 5) + '</div>').join('') +
      '</div></div>';

    // Testing records
    html += '<div class="info-card" style="padding:12px;margin-bottom:12px">' +
      '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">🔬 Testing Records (' + testRecords.length + ')</h4>';
    if (testRecords.length) {
      html += '<div style="font-size:12px">' + testRecords.map(t =>
        '<div style="padding:6px 0;border-bottom:1px solid #f3f4f6"><strong>' + t.category + '</strong> - ' +
        '<span style="color:' + (t.result === 'Pass' ? 'var(--success)' : t.result === 'Fail' ? 'var(--danger)' : 'var(--warning)') + '">' + t.result + '</span> - ' + t.date +
        '<br><span style="color:var(--gray-500);font-size:11px">' + t.details + '</span></div>'
      ).join('') + '</div>';
    } else { html += '<p style="font-size:12px;color:var(--gray-500)">No testing records</p>'; }
    html += '</div>';

    // Repair records
    html += '<div class="info-card" style="padding:12px;margin-bottom:12px">' +
      '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">🔧 Repair Records (' + repairRecords.length + ')</h4>';
    if (repairRecords.length) {
      html += '<div style="font-size:12px">' + repairRecords.map(r =>
        '<div style="padding:6px 0;border-bottom:1px solid #f3f4f6"><strong>' + r.parts + '</strong> - $' + r.cost +
        ' - <span style="color:' + (r.status === 'Completed' ? 'var(--success)' : 'var(--warning)') + '">' + r.status + '</span>' +
        '<br><span style="color:var(--gray-500);font-size:11px">' + r.description + '</span></div>'
      ).join('') + '</div>';
    } else { html += '<p style="font-size:12px;color:var(--gray-500)">No repair records</p>'; }
    html += '</div>';

    // Quality records
    html += '<div class="info-card" style="padding:12px;margin-bottom:12px">' +
      '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">✅ Quality Checks (' + qcRecords.length + ')</h4>';
    if (qcRecords.length) {
      html += '<div style="font-size:12px">' + qcRecords.map(q =>
        '<div style="padding:6px 0;border-bottom:1px solid #f3f4f6"><strong>' + q.date + '</strong> - ' +
        '<span style="color:' + (q.result === 'Pass' ? 'var(--success)' : 'var(--danger)') + '">' + q.result + '</span>' +
        '<br><span style="color:var(--gray-500);font-size:11px">' + q.details + '</span></div>'
      ).join('') + '</div>';
    } else { html += '<p style="font-size:12px;color:var(--gray-500)">No quality checks</p>'; }
    html += '</div>';

    // Resale info
    if (resaleRecord) {
      html += '<div class="info-card" style="padding:12px">' +
        '<h4 style="font-size:13px;font-weight:700;margin-bottom:8px">💰 Resale</h4>' +
        '<div style="font-size:12px">Sold to ' + resaleRecord.customer + ' on ' + resaleRecord.date + ' for <strong>$' + resaleRecord.salePrice + '</strong> (Margin: $' + resaleRecord.margin + ')</div>' +
      '</div>';
    }

    document.getElementById('detailModalBody').innerHTML = html;
    modal.classList.add('open');
  },

  closeDetailModal() { document.getElementById('detailModal')?.classList.remove('open'); },

  advanceDevice(id) {
    const d = REF.devices.find(dev => dev.id === id);
    if (!d) return;
    const idx = REF.getStageIdx(d.stage);
    if (idx >= 0 && idx < REF.workflowStages.length - 1) {
      d.stage = REF.workflowStages[idx + 1];
      d.status = d.stage;
      if (d.stage === 'Refurbished Inventory') { d.repairCost = REF.repairs.filter(r => r.deviceId === d.id).reduce((s, r) => s + r.cost, 0); }
      REF.saveDevices();
      REF.notify.success(d.id + ' advanced to ' + d.stage);
      REF.renderCurrentPage();
    }
  },

  rejectDevice(id) {
    const d = REF.devices.find(dev => dev.id === id);
    if (!d) return;
    const reason = prompt('Enter rejection reason for ' + d.id + ':');
    if (!reason) return;
    d.status = 'Rejected';
    d.stage = 'Rejected';
    d.rejectionReason = reason;
    REF.saveDevices();
    REF.notify.success(d.id + ' marked as Rejected');
    REF.renderCurrentPage();
  },

  // ================================
  // TESTING
  // ================================
  renderTesting() {
    const table = document.getElementById('refTestingTableBody');
    if (!table) return;
    const testable = REF.devices.filter(d => REF.getStageIdx(d.stage) >= 2 || ['Testing', 'Repair Evaluation', 'Quality Check', 'Refurbished Inventory', 'Resale'].includes(d.stage));
    table.innerHTML = testable.map(d => {
      const tests = REF.testing.filter(t => t.deviceId === d.id);
      const lastTest = tests[tests.length - 1];
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + (lastTest ? lastTest.date : '-') + '</td>' +
        '<td>' + (lastTest ? '<span class="status-badge ' + (lastTest.result === 'Pass' ? 'status-approved' : lastTest.result === 'Fail' ? 'status-inactive' : 'status-pending') + '" style="font-size:10px">' + lastTest.result + '</span>' : '<span style="font-size:11px;color:var(--gray-500)">Not tested</span>') + '</td>' +
        '<td>' + tests.length + ' test(s)</td>' +
        '<td><span class="status-badge status-pending" style="font-size:10px">' + d.stage + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          '<button class="action-btn edit" onclick="REF.openTestModal(\'' + d.id + '\')" title="Add Test">🔬</button>' +
          (lastTest && lastTest.result === 'Pass' ? '<button class="action-btn edit" onclick="REF.advanceDevice(\'' + d.id + '\')" title="Advance">→</button>' : '') +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  openTestModal(deviceId) {
    const modal = document.getElementById('testModal');
    if (!modal) return;
    document.getElementById('testDeviceId').value = deviceId;
    const d = REF.devices.find(dev => dev.id === deviceId);
    document.getElementById('testModalTitle').textContent = 'Testing - ' + deviceId + ' (' + (d ? d.brand + ' ' + d.model : '') + ')';
    document.getElementById('testCategory').value = 'Hardware';
    document.getElementById('testResult').value = 'Pass';
    document.getElementById('testDetails').value = '';
    document.getElementById('testNextSteps').value = '';
    modal.classList.add('open');
  },
  closeTestModal() { document.getElementById('testModal')?.classList.remove('open'); },

  saveTest() {
    const deviceId = document.getElementById('testDeviceId').value;
    const d = REF.devices.find(dev => dev.id === deviceId);
    if (!d) return;
    const category = document.getElementById('testCategory').value;
    const result = document.getElementById('testResult').value;
    const details = document.getElementById('testDetails').value.trim();
    const nextSteps = document.getElementById('testNextSteps').value.trim();

    if (!details) { REF.notify.error('Please enter test details'); return; }

    const existing = REF.testing;
    const maxNum = existing.reduce((max, t) => { const n = parseInt(t.id.replace('TST-', '')) || 0; return n > max ? n : max; }, 1000);
    const testRecord = {
      id: 'TST-' + (maxNum + 1),
      deviceId, tester: REF.currentUser?.name || 'Refurbishment Manager',
      date: new Date().toISOString().split('T')[0],
      category, result, details, nextSteps,
    };
    REF.testing.push(testRecord);
    REF.saveTesting();

    if (d.stage === 'Testing' || d.stage === 'Device Intake') {
      if (result === 'Pass' || result === 'Pass with Issues') {
        d.stage = 'Repair Evaluation';
        d.status = 'Repair Evaluation';
      } else if (result === 'Fail') {
        d.status = 'Rejected';
        d.stage = 'Rejected';
        d.rejectionReason = 'Failed testing: ' + details;
        REF.notify.warning(deviceId + ' rejected due to test failure');
      }
      REF.saveDevices();
    }

    REF.closeTestModal();
    REF.notify.success('Test record saved for ' + deviceId);
    REF.renderCurrentPage();
  },

  // ================================
  // REPAIRS
  // ================================
  renderRepairs() {
    const table = document.getElementById('refRepairsTableBody');
    if (!table) return;
    const repairDevices = REF.devices.filter(d => REF.getStageIdx(d.stage) >= 3 || d.repairCost > 0);
    table.innerHTML = repairDevices.map(d => {
      const repairs = REF.repairs.filter(r => r.deviceId === d.id);
      const totalCost = repairs.reduce((s, r) => s + r.cost, 0);
      const pending = repairs.filter(r => r.status !== 'Completed').length;
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + repairs.length + '</td>' +
        '<td>$' + totalCost.toLocaleString() + '</td>' +
        '<td>' + (pending > 0 ? '<span class="status-badge status-pending" style="font-size:10px">' + pending + ' pending</span>' : '<span class="status-badge status-approved" style="font-size:10px">All done</span>') + '</td>' +
        '<td><span class="status-badge status-pending" style="font-size:10px">' + d.stage + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          '<button class="action-btn edit" onclick="REF.openRepairModal(\'' + d.id + '\')" title="Add Repair">🔧</button>' +
          (pending === 0 && d.stage === 'Repair Evaluation' ? '<button class="action-btn edit" onclick="REF.advanceDevice(\'' + d.id + '\')" title="Advance">→</button>' : '') +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  openRepairModal(deviceId) {
    const modal = document.getElementById('repairModal');
    if (!modal) return;
    document.getElementById('repairDeviceId').value = deviceId;
    const d = REF.devices.find(dev => dev.id === deviceId);
    document.getElementById('repairModalTitle').textContent = 'Repair - ' + deviceId + ' (' + (d ? d.brand + ' ' + d.model : '') + ')';
    document.getElementById('repairParts').value = '';
    document.getElementById('repairCost').value = '';
    document.getElementById('repairDesc').value = '';
    document.getElementById('repairStatus').value = 'Pending';
    modal.classList.add('open');
  },
  closeRepairModal() { document.getElementById('repairModal')?.classList.remove('open'); },

  saveRepair() {
    const deviceId = document.getElementById('repairDeviceId').value;
    const parts = document.getElementById('repairParts').value.trim();
    const cost = parseFloat(document.getElementById('repairCost').value) || 0;
    const desc = document.getElementById('repairDesc').value.trim();
    const status = document.getElementById('repairStatus').value;

    if (!parts) { REF.notify.error('Please enter parts replaced'); return; }
    if (cost <= 0) { REF.notify.error('Please enter a valid repair cost'); return; }

    const existing = REF.repairs;
    const maxNum = existing.reduce((max, r) => { const n = parseInt(r.id.replace('RPR-', '')) || 0; return n > max ? n : max; }, 1000);
    const repair = {
      id: 'RPR-' + (maxNum + 1),
      deviceId, technician: REF.currentUser?.name || 'Refurbishment Manager',
      date: new Date().toISOString().split('T')[0],
      parts, cost, description: desc, status,
      completedDate: status === 'Completed' ? new Date().toISOString().split('T')[0] : null,
    };
    REF.repairs.push(repair);
    REF.saveRepairs();

    const d = REF.devices.find(dev => dev.id === deviceId);
    if (d && d.stage === 'Repair Evaluation' && status === 'Completed') {
      d.stage = 'Quality Check';
      d.status = 'Quality Check';
      d.repairCost = REF.repairs.filter(r => r.deviceId === deviceId).reduce((s, r) => s + r.cost, 0);
      REF.saveDevices();
    }

    REF.closeRepairModal();
    REF.notify.success('Repair record saved for ' + deviceId);
    REF.renderCurrentPage();
  },

  // ================================
  // QUALITY INSPECTION
  // ================================
  renderQuality() {
    const table = document.getElementById('refQualityTableBody');
    if (!table) return;
    const qcDevices = REF.devices.filter(d => d.stage === 'Quality Check' || d.stage === 'Refurbished Inventory' || d.stage === 'Resale');
    table.innerHTML = qcDevices.map(d => {
      const qc = REF.quality.filter(q => q.deviceId === d.id);
      const lastQC = qc[qc.length - 1];
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + (lastQC ? lastQC.date : '-') + '</td>' +
        '<td>' + (lastQC ? '<span class="status-badge status-approved" style="font-size:10px">' + lastQC.result + '</span>' : '<span style="font-size:11px;color:var(--gray-500)">Pending</span>') + '</td>' +
        '<td><span class="status-badge status-pending" style="font-size:10px">' + d.stage + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          '<button class="action-btn edit" onclick="REF.openQualityModal(\'' + d.id + '\')" title="Quality Check">✅</button>' +
          (d.stage === 'Quality Check' && lastQC && lastQC.result === 'Pass' ? '<button class="action-btn edit" onclick="REF.advanceDevice(\'' + d.id + '\')" title="To Inventory">→</button>' : '') +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  openQualityModal(deviceId) {
    const modal = document.getElementById('qualityModal');
    if (!modal) return;
    document.getElementById('qcDeviceId').value = deviceId;
    const d = REF.devices.find(dev => dev.id === deviceId);
    document.getElementById('qualityModalTitle').textContent = 'Quality Check - ' + deviceId + ' (' + (d ? d.brand + ' ' + d.model : '') + ')';
    document.getElementById('qcResult').value = 'Pass';
    document.getElementById('qcDetails').value = '';
    document.getElementById('qcNextSteps').value = '';
    modal.classList.add('open');
  },
  closeQualityModal() { document.getElementById('qualityModal')?.classList.remove('open'); },

  saveQuality() {
    const deviceId = document.getElementById('qcDeviceId').value;
    const result = document.getElementById('qcResult').value;
    const details = document.getElementById('qcDetails').value.trim();
    const nextSteps = document.getElementById('qcNextSteps').value.trim();

    if (!details) { REF.notify.error('Please enter quality check details'); return; }

    const existing = REF.quality;
    const maxNum = existing.reduce((max, q) => { const n = parseInt(q.id.replace('QC-', '')) || 0; return n > max ? n : max; }, 1000);
    const qcRecord = {
      id: 'QC-' + (maxNum + 1),
      deviceId, inspector: REF.currentUser?.name || 'Refurbishment Manager',
      date: new Date().toISOString().split('T')[0],
      result, details, nextSteps,
    };
    REF.quality.push(qcRecord);
    REF.saveQuality();

    const d = REF.devices.find(dev => dev.id === deviceId);
    if (d && d.stage === 'Quality Check' && result === 'Pass') {
      d.stage = 'Refurbished Inventory';
      d.status = 'Refurbished Inventory';
      REF.saveDevices();
    }

    REF.closeQualityModal();
    REF.notify.success('Quality check recorded for ' + deviceId);
    REF.renderCurrentPage();
  },

  // ================================
  // REFURBISHED INVENTORY
  // ================================
  renderInventory() {
    const table = document.getElementById('refInventoryTableBody');
    if (!table) return;
    const invDevices = REF.devices.filter(d => d.stage === 'Refurbished Inventory' || (d.stage === 'Resale' && d.resold));
    table.innerHTML = invDevices.map(d => {
      const totalCost = REF.repairs.filter(r => r.deviceId === d.id).reduce((s, r) => s + r.cost, 0);
      const margin = (d.estResaleValue || 0) - totalCost;
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.serial + '</td>' +
        '<td>$' + (d.estResaleValue || 0).toLocaleString() + '</td>' +
        '<td>$' + totalCost.toLocaleString() + '</td>' +
        '<td>$' + margin.toLocaleString() + '</td>' +
        '<td><span class="status-badge ' + (d.resold ? 'status-approved' : 'status-pending') + '" style="font-size:10px">' + (d.resold ? 'Sold' : 'Available') + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          (!d.resold ? '<button class="action-btn edit" onclick="REF.openResaleModal(\'' + d.id + '\')" title="Record Sale">💰</button>' : '') +
          (!d.resold ? '<button class="action-btn edit" onclick="REF.advanceDevice(\'' + d.id + '\')" title="To Resale">→</button>' : '') +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  // ================================
  // RESALE
  // ================================
  renderResale() {
    const table = document.getElementById('refResaleTableBody');
    if (!table) return;
    const resaleDevices = REF.devices.filter(d => d.stage === 'Resale' || d.resold);
    table.innerHTML = resaleDevices.sort((a, b) => (b.resaleDate || '') > (a.resaleDate || '') ? 1 : -1).map(d => {
      const totalCost = REF.repairs.filter(r => r.deviceId === d.id).reduce((s, r) => s + r.cost, 0);
      const margin = (d.resalePrice || 0) - totalCost;
      const resale = REF.resales.find(r => r.deviceId === d.id);
      return '<tr>' +
        '<td><strong>' + d.id + '</strong></td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.type + '</td>' +
        '<td>$' + (d.estResaleValue || 0).toLocaleString() + '</td>' +
        '<td><strong>$' + (d.resalePrice || 0).toLocaleString() + '</strong></td>' +
        '<td>$' + totalCost.toLocaleString() + '</td>' +
        '<td><strong style="color:' + (margin >= 0 ? 'var(--success)' : 'var(--danger)') + '">$' + margin.toLocaleString() + '</strong></td>' +
        '<td>' + (resale ? resale.customer : '-') + '</td>' +
        '<td>' + (d.resaleDate || '-') + '</td>' +
        '<td><span class="status-badge ' + (d.resold ? 'status-approved' : 'status-pending') + '" style="font-size:10px">' + (d.resold ? 'Sold' : 'Listed') + '</span></td>' +
        '<td><div class="action-btns">' +
          '<button class="action-btn view" onclick="REF.viewDevice(\'' + d.id + '\')" title="View">🔍</button>' +
          (!d.resold ? '<button class="action-btn edit" onclick="REF.openResaleModal(\'' + d.id + '\')" title="Record Sale">💰</button>' : '') +
        '</div></td>' +
        '</tr>';
    }).join('');
  },

  openResaleModal(deviceId) {
    const modal = document.getElementById('resaleModal');
    if (!modal) return;
    document.getElementById('resaleDeviceId').value = deviceId;
    const d = REF.devices.find(dev => dev.id === deviceId);
    document.getElementById('resaleModalTitle').textContent = 'Record Sale - ' + deviceId + ' (' + (d ? d.brand + ' ' + d.model : '') + ')';
    document.getElementById('resaleCustomer').value = '';
    document.getElementById('resalePrice').value = d ? d.estResaleValue || '' : '';
    document.getElementById('resalePayment').value = 'Credit Card';
    document.getElementById('resaleNotes').value = '';
    modal.classList.add('open');
  },
  closeResaleModal() { document.getElementById('resaleModal')?.classList.remove('open'); },

  saveResale() {
    const deviceId = document.getElementById('resaleDeviceId').value;
    const d = REF.devices.find(dev => dev.id === deviceId);
    if (!d) return;
    const customer = document.getElementById('resaleCustomer').value.trim();
    const price = parseFloat(document.getElementById('resalePrice').value) || 0;
    const payment = document.getElementById('resalePayment').value;
    const notes = document.getElementById('resaleNotes').value.trim();

    if (!customer) { REF.notify.error('Please enter customer name'); return; }
    if (price <= 0) { REF.notify.error('Please enter a valid sale price'); return; }

    const totalCost = REF.repairs.filter(r => r.deviceId === deviceId).reduce((s, r) => s + r.cost, 0);
    const margin = price - totalCost;

    const existing = REF.resales;
    const maxNum = existing.reduce((max, r) => { const n = parseInt(r.id.replace('RSL-', '')) || 0; return n > max ? n : max; }, 1000);
    const resale = {
      id: 'RSL-' + (maxNum + 1),
      deviceId, customer, date: new Date().toISOString().split('T')[0],
      salePrice: price, margin, paymentMethod: payment, notes, status: 'Completed',
    };
    REF.resales.push(resale);
    REF.saveResales();

    d.resold = true;
    d.resalePrice = price;
    d.resaleDate = resale.date;
    d.stage = 'Resale';
    d.status = 'Resale';
    REF.saveDevices();

    REF.closeResaleModal();
    REF.notify.success(deviceId + ' sold for $' + price.toLocaleString());
    REF.renderCurrentPage();
  },

  // ================================
  // REPORTS
  // ================================
  renderReports() {
    REF.renderRefurbishedAssetsReport();
    REF.renderResalePerformanceReport();
  },

  renderRefurbishedAssetsReport() {
    const table = document.getElementById('refAssetsReportBody');
    if (!table) return;
    const assets = REF.devices.filter(d => d.status === 'Refurbished Inventory' || d.status === 'Resale' || d.resold).sort((a, b) => b.receivedDate > a.receivedDate ? 1 : -1);
    const totalEstValue = assets.reduce((s, d) => s + (d.estResaleValue || 0), 0);
    const totalRepairCost = assets.reduce((s, d) => s + (d.repairCost || 0), 0);
    const totalResalePrice = assets.reduce((s, d) => s + (d.resalePrice || 0), 0);

    document.getElementById('refAssetsCount').textContent = assets.length;
    document.getElementById('refAssetsEstValue').textContent = '$' + totalEstValue.toLocaleString();
    document.getElementById('refAssetsRepairCost').textContent = '$' + totalRepairCost.toLocaleString();
    document.getElementById('refAssetsResaleTotal').textContent = '$' + totalResalePrice.toLocaleString();

    table.innerHTML = assets.map(d => {
      const cost = REF.repairs.filter(r => r.deviceId === d.id).reduce((s, r) => s + r.cost, 0);
      const margin = (d.resalePrice || d.estResaleValue || 0) - cost;
      return '<tr>' +
        '<td>' + d.id + '</td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.serial + '</td>' +
        '<td>' + d.receivedDate + '</td>' +
        '<td>$' + (d.estResaleValue || 0).toLocaleString() + '</td>' +
        '<td>$' + cost.toLocaleString() + '</td>' +
        '<td>$' + margin.toLocaleString() + '</td>' +
        '<td>' + (d.resold ? '<strong style="color:var(--success)">$' + d.resalePrice + '</strong>' : '<span class="status-badge status-pending" style="font-size:10px">Available</span>') + '</td>' +
        '<td><span class="status-badge ' + (d.resold || d.stage === 'Resale' ? 'status-approved' : 'status-active') + '" style="font-size:10px">' + (d.resold ? 'Sold' : 'In Inventory') + '</span></td>' +
        '</tr>';
    }).join('');

    // Assets chart
    const ctx = document.getElementById('refAssetsChart');
    if (ctx) {
      const byMonth = {};
      assets.forEach(d => {
        const m = d.resaleDate || d.receivedDate;
        if (m) { const mk = m.substring(0, 7); byMonth[mk] = (byMonth[mk] || 0) + 1; }
      });
      REF.charts.destroy(ctx.id);
      REF.charts.create(ctx, {
        type: 'line', data: {
          labels: Object.keys(byMonth).map(l => { const p = l.split('-'); return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(p[1])-1] + ' ' + p[0]; }),
          datasets: [{ label: 'Refurbished Assets', data: Object.values(byMonth), borderColor: REF.charts.colors.green, backgroundColor: REF.charts.colors.greenBg, fill: true, tension: 0.4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
      });
    }
  },

  renderResalePerformanceReport() {
    const table = document.getElementById('refResaleReportBody');
    if (!table) return;
    const sold = REF.devices.filter(d => d.resold).sort((a, b) => (b.resaleDate || '') > (a.resaleDate || '') ? 1 : -1);
    const totalRev = sold.reduce((s, d) => s + (d.resalePrice || 0), 0);
    const totalCost = sold.reduce((s, d) => s + (d.repairCost || 0), 0);
    const totalMargin = totalRev - totalCost;
    const marginPct = totalRev > 0 ? Math.round((totalMargin / totalRev) * 100) : 0;

    document.getElementById('refResaleSold').textContent = sold.length;
    document.getElementById('refResaleRevenue').textContent = '$' + totalRev.toLocaleString();
    document.getElementById('refResaleMargin').textContent = '$' + totalMargin.toLocaleString();
    document.getElementById('refResaleMarginPct').textContent = marginPct + '%';

    table.innerHTML = sold.map(d => {
      const cost = REF.repairs.filter(r => r.deviceId === d.id).reduce((s, r) => s + r.cost, 0);
      const margin = (d.resalePrice || 0) - cost;
      const resale = REF.resales.find(r => r.deviceId === d.id);
      return '<tr>' +
        '<td>' + d.id + '</td>' +
        '<td>' + d.brand + ' ' + d.model + '</td>' +
        '<td>' + d.type + '</td>' +
        '<td>' + (resale ? resale.customer : '-') + '</td>' +
        '<td>' + (resale ? resale.date : d.resaleDate) + '</td>' +
        '<td><strong>$' + (d.resalePrice || 0).toLocaleString() + '</strong></td>' +
        '<td>$' + cost.toLocaleString() + '</td>' +
        '<td><strong style="color:' + (margin >= 0 ? 'var(--success)' : 'var(--danger)') + '">$' + margin.toLocaleString() + '</strong></td>' +
        '<td>' + (resale ? resale.paymentMethod : '-') + '</td>' +
        '</tr>';
    }).join('');

    // Revenue chart
    const ctx = document.getElementById('refResaleChart');
    if (ctx) {
      const byMonth = {};
      sold.forEach(d => {
        const m = d.resaleDate;
        if (m) { const mk = m.substring(0, 7); byMonth[mk] = (byMonth[mk] || 0) + (d.resalePrice || 0); }
      });
      REF.charts.destroy(ctx.id);
      REF.charts.create(ctx, {
        type: 'bar', data: {
          labels: Object.keys(byMonth).map(l => { const p = l.split('-'); return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(p[1])-1] + ' ' + p[0]; }),
          datasets: [
            { label: 'Revenue', data: Object.values(byMonth), backgroundColor: REF.charts.colors.greenBg, borderColor: REF.charts.colors.green, borderWidth: 1, borderRadius: 3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => '$' + v } } } }
      });
    }
  },

  // ================================
  // INIT
  // ================================
  init() {
    const session = REF.auth.getSession();
    if (session) {
      REF.currentUser = REF.refUsers.find(u => u.id === session.id);
    } else {
      if (!window.location.pathname.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    if (REF.currentUser) {
      document.querySelectorAll('.admin-name').forEach(el => el.textContent = REF.currentUser.name);
      document.querySelectorAll('.admin-role').forEach(el => el.textContent = REF.currentUser.role);
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = REF.currentUser.name.split(' ').map(w => w[0]).join('');
      });
      REF.loadDevices();
      REF.loadTesting();
      REF.loadRepairs();
      REF.loadQuality();
      REF.loadResales();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) REF.navigate(item.dataset.page); });
    });
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { REF.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    REF.navigate(params.get('page') || 'dashboard');
  },
};

document.addEventListener('DOMContentLoaded', () => REF.init());
