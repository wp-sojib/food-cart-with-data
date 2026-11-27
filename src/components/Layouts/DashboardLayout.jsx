import React from "react";
import { Outlet, NavLink } from "react-router";
import { IslamiBank } from "../../Context/BankBallance";

const DashboardLayout = () => {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "🏠" },
    { name: "Profile", path: "/dashboard/profile", icon: "👤" },
    { name: "Users", path: "/dashboard/users", icon: "👥" },
    { name: "Products", path: "/dashboard/products", icon: "📦" },
    { name: "Orders", path: "/dashboard/orders", icon: "🛒" },
    { name: "Settings", path: "/dashboard/settings", icon: "⚙️" },
  ];

  return (
    <IslamiBank.Provider
      value={{
        ballance: 5488545,
        DefaultAdminPassword: 888555,
      }}
    >
      <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-gray-900 text-white md:min-h-screen p-5">
          <h2 className="text-2xl font-bold mb-8">My Dashboard</h2>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800"
                  }`
                }
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main Section */}
        <div className="flex-1 min-w-0">
          {/* Navbar */}
          <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Admin Panel</h2>

            <div className="flex items-center gap-3">
              <span className="text-gray-600">Admin</span>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </IslamiBank.Provider>
  );
};

export default DashboardLayout;
