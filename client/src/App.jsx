import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payslips from "./pages/Payslips";
import PrintPayslip from "./pages/PrintPayslip";
import Settings from "./pages/Settings";
import LoginLanding from "./pages/LoginLanding";
import ProtectedRoute from "./components/ProtectedRoute";
const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginLanding />} />

      <Route path="/" element={<Layout />}>
  <Route
    path="dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
  path="employees"
  element={
    <ProtectedRoute role="admin">
      <Employees />
    </ProtectedRoute>
  }
/>

<Route
  path="attendance"
  element={
    <ProtectedRoute role="user">
      <Attendance />
    </ProtectedRoute>
  }
/>

  <Route
    path="leave"
    element={
      <ProtectedRoute>
        <Leave />
      </ProtectedRoute>
    }
  />

  <Route
    path="payslips"
    element={
      <ProtectedRoute>
        <Payslips />
      </ProtectedRoute>
    }
  />

  <Route
    path="settings"
    element={
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    }
  />
</Route>

      <Route path="/print/payslips/:id" element={<PrintPayslip />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default App;