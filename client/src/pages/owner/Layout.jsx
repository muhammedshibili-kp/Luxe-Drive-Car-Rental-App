import React, { useEffect, useState } from "react";
import Sidebar from "../../components/ownerComponents/Sidebar";
import { Outlet } from "react-router-dom";
import OwnerNavbar from "../../components/ownerComponents/OwnerNavbar";
import { UseAppContext } from "../../context/AppContext";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isOwner, navigate } = UseAppContext();

  useEffect(() => {
    if (!isOwner) {
      navigate("/");
    }
  }, [isOwner]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <OwnerNavbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      </header>

      {/* Main Body */}
      
      <div className="flex flex-1 pt-[64px]">
        {/* Sidebar */}
        <aside
          className={`fixed top-[64px] left-0 bottom-0 bg-white border-r border-gray-200 shadow-md overflow-y-auto z-40 w-64 transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0`}
        >
          <Sidebar />
        </aside>

        {/* Overlay for mobile and tablet */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
        
        <main className="flex-1 lg:ml-64 p-6 overflow-visible relative z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
