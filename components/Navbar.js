import React from "react";

const Navbar = () => {
  return (
    <div className="bg-gray-900 h-16 px-8 flex items-center justify-between shadow-md">
      <h1 className="text-2xl font-semibold text-green-400 flex items-center gap-2">
        <span role="img" aria-label="doc">📑</span> Employee Data
      </h1>
      <div className="flex gap-6 text-white font-medium">
        <a href="/" className="hover:text-green-400 transition">Home</a>
        <a href="/" className="hover:text-green-400 transition">Profile</a>
        <a href="/" className="hover:text-red-400 transition">Logout</a>
      </div>
    </div>
  );
};

export default Navbar; // ✅ THIS LINE FIXES THE ERROR
