// Pages/AdminLayout.jsx
import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { 
  FaHome, 
  FaUsers, 
  FaCog, 
  FaChartBar, 
  FaSignOutAlt, 
  FaFileAlt,
  FaClipboardList 
} from 'react-icons/fa';

const AdminLayout = () => {
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    window.location.href = '/';
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-black text-white shadow-xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Admin Panel
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Espace d'administration
          </p>
        </div>
        
        <nav className="mt-6 px-2">
          <Link
            to="/admin"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mb-2"
          >
            <FaHome className="text-purple-400" />
            Dashboard
          </Link>
          <Link
            to="/admin/users"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mb-2"
          >
            <FaUsers className="text-blue-400" />
            Utilisateurs
          </Link>
          <Link
            to="/admin/analytics"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mb-2"
          >
            <FaChartBar className="text-green-400" />
            Statistiques
          </Link>
          <Link
            to="/admin/forms"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mb-2"
          >
            <FaClipboardList className="text-orange-400" />
            Formulaires
          </Link>
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mb-2"
          >
            <FaCog className="text-yellow-400" />
            Paramètres
          </Link>
          
          <div className="mt-12 pt-6 border-t border-gray-800">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 hover:bg-red-900/30 rounded-lg transition w-full text-left text-red-300 hover:text-red-200"
            >
              <FaSignOutAlt />
              Se déconnecter
            </button>
            
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-lg transition mt-2 text-gray-400 hover:text-white"
            >
              ← Retour au site
            </Link>
          </div>
        </nav>
      </aside>
      
      {/* Contenu Admin */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;