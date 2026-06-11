// ============================
// GREEN ERA RECYCLERS - ACCOUNTS MODULE
// ============================
const ACC = {
  version: '1.0.0',
  currentUser: null,
  currentPage: 'dashboard',

  accUsers: [
    { id: 'ACC001', name: 'David Lee', email: 'david@greenrecyclers.com', password: 'David@123', role: 'Accounts Manager' },
  ],

  // Shared data keys (also accessible by Super Admin)
  CONTRACTS_KEY: 'ger_accounts_contracts',
  PAYMENTS_KEY: 'ger_accounts_payments',
  INVOICES_KEY: 'ger_accounts_invoices',
  EXPENSES_KEY: 'ger_accounts_expenses',
  REVENUE_KEY: 'ger_accounts_revenue',

  loadContracts() {
    const stored = localStorage.getItem(ACC.CONTRACTS_KEY);
    if (stored) { ACC.contracts = JSON.parse(stored); return; }
    ACC.seedContracts();
  },
  saveContracts() {
    localStorage.setItem(ACC.CONTRACTS_KEY, JSON.stringify(ACC.contracts));
  },
  seedContracts() {
    ACC.contracts = [
      { id: 'CT-2026-001', customerName: 'Acme Corporation', contactPerson: '+1 555-2001', materialWeight: 25000, materialValue: 285000, processingCost: 42000, netValue: 243000, status: 'valued', paymentStatus: 'paid', invoiceStatus: 'generated', date: '2026-03-01', signedDate: '2026-03-15' },
      { id: 'CT-2026-002', customerName: 'GreenTech Solutions Inc.', contactPerson: '+1 555-2002', materialWeight: 8000, materialValue: 195000, processingCost: 28000, netValue: 167000, status: 'submitted', paymentStatus: 'pending', invoiceStatus: 'pending', date: '2026-03-20', signedDate: null },
      { id: 'CT-2026-003', customerName: 'City Municipal Corporation', contactPerson: '+1 555-2003', materialWeight: 75000, materialValue: 520000, processingCost: 85000, netValue: 435000, status: 'pending', paymentStatus: 'pending', invoiceStatus: 'pending', date: '2026-04-01', signedDate: null },
      { id: 'CT-2026-004', customerName: 'TechDispose Inc.', contactPerson: '+1 555-2007', materialWeight: 18000, materialValue: 145000, processingCost: 22000, netValue: 123000, status: 'valuation', paymentStatus: 'pending', invoiceStatus: 'pending', date: '2026-05-20', signedDate: null },
      { id: 'CT-2026-005', customerName: 'SteelWorks Industries', contactPerson: '+1 555-2005', materialWeight: 120000, materialValue: 380000, processingCost: 65000, netValue: 315000, status: 'pending', paymentStatus: 'pending', invoiceStatus: 'pending', date: '2026-04-25', signedDate: null },
    ];
    ACC.saveContracts();
  },

  loadPayments() {
    const stored = localStorage.getItem(ACC.PAYMENTS_KEY);
    if (stored) { ACC.payments = JSON.parse(stored); return; }
    ACC.seedPayments();
  },
  savePayments() {
    localStorage.setItem(ACC.PAYMENTS_KEY, JSON.stringify(ACC.payments));
  },
  seedPayments() {
    ACC.payments = [
      { id: 'PAY-1001', contractId: 'CT-2026-001', type: 'Customer', amount: 243000, status: 'approved', submitted: '2026-03-20', approvedBy: 'Super Admin', approvedAt: '2026-03-25', notes: 'Full payment received via wire transfer' },
      { id: 'PAY-1002', contractId: 'CT-2026-002', type: 'Customer', amount: 167000, status: 'pending_approval', submitted: '2026-04-10', approvedBy: null, approvedAt: null, notes: 'Awaiting Super Admin approval' },
      { id: 'PAY-1003', contractId: 'CT-2026-003', type: 'Customer', amount: 435000, status: 'pending', submitted: null, approvedBy: null, approvedAt: null, notes: 'Material valuation in progress' },
      { id: 'PAY-1004', contractId: 'CT-2026-001', type: 'Vendor', amount: 42000, status: 'approved', submitted: '2026-03-18', approvedBy: 'Super Admin', approvedAt: '2026-03-22', notes: 'Processing cost payment to operations vendor' },
      { id: 'PAY-1005', contractId: null, type: 'Vendor', amount: 18500, status: 'pending_approval', submitted: '2026-06-01', approvedBy: null, approvedAt: null, notes: 'Monthly equipment maintenance fee' },
    ];
    ACC.savePayments();
  },

  loadInvoices() {
    const stored = localStorage.getItem(ACC.INVOICES_KEY);
    if (stored) { ACC.invoices = JSON.parse(stored); return; }
    ACC.seedInvoices();
  },
  saveInvoices() {
    localStorage.setItem(ACC.INVOICES_KEY, JSON.stringify(ACC.invoices));
  },
  seedInvoices() {
    ACC.invoices = [
      { id: 'INV-2026-001', contractId: 'CT-2026-001', customerName: 'Acme Corporation', amount: 243000, issued: '2026-03-20', due: '2026-04-19', status: 'paid', paidAt: '2026-03-25' },
      { id: 'INV-2026-002', contractId: 'CT-2026-002', customerName: 'GreenTech Solutions Inc.', amount: 167000, issued: null, due: null, status: 'pending', paidAt: null },
      { id: 'INV-2026-003', contractId: 'CT-2026-003', customerName: 'City Municipal Corporation', amount: 435000, issued: null, due: null, status: 'draft', paidAt: null },
    ];
    ACC.saveInvoices();
  },

  loadExpenses() {
    const stored = localStorage.getItem(ACC.EXPENSES_KEY);
    if (stored) { ACC.expenses = JSON.parse(stored); return; }
    ACC.seedExpenses();
  },
  saveExpenses() {
    localStorage.setItem(ACC.EXPENSES_KEY, JSON.stringify(ACC.expenses));
  },
  seedExpenses() {
    ACC.expenses = [
      { id: 'EXP-1001', category: 'Processing Costs', amount: 65000, month: 'June', status: 'recorded', date: '2026-06-01', notes: 'Monthly processing costs all contracts' },
      { id: 'EXP-1002', category: 'Transportation', amount: 28500, month: 'June', status: 'recorded', date: '2026-06-05', notes: 'Fleet fuel and maintenance' },
      { id: 'EXP-1003', category: 'Utilities', amount: 12400, month: 'June', status: 'recorded', date: '2026-06-08', notes: 'Plant electricity and water' },
      { id: 'EXP-1004', category: 'Salaries', amount: 180000, month: 'June', status: 'recorded', date: '2026-06-01', notes: 'Monthly payroll all departments' },
      { id: 'EXP-1005', category: 'Equipment', amount: 32000, month: 'June', status: 'recorded', date: '2026-06-10', notes: 'New sorting equipment purchase' },
      { id: 'EXP-1006', category: 'Compliance', amount: 8500, month: 'June', status: 'recorded', date: '2026-06-12', notes: 'Environmental compliance fees' },
      { id: 'EXP-1007', category: 'Admin', amount: 6200, month: 'June', status: 'recorded', date: '2026-06-15', notes: 'Office supplies and admin costs' },
    ];
    ACC.saveExpenses();
  },

  loadRevenue() {
    const stored = localStorage.getItem(ACC.REVENUE_KEY);
    if (stored) { ACC.revenueRecords = JSON.parse(stored); return; }
    ACC.seedRevenue();
  },
  saveRevenue() {
    localStorage.setItem(ACC.REVENUE_KEY, JSON.stringify(ACC.revenueRecords));
  },
  seedRevenue() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    ACC.revenueRecords = months.map((m, i) => ({
      month: m, monthIdx: i + 1,
      contractRevenue: Math.round(150000 + Math.random() * 200000),
      serviceRevenue: Math.round(30000 + Math.random() * 50000),
      scrapRevenue: Math.round(15000 + Math.random() * 30000),
      totalRevenue: 0,
      expenses: Math.round(180000 + Math.random() * 60000),
      profit: 0,
    }));
    ACC.revenueRecords.forEach(r => {
      r.totalRevenue = r.contractRevenue + r.serviceRevenue + r.scrapRevenue;
      r.profit = r.totalRevenue - r.expenses;
    });
    ACC.saveRevenue();
  },

  notifications: [
    { id: 1, type: 'warning', title: 'Pending Approvals', message: '2 payments awaiting Super Admin approval', time: '2 hours ago', read: false },
    { id: 2, type: 'info', title: 'Invoice Due', message: 'Invoice INV-2026-002 ready for generation', time: '1 day ago', read: false },
  ],

  // ================================
  // AUTH
  // ================================
  auth: {
    login(email, password) {
      const user = ACC.accUsers.find(u => u.email === email && u.password === password);
      if (user) {
        sessionStorage.setItem('acc_session', JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role }));
        ACC.currentUser = user;
        return true;
      }
      return false;
    },
    logout() { sessionStorage.removeItem('acc_session'); ACC.currentUser = null; },
    getSession() { const s = sessionStorage.getItem('acc_session'); return s ? JSON.parse(s) : null; },
    isLoggedIn() { return sessionStorage.getItem('acc_session') !== null; },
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
    colors: { green: '#0d7a3e', blue: '#2563eb', yellow: '#f59e0b', red: '#dc2626', purple: '#7c3aed', cyan: '#06b6d4', orange: '#ea580c', gray: '#9ca3af', pink: '#ec4899',
      greenBg: 'rgba(13,122,62,0.1)', blueBg: 'rgba(37,99,235,0.1)', yellowBg: 'rgba(245,158,11,0.1)', redBg: 'rgba(220,38,38,0.1)', purpleBg: 'rgba(124,58,237,0.1)' },
  },

  navigate(page) {
    ACC.currentPage = page;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
    document.querySelectorAll('.page-section').forEach(s => s.style.display = s.id === `page-${page}` ? 'block' : 'none');
    if (page === 'dashboard') ACC.renderDashboard();
    else if (page === 'valuation') ACC.renderValuation();
    else if (page === 'payments') ACC.renderPayments();
    else if (page === 'invoices') ACC.renderInvoices();
    else if (page === 'reports') ACC.renderReports();
    document.getElementById('pageTitle').textContent = document.querySelector(`[data-page="${page}"]`)?.textContent?.trim() || 'Dashboard';
    if (window.innerWidth <= 992) document.getElementById('sidebar')?.classList.remove('open');
  },

  renderCurrentPage() { ACC.navigate(ACC.currentPage); },

  // ================================
  // DASHBOARD
  // ================================
  renderDashboard() {
    const pendingPayments = ACC.payments.filter(p => p.status === 'pending_approval' || p.status === 'pending').length;
    const approvedPayments = ACC.payments.filter(p => p.status === 'approved').length;
    const totalRevenue = ACC.revenueRecords.reduce((s, r) => s + r.totalRevenue, 0);
    const totalExpenses = ACC.revenueRecords.reduce((s, r) => s + r.expenses, 0);
    const totalProfit = ACC.revenueRecords.reduce((s, r) => s + r.profit, 0);
    const pendingAmt = ACC.payments.filter(p => p.status === 'pending_approval' || p.status === 'pending').reduce((s, p) => s + p.amount, 0);

    document.getElementById('accPendingPayments').textContent = pendingPayments;
    document.getElementById('accApprovedPayments').textContent = approvedPayments;
    document.getElementById('accTotalRevenue').textContent = '₹' + (totalRevenue / 100000).toFixed(2) + 'L';
    document.getElementById('accTotalExpenses').textContent = '₹' + (totalExpenses / 100000).toFixed(2) + 'L';
    document.getElementById('accTotalProfit').textContent = '₹' + (totalProfit / 100000).toFixed(2) + 'L';
    document.getElementById('accPendingAmount').textContent = '₹' + pendingAmt.toLocaleString('en-IN');

    // Recent Transactions
    const recent = document.getElementById('accRecentTransactions');
    if (recent) {
      const allTx = [
        ...ACC.payments.filter(p => p.status === 'approved').map(p => ({ id: p.id, desc: p.type + ' Payment - ' + p.contractId || 'Vendor', amount: p.amount, date: p.approvedAt || p.submitted, type: 'payment', status: 'approved' })),
        ...ACC.invoices.filter(i => i.status === 'paid').map(i => ({ id: i.id, desc: 'Invoice ' + i.id + ' - ' + i.customerName, amount: i.amount, date: i.paidAt, type: 'invoice', status: 'paid' })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
      recent.innerHTML = allTx.map(t => `<div class="flex" style="gap:12px;padding:10px 0;border-bottom:1px solid var(--gray-50);align-items:center">
        <div style="width:36px;height:36px;border-radius:10px;background:${t.status === 'approved' || t.status === 'paid' ? '#e8f5ee' : '#fffbeb'};display:flex;align-items:center;justify-content:center;font-size:16px">${t.type === 'payment' ? '💰' : '📄'}</div>
        <div style="flex:1"><strong style="font-size:14px">${t.desc}</strong><br><span style="font-size:12px;color:var(--gray-500)">${t.date}</span></div>
        <div style="text-align:right;font-weight:700;color:var(--success)">₹${t.amount.toLocaleString('en-IN')}</div>
      </div>`).join('') || '<div class="empty-state"><p>No recent transactions</p></div>';
    }

    ACC.initDashboardCharts();
  },

  initDashboardCharts() {
    const cc = ACC.charts.colors;
    const months = ACC.revenueRecords.map(r => r.month);

    // Revenue vs Expenses
    const revCtx = document.getElementById('accRevExpChart');
    if (revCtx) ACC.charts.create(revCtx, {
      type: 'bar', data: {
        labels: months,
        datasets: [
          { label: 'Revenue', data: ACC.revenueRecords.map(r => r.totalRevenue), backgroundColor: cc.greenBg, borderColor: cc.green, borderWidth: 1, borderRadius: 4 },
          { label: 'Expenses', data: ACC.revenueRecords.map(r => r.expenses), backgroundColor: cc.redBg, borderColor: cc.red, borderWidth: 1, borderRadius: 4 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 11 } } } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 100000).toFixed(1) + 'L' } } } }
    });

    // Profit Trend
    const profitCtx = document.getElementById('accProfitChart');
    if (profitCtx) ACC.charts.create(profitCtx, {
      type: 'line', data: {
        labels: months,
        datasets: [{ label: 'Profit', data: ACC.revenueRecords.map(r => r.profit), borderColor: cc.green, backgroundColor: cc.greenBg, fill: true, tension: 0.4, pointRadius: 5 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 100000).toFixed(1) + 'L' } } } }
    });

    // Payment Status Distribution
    const payCtx = document.getElementById('accPaymentStatusChart');
    if (payCtx) {
      const pending = ACC.payments.filter(p => p.status === 'pending' || p.status === 'pending_approval').length;
      const approved = ACC.payments.filter(p => p.status === 'approved').length;
      ACC.charts.create(payCtx, {
        type: 'doughnut', data: {
          labels: ['Approved', 'Pending Approval', 'Pending'],
          datasets: [{ data: [approved, ACC.payments.filter(p => p.status === 'pending_approval').length, pending - ACC.payments.filter(p => p.status === 'pending_approval').length], backgroundColor: [cc.green, cc.yellow, cc.gray], borderWidth: 0 }]
        },
        options: { responsive: true, maintainAspectRatio: false, cutout: '60%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } } }
      });
    }

    // Revenue Breakdown
    const breakdownCtx = document.getElementById('accRevenueBreakdownChart');
    if (breakdownCtx) ACC.charts.create(breakdownCtx, {
      type: 'bar', data: {
        labels: months,
        datasets: [
          { label: 'Contract Revenue', data: ACC.revenueRecords.map(r => r.contractRevenue), backgroundColor: cc.green, borderRadius: 3 },
          { label: 'Service Revenue', data: ACC.revenueRecords.map(r => r.serviceRevenue), backgroundColor: cc.blue, borderRadius: 3 },
          { label: 'Scrap Revenue', data: ACC.revenueRecords.map(r => r.scrapRevenue), backgroundColor: cc.yellow, borderRadius: 3 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 10, font: { size: 11 } } } },
        scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 100000).toFixed(1) + 'L' } } } }
    });
  },

  // ================================
  // MATERIAL VALUATION
  // ================================
  renderValuation() {
    const table = document.getElementById('accValuationTableBody');
    if (!table) return;
    table.innerHTML = ACC.contracts.map(c => {
      const statusClass = c.status === 'valued' ? 'status-approved' : (c.status === 'submitted' ? 'status-pending' : 'status-inactive');
      return `<tr>
        <td><strong>${c.id}</strong></td>
        <td>${c.customerName}</td>
        <td>${c.materialWeight.toLocaleString('en-IN')} kg</td>
        <td>₹${c.materialValue.toLocaleString('en-IN')}</td>
        <td>₹${c.processingCost.toLocaleString('en-IN')}</td>
        <td><strong>₹${c.netValue.toLocaleString('en-IN')}</strong></td>
        <td><span class="status-badge ${statusClass}">${c.status}</span></td>
        <td><div class="action-btns">
          <button class="action-btn view" onclick="ACC.viewContract('${c.id}')" title="View">🔍</button>
          ${c.status === 'pending' || c.status === 'valuation' ? `<button class="action-btn edit" onclick="ACC.openValuation('${c.id}')" title="Value">💰</button>` : ''}
          ${c.status === 'valued' ? `<button class="action-btn view" onclick="ACC.submitForApproval('${c.id}')" title="Submit to Super Admin">→</button>` : ''}
        </div></td>
      </tr>`;
    }).join('');
  },

  viewContract(id) {
    const c = ACC.contracts.find(con => con.id === id);
    if (!c) return;
    const modal = document.getElementById('contractModal');
    if (!modal) return;
    document.getElementById('contractModalTitle').textContent = `Contract: ${c.id}`;
    document.getElementById('contractModalBody').innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📄 Contract Details</h4>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Customer:</span><strong>${c.customerName}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Contact:</span><strong>${c.contactPerson}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Date:</span><strong>${c.date}</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Signed:</span><strong>${c.signedDate || 'Not yet'}</strong></div>
        </div>
        <div class="info-card" style="padding:16px">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">💰 Financial Breakdown</h4>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Material Weight:</span><strong>${c.materialWeight.toLocaleString('en-IN')} kg</strong></div>
          <div class="flex-between" style="padding:4px 0"><span style="color:var(--gray-500)">Material Value:</span><strong>₹${c.materialValue.toLocaleString('en-IN')}</strong></div>
          <div class="flex-between" style="padding:4px 0;border-bottom:1px solid var(--gray-100);padding-bottom:8px"><span style="color:var(--gray-500)">Processing Cost:</span><strong style="color:var(--danger)">-₹${c.processingCost.toLocaleString('en-IN')}</strong></div>
          <div class="flex-between" style="padding-top:8px;font-size:16px"><span style="font-weight:600">Net Value:</span><strong style="color:var(--success)">₹${c.netValue.toLocaleString('en-IN')}</strong></div>
        </div>
      </div>
      <div class="info-card" style="padding:16px;margin-top:16px">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📊 Status Overview</h4>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center">
          <div style="padding:12px;background:var(--gray-50);border-radius:8px"><div style="font-size:13px;color:var(--gray-500)">Valuation</div><span class="status-badge ${c.status === 'valued' ? 'status-approved' : 'status-pending'}">${c.status}</span></div>
          <div style="padding:12px;background:var(--gray-50);border-radius:8px"><div style="font-size:13px;color:var(--gray-500)">Payment</div><span class="status-badge ${c.paymentStatus === 'paid' ? 'status-approved' : 'status-pending'}">${c.paymentStatus}</span></div>
          <div style="padding:12px;background:var(--gray-50);border-radius:8px"><div style="font-size:13px;color:var(--gray-500)">Invoice</div><span class="status-badge ${c.invoiceStatus === 'generated' ? 'status-approved' : 'status-pending'}">${c.invoiceStatus}</span></div>
        </div>
      </div>
    `;
    modal.classList.add('open');
  },

  closeContractModal() { document.getElementById('contractModal')?.classList.remove('open'); },

  openValuation(contractId) {
    const c = ACC.contracts.find(con => con.id === contractId);
    if (!c) return;
    const modal = document.getElementById('valuationModal');
    if (!modal) return;
    document.getElementById('valContractId').value = contractId;
    document.getElementById('valModalTitle').textContent = `Material Valuation - ${contractId}`;
    document.getElementById('valMaterialWeight').value = c.materialWeight;
    document.getElementById('valMaterialValue').value = c.materialValue;
    document.getElementById('valProcessingCost').value = c.processingCost;
    modal.classList.add('open');
  },

  closeValuationModal() { document.getElementById('valuationModal')?.classList.remove('open'); },

  saveValuation() {
    const contractId = document.getElementById('valContractId').value;
    const c = ACC.contracts.find(con => con.id === contractId);
    if (!c) return;
    const materialWeight = parseFloat(document.getElementById('valMaterialWeight').value) || 0;
    const materialValue = parseFloat(document.getElementById('valMaterialValue').value) || 0;
    const processingCost = parseFloat(document.getElementById('valProcessingCost').value) || 0;
    if (materialWeight === 0 || materialValue === 0) { ACC.notify.error('Material Weight and Value are required'); return; }
    Object.assign(c, { materialWeight, materialValue, processingCost, netValue: materialValue - processingCost, status: 'valued' });
    ACC.saveContracts();
    ACC.closeValuationModal();
    ACC.notify.success(`Contract ${contractId} valued at ₹${(materialValue - processingCost).toLocaleString('en-IN')}`);
    ACC.renderCurrentPage();
  },

  submitForApproval(contractId) {
    const c = ACC.contracts.find(con => con.id === contractId);
    if (!c) return;
    c.status = 'submitted';
    // Create a payment record for approval
    const paymentExists = ACC.payments.find(p => p.contractId === contractId);
    if (!paymentExists) {
      ACC.payments.push({
        id: 'PAY-' + (1000 + ACC.payments.length + 1),
        contractId, type: 'Customer', amount: c.netValue,
        status: 'pending_approval', submitted: new Date().toISOString().split('T')[0],
        approvedBy: null, approvedAt: null, notes: 'Awaiting Super Admin approval',
      });
      ACC.savePayments();
    }
    ACC.saveContracts();
    ACC.notify.success(`Contract ${contractId} submitted to Super Admin for approval`);
    ACC.renderCurrentPage();
  },

  // ================================
  // PAYMENTS
  // ================================
  renderPayments() {
    const table = document.getElementById('accPaymentsTableBody');
    if (!table) return;
    table.innerHTML = ACC.payments.map(p => {
      const statusClass = p.status === 'approved' ? 'status-approved' : (p.status === 'pending_approval' ? 'status-pending' : 'status-inactive');
      return `<tr>
        <td><strong>${p.id}</strong></td>
        <td>${p.contractId || 'Vendor Payment'}</td>
        <td><span class="status-badge ${p.type === 'Customer' ? 'status-active' : 'status-pending'}">${p.type}</span></td>
        <td><strong>₹${p.amount.toLocaleString('en-IN')}</strong></td>
        <td>${p.submitted || '-'}</td>
        <td><span class="status-badge ${statusClass}">${p.status === 'pending_approval' ? 'Pending Approval' : p.status}</span></td>
        <td>${p.approvedBy || '-'}</td>
        <td><button class="action-btn view" onclick="ACC.viewPayment('${p.id}')" title="View">🔍</button></td>
      </tr>`;
    }).join('');
    ACC.updateBadges();
  },

  viewPayment(id) {
    const p = ACC.payments.find(pay => pay.id === id);
    if (!p) return;
    ACC.notify.info(`${p.id}: ${p.type} payment of ₹${p.amount.toLocaleString('en-IN')} - ${p.status}${p.approvedBy ? ' (Approved by: ' + p.approvedBy + ')' : ''}`);
  },

  // ================================
  // INVOICES
  // ================================
  renderInvoices() {
    const table = document.getElementById('accInvoicesTableBody');
    if (!table) return;
    table.innerHTML = ACC.invoices.map(i => {
      const statusClass = i.status === 'paid' ? 'status-approved' : (i.status === 'generated' ? 'status-pending' : 'status-inactive');
      return `<tr>
        <td><strong>${i.id}</strong></td>
        <td>${i.customerName}</td>
        <td><strong>₹${i.amount.toLocaleString('en-IN')}</strong></td>
        <td>${i.issued || '-'}</td>
        <td>${i.due || '-'}</td>
        <td><span class="status-badge ${statusClass}">${i.status}</span></td>
        <td>${i.paidAt || '-'}</td>
        <td><div class="action-btns">
          ${i.status === 'pending' || i.status === 'draft' ? `<button class="action-btn edit" onclick="ACC.generateInvoice('${i.id}')" title="Generate">📄</button>` : ''}
          <button class="action-btn view" onclick="ACC.notify.info('Invoice ${i.id}: ₹${i.amount.toLocaleString('en-IN')} - ${i.status}')" title="View">🔍</button>
        </div></td>
      </tr>`;
    }).join('');
  },

  generateInvoice(id) {
    const i = ACC.invoices.find(inv => inv.id === id);
    if (!i) return;
    i.status = 'generated';
    i.issued = new Date().toISOString().split('T')[0];
    i.due = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];
    ACC.saveInvoices();
    ACC.notify.success(`Invoice ${id} generated and ready to send`);
    ACC.renderCurrentPage();
  },

  // ================================
  // REPORTS (Revenue & Expenses)
  // ================================
  renderReports() {
    // Revenue Report table
    const revTable = document.getElementById('accRevenueTableBody');
    if (revTable) {
      revTable.innerHTML = ACC.revenueRecords.map(r => `<tr>
        <td><strong>${r.month}</strong></td>
        <td>₹${r.contractRevenue.toLocaleString('en-IN')}</td>
        <td>₹${r.serviceRevenue.toLocaleString('en-IN')}</td>
        <td>₹${r.scrapRevenue.toLocaleString('en-IN')}</td>
        <td><strong>₹${r.totalRevenue.toLocaleString('en-IN')}</strong></td>
        <td>₹${r.expenses.toLocaleString('en-IN')}</td>
        <td><strong style="color:${r.profit >= 0 ? 'var(--success)' : 'var(--danger)'}">₹${r.profit.toLocaleString('en-IN')}</strong></td>
      </tr>`).join('');
      const totalRow = ACC.revenueRecords.reduce((s, r) => ({
        contractRevenue: s.contractRevenue + r.contractRevenue,
        serviceRevenue: s.serviceRevenue + r.serviceRevenue,
        scrapRevenue: s.scrapRevenue + r.scrapRevenue,
        totalRevenue: s.totalRevenue + r.totalRevenue,
        expenses: s.expenses + r.expenses,
        profit: s.profit + r.profit,
      }), { contractRevenue: 0, serviceRevenue: 0, scrapRevenue: 0, totalRevenue: 0, expenses: 0, profit: 0 });
      revTable.innerHTML += `<tr style="background:var(--gray-50);font-weight:700"><td>TOTAL</td>
        <td>₹${totalRow.contractRevenue.toLocaleString('en-IN')}</td><td>₹${totalRow.serviceRevenue.toLocaleString('en-IN')}</td>
        <td>₹${totalRow.scrapRevenue.toLocaleString('en-IN')}</td><td>₹${totalRow.totalRevenue.toLocaleString('en-IN')}</td>
        <td>₹${totalRow.expenses.toLocaleString('en-IN')}</td><td style="color:${totalRow.profit >= 0 ? 'var(--success)' : 'var(--danger)'}">₹${totalRow.profit.toLocaleString('en-IN')}</td></tr>`;
    }

    // Expense Report table
    const expTable = document.getElementById('accExpenseTableBody');
    if (expTable) {
      const totalExp = ACC.expenses.reduce((s, e) => s + e.amount, 0);
      expTable.innerHTML = ACC.expenses.map(e => `<tr>
        <td><strong>${e.id}</strong></td>
        <td>${e.category}</td>
        <td><strong>₹${e.amount.toLocaleString('en-IN')}</strong></td>
        <td>${e.month} ${e.date ? '· ' + e.date : ''}</td>
        <td><span class="status-badge status-active">${e.status}</span></td>
        <td>${e.notes}</td>
      </tr>`).join('');
      expTable.innerHTML += `<tr style="background:var(--gray-50);font-weight:700"><td colspan="6" style="text-align:right">Total Expenses: <strong style="font-size:16px;color:var(--danger)">₹${totalExp.toLocaleString('en-IN')}</strong></td></tr>`;
    }

    // Profit Summary
    const profitEl = document.getElementById('accProfitSummary');
    if (profitEl) {
      const totalRev = ACC.revenueRecords.reduce((s, r) => s + r.totalRevenue, 0);
      const totalExp = ACC.revenueRecords.reduce((s, r) => s + r.expenses, 0);
      const totalProfit = totalRev - totalExp;
      const margin = totalRev > 0 ? Math.round((totalProfit / totalRev) * 100) : 0;
      profitEl.innerHTML = `
        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);gap:12px">
          <div style="background:var(--gray-50);padding:16px;border-radius:8px;text-align:center">
            <div style="font-size:13px;color:var(--gray-500)">Total Revenue</div>
            <div style="font-size:24px;font-weight:800;color:var(--success)">₹${(totalRev / 100000).toFixed(2)}L</div>
          </div>
          <div style="background:var(--gray-50);padding:16px;border-radius:8px;text-align:center">
            <div style="font-size:13px;color:var(--gray-500)">Total Expenses</div>
            <div style="font-size:24px;font-weight:800;color:var(--danger)">₹${(totalExp / 100000).toFixed(2)}L</div>
          </div>
          <div style="background:var(--gray-50);padding:16px;border-radius:8px;text-align:center">
            <div style="font-size:13px;color:var(--gray-500)">Net Profit</div>
            <div style="font-size:24px;font-weight:800;color:${totalProfit >= 0 ? 'var(--success)' : 'var(--danger)'}">₹${(totalProfit / 100000).toFixed(2)}L</div>
          </div>
          <div style="background:var(--gray-50);padding:16px;border-radius:8px;text-align:center">
            <div style="font-size:13px;color:var(--gray-500)">Profit Margin</div>
            <div style="font-size:24px;font-weight:800;color:${margin >= 20 ? 'var(--success)' : 'var(--accent)'}">${margin}%</div>
          </div>
        </div>`;
    }
  },

  // ================================
  // INIT
  // ================================
  init() {
    const session = ACC.auth.getSession();
    if (session) {
      ACC.currentUser = ACC.accUsers.find(u => u.id === session.id);
    } else {
      const path = window.location.pathname;
      if (!path.includes('login.html')) { window.location.href = '../login.html'; return; }
    }

    if (ACC.currentUser) {
      document.querySelectorAll('.admin-name').forEach(el => el.textContent = ACC.currentUser.name);
      document.querySelectorAll('.admin-role').forEach(el => el.textContent = ACC.currentUser.role);
      document.querySelectorAll('.admin-avatar-initials').forEach(el => {
        el.textContent = ACC.currentUser.name.split(' ').map(w => w[0]).join('');
      });
      ACC.loadContracts();
      ACC.loadPayments();
      ACC.loadInvoices();
      ACC.loadExpenses();
      ACC.loadRevenue();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => { if (item.dataset.page) ACC.navigate(item.dataset.page); });
    });
    document.querySelectorAll('.menu-toggle').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));
    });
    document.querySelectorAll('.admin-logout').forEach(btn => {
      btn.addEventListener('click', () => { ACC.auth.logout(); window.location.href = '../index.html'; });
    });
    document.querySelectorAll('.acc-logout').forEach(btn => {
      btn.addEventListener('click', () => { ACC.auth.logout(); window.location.href = '../index.html'; });
    });

    const params = new URLSearchParams(window.location.search);
    ACC.navigate(params.get('page') || 'dashboard');
    ACC.updateBadges();

    const notifCount = ACC.notifications.filter(n => !n.read).length;
    document.querySelectorAll('.notif-count').forEach(el => { el.textContent = notifCount; });
  },

  updateBadges() {
    const el = id => document.getElementById(id);
    const p = el('payBadge'); if (p) p.textContent = ACC.payments.filter(pp => pp.status === 'pending_approval').length;
  }
};

document.addEventListener('DOMContentLoaded', () => ACC.init());
