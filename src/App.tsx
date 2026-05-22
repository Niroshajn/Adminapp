import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Organization";
import Tenents from "./pages/Tenant";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import DeviceData from "./pages/DeviceData";

import OrganizationRegister from "./pages/OrganizationRegister";

import Login from "./pages/Adminpage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ProtectedRoute from "../src/pages/components/ProtectedRoute";
import DashboardLayout from "../src/layout/DashboardLayout";
import Plans from "./pages/Planspage";
import CreateUser from "./pages/Createuser";
import TenantDetails from "./pages/TenantDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* AUTH */}
        <Route
          path="/create-user"
          element={<CreateUser />}
        />

        <Route
          path="/admin"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<OrganizationRegister />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        {/* PLANS PAGE */}
        <Route
          path="/planspage"
          element={<Plans />}
        />

        {/* DASHBOARD */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/tenants/:id"
            element={<TenantDetails />}
          />

          <Route
            path="/dashboard/plans"
            element={<Plans />}
          />

          <Route
            path="/tenants"
            element={<Tenents />}
          />

          <Route
            path="/users"
            element={<Users />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/device-data"
            element={<DeviceData />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}