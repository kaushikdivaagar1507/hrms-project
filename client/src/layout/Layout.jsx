// src/layout/Layout.jsx
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { getUser } from "../utils/auth";

const Layout = () => {
  const navigate = useNavigate();
  const user = getUser(); // 🔥 get role

  const link = "block px-4 py-2 rounded-md text-sm";
  const active = "bg-indigo-100 text-indigo-700";
  const normal = "text-slate-600 hover:bg-slate-100";

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-white border-r flex flex-col">
        
        {/* Top */}
        <div className="p-4 space-y-2">
          <h1 className="text-xl font-bold mb-4">HRMS</h1>

          <NavLink to="/dashboard" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
            Dashboard
          </NavLink>

          {/* 👇 ADMIN ONLY */}
          {user?.role === "admin" && (
            <>
              <NavLink to="/employees" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
                Employees
              </NavLink>

              <NavLink to="/payslips" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
                Payslips
              </NavLink>

              <NavLink to="/settings" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
                Settings
              </NavLink>
            </>
          )}

          {/* 👇 USER ONLY */}
          {user?.role === "user" && (
            <>
              <NavLink to="/attendance" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
                Attendance
              </NavLink>

              <NavLink to="/leave" className={({ isActive }) => `${link} ${isActive ? active : normal}`}>
                Leave
              </NavLink>
            </>
          )}
        </div>

        {/* Bottom */}
        <div className="mt-auto p-4 border-t">
          <p className="text-xs text-gray-400 mb-2">
            Role: {user?.role}
          </p>

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;