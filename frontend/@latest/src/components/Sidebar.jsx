import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-screen w-60 border-r border-gray-300 bg-white fixed left-0 top-0 flex flex-col">
      <div className="text-2xl font-bold text-blue-600 p-4 border-b border-gray-200">
        MyApp
      </div>

      <nav className="flex flex-col mt-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `px-4 py-2 text-gray-700 hover:bg-blue-100 ${
              isActive ? "bg-blue-200 font-semibold" : ""
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/student"
          className={({ isActive }) =>
            `px-4 py-2 text-gray-700 hover:bg-blue-100 ${
              isActive ? "bg-blue-200 font-semibold" : ""
            }`
          }
        >
          Student
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `px-4 py-2 text-gray-700 hover:bg-blue-100 ${
              isActive ? "bg-blue-200 font-semibold" : ""
            }`
          }
        >
          Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
