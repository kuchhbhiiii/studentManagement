import React from "react";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-60 right-0 bg-white border-b border-gray-300 h-16 flex items-center justify-between px-4 shadow-sm">
      <span className="font-semibold text-gray-800">Dashboard</span>

      <div className="flex items-center space-x-4">
        <span className="text-gray-700">Hello, Shubham</span>
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold">
          S
        </div>
      </div>
    </div>
  );
};

export default Navbar;
