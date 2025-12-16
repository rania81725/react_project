// Pages/Admin/Dashboard.jsx
import React from 'react';
import { FaUsers, FaProjectDiagram, FaEnvelope, FaChartLine } from 'react-icons/fa';

const AdminDashboard = () => {
  const stats = [
    { 
      title: 'Total Utilisateurs', 
      value: '1,234', 
      icon: <FaUsers className="text-2xl" />,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
      trend: 'up'
    },
    { 
      title: 'Projets Actifs', 
      value: '24', 
      icon: <FaProjectDiagram className="text-2xl" />,
      color: 'from-green-500 to-green-600',
      change: '+5%',
      trend: 'up'
    },
    { 
      title: 'Messages', 
      value: '89', 
      icon: <FaEnvelope className="text-2xl" />,
      color: 'from-purple-500 to-purple-600',
      change: '+23%',
      trend: 'up'
    },
    { 
      title: 'Visites', 
      value: '3,456', 
      icon: <FaChartLine className="text-2xl" />,
      color: 'from-orange-500 to-orange-600',
      change: '-3%',
      trend: 'down'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord</h1>
        <p className="text-gray-600">Bienvenue dans votre espace d'administration</p>
      </div>
      
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} text-white`}>
                {stat.icon}
              </div>
              <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Graphiques et activité récente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Graphique */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Activité du site</h2>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
            <p className="text-gray-400">Graphique à intégrer ici</p>
          </div>
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Activité Récente</h2>
          <div className="space-y-4">
            {[
              { user: 'Jean Dupont', action: 'a créé un nouveau projet', time: 'Il y a 2 min' },
              { user: 'Marie Martin', action: 'a modifié son profil', time: 'Il y a 15 min' },
              { user: 'Paul Bernard', action: 'a téléchargé un document', time: 'Il y a 1 heure' },
              { user: 'Sophie Dubois', action: 's\'est inscrite', time: 'Il y a 2 heures' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;