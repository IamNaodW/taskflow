import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 md:h-[calc(100vh-64px)] md:bg-white md:border-r md:border-gray-200 md:shadow-md md:fixed md:top-16">
      <nav className="flex flex-col flex-1 px-4 py-6 space-y-2 overflow-y-auto">

        {/* Dashboard */}
        <Link
          to="/"
          className={`block px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
            isActive('/') || isActive('/dashboard')
              ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600'
              : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
          }`}
        >
          Dashboard
        </Link>

        {/* My Tasks */}
        <Link
          to="/tasks"
          className={`block px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
            isActive('/tasks')
              ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600'
              : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
          }`}
        >
          My Tasks
        </Link>

        {/* Projects */}
        <Link
          to="/projects"
          className={`block px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
            isActive('/projects')
              ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600'
              : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
          }`}
        >
          Projects
        </Link>

        {/* Calendar */}
        <Link
          to="/calendar"
          className={`block px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
            isActive('/calendar')
              ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600'
              : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
          }`}
        >
          Calendar
        </Link>

      </nav>
    </aside>
  );
}