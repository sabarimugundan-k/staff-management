import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeModeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';

const LoginPage = lazy(() => import('./pages/Login/LoginPage'));
const AdminLoginPage = lazy(() => import('./pages/Login/AdminLoginPage'));
const UnauthorizedPage = lazy(() => import('./pages/Login/UnauthorizedPage'));

const SuperAdminDashboard = lazy(() => import('./pages/SuperAdmin/Dashboard'));
const SuperAdminUsers = lazy(() => import('./pages/SuperAdmin/Users'));
const SuperAdminKpis = lazy(() => import('./pages/SuperAdmin/Kpis'));
const SuperAdminLeads = lazy(() => import('./pages/SuperAdmin/Leads'));
const SuperAdminCompliance = lazy(() => import('./pages/SuperAdmin/Compliance'));
const SuperAdminAccounts = lazy(() => import('./pages/SuperAdmin/Accounts'));
const SuperAdminOscm = lazy(() => import('./pages/SuperAdmin/Oscm'));
const SuperAdminRefurb = lazy(() => import('./pages/SuperAdmin/Refurb'));
const SuperAdminApprovals = lazy(() => import('./pages/SuperAdmin/ApprovalCenter'));
const SuperAdminAnalytics = lazy(() => import('./pages/SuperAdmin/CompanyAnalytics'));

const HrDashboard = lazy(() => import('./pages/HR/Dashboard'));
const HrEmployees = lazy(() => import('./pages/HR/Employees'));
const HrKpis = lazy(() => import('./pages/HR/Kpis'));
const HrTraining = lazy(() => import('./pages/HR/Training'));

const BdDashboard = lazy(() => import('./pages/BD/Dashboard'));
const BdLeads = lazy(() => import('./pages/BD/Leads'));
const BdProposals = lazy(() => import('./pages/BD/Proposals'));
const BdContracts = lazy(() => import('./pages/BD/Contracts'));
const BdPipeline = lazy(() => import('./pages/BD/Pipeline'));

const ComplianceDashboard = lazy(() => import('./pages/Compliance/Dashboard'));
const ComplianceTasks = lazy(() => import('./pages/Compliance/Tasks'));
const ComplianceWasteIntake = lazy(() => import('./pages/Compliance/WasteIntake'));
const ComplianceKpis = lazy(() => import('./pages/Compliance/Kpis'));

const AccountsDashboard = lazy(() => import('./pages/Accounts/Dashboard'));
const AccountsPayments = lazy(() => import('./pages/Accounts/Payments'));
const AccountsInvoices = lazy(() => import('./pages/Accounts/Invoices'));
const AccountsReports = lazy(() => import('./pages/Accounts/Reports'));

const OscmDashboard = lazy(() => import('./pages/OSCM/Dashboard'));
const OscmCollection = lazy(() => import('./pages/OSCM/Collection'));
const OscmReceiving = lazy(() => import('./pages/OSCM/Receiving'));
const OscmInspection = lazy(() => import('./pages/OSCM/Inspection'));
const OscmInventory = lazy(() => import('./pages/OSCM/Inventory'));
const OscmWarehouse = lazy(() => import('./pages/OSCM/Warehouse'));
const OscmProduction = lazy(() => import('./pages/OSCM/Production'));

const RefurbDashboard = lazy(() => import('./pages/Refurb/Dashboard'));
const RefurbDevices = lazy(() => import('./pages/Refurb/Devices'));
const RefurbTesting = lazy(() => import('./pages/Refurb/Testing'));
const RefurbRepairs = lazy(() => import('./pages/Refurb/Repairs'));
const RefurbQuality = lazy(() => import('./pages/Refurb/Quality'));
const RefurbInventory = lazy(() => import('./pages/Refurb/Inventory'));
const RefurbResale = lazy(() => import('./pages/Refurb/Resale'));

const Reports = lazy(() => import('./pages/Reports/Reports'));
const NotFoundPage = lazy(() => import('./pages/NotFound'));

const LoadingFallback = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
    <CircularProgress />
  </Box>
);

const RoleRedirect = () => {
  const { user } = useAuth();
  const roleRoutes = {
    SUPER_ADMIN: '/admin/dashboard',
    HR: '/hr/dashboard',
    BD: '/bd/dashboard',
    COMPLIANCE: '/compliance/dashboard',
    ACCOUNTS: '/accounts/dashboard',
    OSCM: '/oscm/dashboard',
    REFURB: '/refurb/dashboard',
  };
  const target = roleRoutes[user?.role] || '/login';
  return <Navigate to={target} replace />;
};

const AppContent = () => (
  <Suspense fallback={<LoadingFallback />}>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<RoleRedirect />} />

          <Route element={<ProtectedRoute roles="SUPER_ADMIN" />}>
            <Route path="/admin/dashboard" element={<SuperAdminDashboard />} />
            <Route path="/admin/users" element={<SuperAdminUsers />} />
            <Route path="/admin/kpis" element={<SuperAdminKpis />} />
            <Route path="/admin/leads" element={<SuperAdminLeads />} />
            <Route path="/admin/compliance" element={<SuperAdminCompliance />} />
            <Route path="/admin/accounts" element={<SuperAdminAccounts />} />
            <Route path="/admin/oscm" element={<SuperAdminOscm />} />
            <Route path="/admin/refurb" element={<SuperAdminRefurb />} />
            <Route path="/admin/approvals" element={<SuperAdminApprovals />} />
            <Route path="/admin/analytics" element={<SuperAdminAnalytics />} />
          </Route>

          <Route element={<ProtectedRoute roles="HR" />}>
            <Route path="/hr/dashboard" element={<HrDashboard />} />
            <Route path="/hr/employees" element={<HrEmployees />} />
            <Route path="/hr/kpis" element={<HrKpis />} />
            <Route path="/hr/training" element={<HrTraining />} />
          </Route>

          <Route element={<ProtectedRoute roles="BD" />}>
            <Route path="/bd/dashboard" element={<BdDashboard />} />
            <Route path="/bd/leads" element={<BdLeads />} />
            <Route path="/bd/proposals" element={<BdProposals />} />
            <Route path="/bd/contracts" element={<BdContracts />} />
            <Route path="/bd/pipeline" element={<BdPipeline />} />
          </Route>

          <Route element={<ProtectedRoute roles="COMPLIANCE" />}>
            <Route path="/compliance/dashboard" element={<ComplianceDashboard />} />
            <Route path="/compliance/tasks" element={<ComplianceTasks />} />
            <Route path="/compliance/waste-intake" element={<ComplianceWasteIntake />} />
            <Route path="/compliance/kpis" element={<ComplianceKpis />} />
          </Route>

          <Route element={<ProtectedRoute roles="ACCOUNTS" />}>
            <Route path="/accounts/dashboard" element={<AccountsDashboard />} />
            <Route path="/accounts/payments" element={<AccountsPayments />} />
            <Route path="/accounts/invoices" element={<AccountsInvoices />} />
            <Route path="/accounts/reports" element={<AccountsReports />} />
          </Route>

          <Route element={<ProtectedRoute roles="OSCM" />}>
            <Route path="/oscm/dashboard" element={<OscmDashboard />} />
            <Route path="/oscm/collection" element={<OscmCollection />} />
            <Route path="/oscm/receiving" element={<OscmReceiving />} />
            <Route path="/oscm/inspection" element={<OscmInspection />} />
            <Route path="/oscm/inventory" element={<OscmInventory />} />
            <Route path="/oscm/warehouse" element={<OscmWarehouse />} />
            <Route path="/oscm/production" element={<OscmProduction />} />
          </Route>

          <Route element={<ProtectedRoute roles="REFURB" />}>
            <Route path="/refurb/dashboard" element={<RefurbDashboard />} />
            <Route path="/refurb/devices" element={<RefurbDevices />} />
            <Route path="/refurb/testing" element={<RefurbTesting />} />
            <Route path="/refurb/repairs" element={<RefurbRepairs />} />
            <Route path="/refurb/quality" element={<RefurbQuality />} />
            <Route path="/refurb/inventory" element={<RefurbInventory />} />
            <Route path="/refurb/resale" element={<RefurbResale />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);

const App = () => (
  <ThemeModeProvider>
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  </ThemeModeProvider>
);

export default App;
