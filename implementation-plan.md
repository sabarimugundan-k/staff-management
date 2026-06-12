# Implementation Plan — Green Era CRM & Management Command Center

---

## 1. Project Overview

| Item | Description |
|------|-------------|
| **Project** | Green Era CRM & Management Command Center |
| **Type** | CRM + KPI Management + Operations Management Platform |
| **Organization** | Green Era Recyclers (E-Waste Recycling) |
| **Status** | Planning Complete → Implementation Start |

The platform provides centralized visibility, accountability, communication, performance monitoring, business development tracking, compliance management, and operational monitoring. It answers: *Who is responsible? What are they working on? What is the current status? How well are they performing?*

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React + TypeScript, Tailwind CSS, ShadCN UI |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL |
| **Authentication** | JWT, Role-Based Access Control (RBAC) |
| **Storage** | Local file storage (future: Cloudinary) |
| **Reports** | PDF export, Excel export, CSV |

---

## 3. Database Schema (Core Tables)

All modules share these core tables defined first:

| Table | Purpose |
|-------|---------|
| `users` | All system users |
| `departments` | Department master (HR, BD, Compliance, Accounts, OSCM, Refurbishment, Projects) |
| `roles` | SA, Admin, Department User |
| `permissions` | Granular action-level permissions |
| `audit_logs` | Every critical action |
| `notifications` | System-wide notifications |
| `attachments` | Common file management |
| `activity_logs` | General activity tracking |

---

## 4. Implementation Phases

### PHASE 1 — Core Foundation

**Goal:** Scaffold the project, auth, RBAC, user/task/KPI CRUD.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 1.1 | Initialize React + TypeScript project with Tailwind + ShadCN UI | §29 | None |
| 1.2 | Initialize Node.js + Express backend with folder structure | §29 | None |
| 1.3 | Create MySQL database and core tables (users, departments, roles, permissions) | §26 | 1.2 |
| 1.4 | Implement JWT authentication (login, logout, token refresh) | §29, §41 | 1.3 |
| 1.5 | Implement RBAC middleware — SA / Admin / Department User | §9, §29 | 1.4 |
| 1.6 | Build User Management CRUD (SA only: create, edit, delete, activate/deactivate) | §11 | 1.5 |
| 1.7 | Build Task Management (SA creates, assigns, reassigns, extends deadline, closes) | §11, §35 | 1.5 |
| 1.8 | Implement Task Status Flow: Created → Assigned → In Progress → Submitted → Verified → Completed → Closed | §11 | 1.7 |
| 1.9 | Build KPI Management (SA creates targets, system calculates score) | §10, §11 | 1.5 |
| 1.10 | Implement KPI Score formula: `(Achievement ÷ Target) × 100` | §10 | 1.9 |
| 1.11 | Build navigation shell / layout with sidebar and main content area | §24 | 1.1 |
| 1.12 | Implement Super Admin Dashboard overview cards (Total Users, Active Users, Open Tasks, Completed Tasks, Overdue Tasks, Active Departments, Org Health Score) | §11 | 1.6, 1.7, 1.9 |

**Deliverable:** Working app with login, user management, task management, KPI management, and SA dashboard.

---

### PHASE 2 — HR & Business Development Modules

**Goal:** Build the HR performance tracking module and the full BD CRM pipeline.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 2.1 | Create HR database tables: `user_profiles`, `skills`, `certifications` | §26 | 1.3 |
| 2.2 | Build HR User Profile Management (basic info, employment, skills, certifications) | §12 | 2.1 |
| 2.3 | Build HR Performance Monitoring (view all user/department KPI scores, trends) | §12 | 1.9 |
| 2.4 | Implement HR Dashboard (overview cards, department comparison, performance categories) | §12 | 2.3 |
| 2.5 | Build HR reports (top/low performers, department ranking, KPI trends) | §12, §23 | 2.3 |
| 2.6 | Create BD CRM database tables: `leads`, `site_visits`, `material_qualifications`, `proposals`, `deals`, `transport_requests` | §26 | 1.3 |
| 2.7 | Build Stage 1 — Source Lead (CRUD, lead sources, priority, status) | §13 | 2.6 |
| 2.8 | Build Stage 2 — Site Visit (visit info, outcome, dashboard metrics) | §13 | 2.7 |
| 2.9 | Build Stage 3 — Material Qualification (categories, assessment, result) | §13 | 2.8 |
| 2.10 | Build Stage 4 — Proposal of Value (valuation, status, dashboard) | §13 | 2.9 |
| 2.11 | Build Stage 5 — Deal Closure (agreement, final value, status) | §13 | 2.10 |
| 2.12 | Build Stage 6 — Money Transfer Request (workflow: BD → Accounts → SA → Payment) | §13 | 2.11 |
| 2.13 | Build Stage 7 — Transport of Materials (pickup, vehicle, driver, status) | §13 | 2.12 |
| 2.14 | Build BD Dashboard (overview cards, analytics, lead conversion funnel, source analysis, revenue dashboard, material acquisition) | §13 | 2.7–2.13 |
| 2.15 | Implement BD KPI targets and achievements (lead gen, site visits, proposals, deals, revenue) | §13 | 1.9, 2.7–2.13 |
| 2.16 | Build BD reports (lead, site visit, proposal, deal, revenue, collection, user performance) | §13, §23 | 2.7–2.13 |

**Deliverable:** HR can review performance. BD can manage the full lead-to-transport pipeline.

---

### PHASE 3 — Compliance & Accounts Modules

**Goal:** Regulatory compliance tracking and financial control.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 3.1 | Create Compliance database tables: `compliance_tasks`, `epr_records`, `agreements`, `forms`, `ir_records`, `cod_records` | §26 | 1.3 |
| 3.2 | Build EHS section — Machine Health (inspection, status, next date) | §14 | 3.1 |
| 3.3 | Build EPR section — Producer info, documentation, quantity tracking | §14 | 3.1 |
| 3.4 | Build Client Documentation — Forms, IR, COD, Agreements (CRUD, status) | §14 | 3.1 |
| 3.5 | Implement Agreement Status: Draft → Active → Expired → Renewal Due | §14 | 3.4 |
| 3.6 | Implement COD Status: Active → Expired → Renewal Due | §14 | 3.4 |
| 3.7 | Build Compliance Dashboard (overview cards, analytics, document expiry tracker, agreement dashboard, EPR dashboard) | §15 | 3.2–3.6 |
| 3.8 | Implement Compliance KPIs (documentation, agreement renewals, EPR completion, compliance tasks) | §15 | 1.9, 3.2–3.6 |
| 3.9 | Build Compliance reports | §15, §23 | 3.2–3.6 |
| 3.10 | Create Accounts database tables: `payment_requests`, `transactions`, `payments`, `payment_approvals` | §26 | 1.3 |
| 3.11 | Build Payment Request Management (BD initiates, Accounts verifies, SA approves) | §17 | 3.10 |
| 3.12 | Build Transaction Register (all financial transactions, CRUD, search) | §17 | 3.10 |
| 3.13 | Build Accounts Dashboard (overview cards, analytics — payment status, trends, outstanding) | §17 | 3.11, 3.12 |
| 3.14 | Implement Accounts KPIs (payment processing, turnaround time, transaction accuracy) | §17 | 1.9, 3.11 |
| 3.15 | Build Accounts reports (payment, transaction, outstanding, department financial) | §17, §23 | 3.11, 3.12 |

**Deliverable:** Full compliance tracking. Financial verification workflow with BD → Accounts → SA pipeline.

---

### PHASE 4 — OSCM & Inventory System

**Goal:** Operations backbone — loads, segregation, extraction, stock ledger, storage.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 4.1 | Create OSCM database tables: `loads`, `load_materials`, `stock_materials`, `stock_transactions`, `stock_summary`, `storage_locations` | §26 | 1.3 |
| 4.2 | Build Incoming Load Management (load number, source, weight, status) | §16 | 4.1 |
| 4.3 | Build Material Segregation (load → categories, weight tracking) | §16 | 4.2 |
| 4.4 | Build Production/Extraction tracking (batch number, input → output, recovery %) | §16 | 4.3 |
| 4.5 | Build Storage Management (location, material, quantity, utilization) | §16 | 4.1 |
| 4.6 | Build Stock Ledger (every movement recorded: inward/outward with types) | §16 | 4.1 |
| 4.7 | Implement automatic `Closing Stock = Opening Stock + Inward − Outward` | §16 | 4.6 |
| 4.8 | Create Material Master table (material code, name, category, unit) | §38 | 1.3 |
| 4.9 | Build OSCM Dashboard (overview cards, analytics — incoming vs output, recovery, stock trends, storage utilization) | §16 | 4.2–4.7 |
| 4.10 | Implement OSCM KPIs (load processing, material extraction, stock accuracy, daily reporting) | §16 | 1.9, 4.2–4.7 |
| 4.11 | Build SA Stock Visibility views (current stock, daily movement, load-based tracking, material recovery analysis, storage utilization) | §16 | 4.2–4.7 |
| 4.12 | Build OSCM reports | §16, §23 | 4.2–4.7 |

**Deliverable:** Complete inventory management with traceable stock movements and SA visibility.

---

### PHASE 5 — Refurbishment & Projects Modules

**Goal:** Device recovery/resale tracking and project management.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 5.1 | Create Refurbishment database tables: `devices`, `repairs`, `testing_records`, `sales` | §26 | 1.3 |
| 5.2 | Build Device Lifecycle (received → inspection → repair → testing → QC → ready for sale → sold) | §18 | 5.1 |
| 5.3 | Build Repair Information tracking (issue, parts replaced, cost, notes) | §18 | 5.2 |
| 5.4 | Build Testing & QC (testing result, QC status, approved by) | §18 | 5.2 |
| 5.5 | Build Refurbishment Dashboard (overview cards, device type/brand/status filters) | §18 | 5.2–5.4 |
| 5.6 | Implement Refurbishment KPIs (repair completion, sales conversion, revenue) | §18 | 1.9, 5.2–5.4 |
| 5.7 | Build Refurbishment reports | §18, §23 | 5.2–5.4 |
| 5.8 | Create Projects database tables: `projects`, `project_members`, `project_tasks`, `project_milestones` | §26 | 1.3 |
| 5.9 | Build Project Management (project info, workflow: Created → Assigned → In Progress → Review → Completed → Closed) | §19 | 5.8 |
| 5.10 | Build Project Tasks, Milestones, Deliverables (CRUD, deadlines, attachments) | §19 | 5.9 |
| 5.11 | Build Project Dashboard (overview cards, filters, budget utilization, completion %) | §19 | 5.9, 5.10 |
| 5.12 | Implement Projects KPIs (project completion, timeline adherence, budget utilization) | §19 | 1.9, 5.9 |
| 5.13 | Build Project reports | §19, §23 | 5.9, 5.10 |

**Deliverable:** Device recovery pipeline and project tracking with milestones.

---

### PHASE 6 — System-wide Features

**Goal:** Cross-cutting concerns — notifications, audit, reports, attachments, SLA, approvals.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 6.1 | Build Notification System (all categories: task, KPI, compliance, accounts, OSCM, project, system) | §21 | 1.7, 1.9, 3.2–3.6, 3.11, 4.2–4.7, 5.2–5.4, 5.9 |
| 6.2 | Build Audit Log System (timestamp, user, dept, module, action, description, IP, reference ID) | §22 | 1.5 |
| 6.3 | Build Audit Dashboard (recent activities, user/dept analysis, critical actions, export) | §22 | 6.2 |
| 6.4 | Build Reports Engine (PDF/Excel/CSV export, print format) | §23, §40 | All report data sources |
| 6.5 | Build Attachment Management System (file upload, type validation, module reference) | §36 | 1.2 |
| 6.6 | Implement SLA Tracking (task, payment, compliance, project) | §39 | 1.7, 3.11, 3.2–3.6, 5.9 |
| 6.7 | Build Approval Engine (common flow: Draft → Submitted → Under Review → Approved/Rejected/Returned) | §34 | 1.5 |
| 6.8 | Integrate Approval Engine across Tasks, Payments, Projects, Compliance, KPIs, Stock Adjustments | §34 | 6.7 |

**Deliverable:** Cross-cutting infrastructure complete — all modules get notifications, audit, reports, attachments, SLA, and approvals.

---

### PHASE 7 — Dashboards & Widgets

**Goal:** Standardized dashboards with reusable widgets and the SA Command Center.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 7.1 | Build reusable dashboard widget library (KPI cards, summary cards, bar/line/pie/area charts, leaderboard, activity feed, alerts panel, task funnel, department ranking, stock overview, financial overview) | §37 | Chart library (recharts or similar) |
| 7.2 | Implement standardized dashboard structure across all modules: Overview Cards → Filters → Analytics & Charts → Data Tables → Recent Activities → Reports → KPI Section | §25 | 7.1 |
| 7.3 | Build Organization Health Score calculation (KPI performance + task completion + department performance + critical alerts) | §11 | 1.12 |
| 7.4 | Build Department Performance Dashboard (KPI score, completion rate, open tasks, ranking) | §11 | 7.2, 7.3 |
| 7.5 | Build User Performance Dashboard (top/low performers, KPI ranking, task completion ranking) | §11 | 7.2 |
| 7.6 | Build Task Funnel Dashboard (Created → Assigned → In Progress → Submitted → Verified → Completed) | §11 | 1.7 |
| 7.7 | Build Workload Distribution view (user name, assigned/completed/pending tasks) | §11 | 1.7 |
| 7.8 | Build Critical Alert Center (overdue tasks, KPI misses, expiring agreements, compliance risks, payment delays, stock issues) | §11 | 6.1, 6.6 |
| 7.9 | Build AI Insights Panel (automated observations: performance trends, stock changes, pending approvals) | §11 | 7.3, 7.4, 7.5 |
| 7.10 | Implement dashboard filters (department, user, role, day/week/month/quarter/year/custom date range) | §11 | 7.2 |

**Deliverable:** SA Command Center with full visibility. All department dashboards standardized.

---

### PHASE 8 — Admin Module

**Goal:** Operational management layer between SA and department users.

| # | Task | Plan.md Ref | Dependencies |
|---|------|-------------|--------------|
| 8.1 | Implement Admin role permissions (view all modules/users/reports, create/assign/update tasks, monitor KPIs, generate reports) | §31 | 1.5 |
| 8.2 | Build Admin Dashboard (department monitoring, task oversight, KPI progress review) | §31 | 8.1 |
| 8.3 | Enforce Admin restrictions (cannot create/delete users, delete tasks, delete KPI targets, modify system settings, create other admins) | §31 | 8.1 |

**Deliverable:** Admin role functional with appropriate restrictions.

---

## 5. KPI Framework Implementation Details

### Weighted Score Model (plan.md §10)

```
Task Completion       = 40% weight
Target Achievement    = 30% weight
Timeliness            = 20% weight
Initiative            = 10% weight

Overall Score = Σ(KPI Score × Weightage)
```

### KPI Lifecycle

```
SA Creates KPI Target → Dept User Submits Achievement → System Calculates Score → HR Reviews Performance
```

### KPI Status Values

| Status | Description |
|--------|-------------|
| Assigned | Target set by SA |
| In Progress | User working on it |
| Submitted | Achievement submitted |
| Under Review | HR/Dept reviewing |
| Approved | Verified and accepted |
| Rejected | Returned for correction |
| Closed | Finalized |

### Performance Categories

| Category | Range |
|----------|-------|
| Excellent | ≥ 90% |
| Good | 75% – 89% |
| Average | 60% – 74% |
| Needs Attention | < 60% |

---

## 6. Master Status Library (plan.md §35)

All modules use consistent status values:

| Domain | Statuses |
|--------|----------|
| **General** | Active, Inactive, Archived |
| **Workflow** | Draft, Submitted, Under Review, Approved, Rejected, Returned, Closed |
| **Task** | Created, Assigned, In Progress, Submitted, Verified, Completed, Closed |
| **Priority** | Low, Medium, High, Critical |
| **SLA** | Within SLA, At Risk, Breached |

---

## 7. Inter-Department Workflows (plan.md §20)

### Primary Business Workflow

```
Lead Gen (BD) → Site Visit (BD) → Material Qual (BD) → Proposal (BD) → Deal Closure (BD)
→ Money Transfer Request (BD) → Accounts Verification → SA Approval → Transport Request
→ OSCM Pickup → Material Processing → Stock Entry → Compliance Documentation → Complete
```

### Task Workflow

```
SA Creates Task → Dept User → Progress Updates → Submission → Verification → Completion
```

### KPI Workflow

```
SA Creates KPI → Dept User → Achievement Submission → System Calculation → HR Review
```

---

## 8. Attachment Management (plan.md §36)

| Field | Type |
|-------|------|
| File Name | String |
| File Type | PDF, DOCX, XLSX, CSV, JPG, PNG, ZIP |
| File Size | Number (bytes) |
| Module | Reference to source module |
| Reference ID | FK to source record |
| Description | Text |
| Uploaded By | FK to users |
| Uploaded Date | Timestamp |

---

## 9. Development Roadmap Summary

| Phase | Modules | Est. Effort |
|-------|---------|-------------|
| **Phase 1** | Core: Auth, RBAC, Users, Tasks, KPIs | High |
| **Phase 2** | HR, BD/CRM | High |
| **Phase 3** | Compliance, Accounts | High |
| **Phase 4** | OSCM, Inventory | High |
| **Phase 5** | Refurbishment, Projects | Medium |
| **Phase 6** | Notifications, Audit, Reports, Attachments, SLA, Approvals | Medium |
| **Phase 7** | Dashboards, Widgets, AI Insights | Medium |
| **Phase 8** | Admin Module | Low |

---

## 10. Security & Compliance (plan.md §41)

- JWT authentication with token expiry
- Password policy: min 8 chars, uppercase, lowercase, number, special character
- Session management: automatic timeout, concurrent session tracking, logout from all devices
- Security logging: login history, failed attempts, password changes, role/permission changes
- Every critical action logged in audit trail

---

## 11. Project Success Criteria (plan.md §30)

- [ ] 100% Department Visibility
- [ ] KPI-Based Performance Tracking
- [ ] Centralized Task Management
- [ ] Lead-to-Recycling Workflow Tracking
- [ ] Real-Time Stock Visibility
- [ ] Compliance Monitoring
- [ ] Financial Accountability
- [ ] Inter-Department Coordination
- [ ] Management-Level Reporting
- [ ] Audit Readiness
- [ ] Scalable System Architecture

---

## 12. Next Technical Documents to Create

Per plan.md §42, the following detailed documents should follow:

| Document | Purpose |
|----------|---------|
| `DATABASE.md` | Full schema with table definitions, relationships, indexes |
| `API.md` | Complete API endpoint documentation |
| `UI_UX.md` | Page layouts, component tree, routing, states |
| `PERMISSIONS.md` | Granular permission matrix |
| `WORKFLOWS.md` | State machines for all workflows |
| `KPI_LIBRARY.md` | All KPI definitions with formulas |
