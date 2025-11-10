import React from "react";
import { assets } from "../../assets/asset";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react"; // hamburger icon
import { UseAppContext } from "../../context/AppContext";

const OwnerNavbar = ({ onToggleSidebar }) => {
  const {user} = UseAppContext() 

  return (
    <div className="flex items-center justify-between bg-white shadow-sm px-6 py-3 border-b border-gray-200">
      <div className="flex items-center gap-3">
        {/* Toggle button for mobile and tablet */}
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={assets.logo}
            alt="Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Welcome Text */}
      <p className="text-gray-700 font-medium tracking-wide text-sm md:text-base">
        Welcome,{" "}
        <span className="text-primary font-semibold">
          {user?.name || "Owner"}
        </span>
      </p>
    </div>
  );
};

export default OwnerNavbar;
