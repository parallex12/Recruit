import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center py-4 px-6 border-b border-gray-200">
      <div className="text-lg font-semibold">Recruiting</div>
      <div className="space-x-6 text-sm">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#" className="hover:text-blue-600">About</a>
        <a href="#" className="hover:text-blue-600">Community</a>
        <a href="#" className="hover:text-blue-600">AI</a>
      </div>
    </nav>
  );
};

export default Navbar;
