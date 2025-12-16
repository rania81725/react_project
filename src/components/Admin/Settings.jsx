// Pages/Admin/Settings.jsx
import React, { useState } from 'react';
import { FaSave, FaBell, FaShieldAlt, FaPalette } from 'react-icons/fa';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailAlerts: true,
    darkMode: false,
    language: 'fr',
    autoSave: true
  });

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres du Système</h1>
        <p className="text-gray-600">Configurez les préférences de votre administration</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Onglets */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'general', label: 'Général', icon: <FaPalette /> },
              { id: 'notifications', label: 'Notifications', icon: <FaBell /> },
              { id: 'security', label: 'Sécurité', icon: <FaShieldAlt /> }
            ].map(tab => (
              <button
                key={tab.id}
                className="py-4 px-2 border-b-2 border-transparent hover:text-blue-600 hover:border-blue-600 transition"
              >
                <span className="flex items-center gap-2">
                  {tab.icon}
                  {tab.label}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Contenu des paramètres */}
        <div className="p-8 space-y-8">
          {/* Section Général */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Préférences Générales</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Mode Sombre</p>
                  <p className="text-sm text-gray-600">Activez le thème sombre</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.darkMode}
                    onChange={(e) => handleChange('darkMode', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Langue</p>
                  <p className="text-sm text-gray-600">Sélectionnez la langue de l'interface</p>
                </div>
                <select
                  value={settings.language}
                  onChange={(e) => handleChange('language', e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section Notifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
            <div className="space-y-4">
              {[
                { key: 'notifications', label: 'Notifications Push', description: 'Recevoir des notifications en temps réel' },
                { key: 'emailAlerts', label: 'Alertes Email', description: 'Recevoir des résumés par email' },
                { key: 'autoSave', label: 'Sauvegarde Auto', description: 'Sauvegarder automatiquement les modifications' }
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{item.label}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[item.key]}
                      onChange={(e) => handleChange(item.key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bouton de sauvegarde */}
        <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium">
            <FaSave />
            Sauvegarder les modifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;