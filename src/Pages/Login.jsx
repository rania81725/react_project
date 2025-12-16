// pages/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

// URL de votre API locale
const API_URL = 'http://localhost:4000';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  // Fonction d'authentification avec JSON Server
  async function loginWithJson(email, password) {
    try {
      // Récupérer tous les utilisateurs
      const response = await axios.get(`${API_URL}/users`);
      const users = response.data;
      
      // Trouver l'utilisateur correspondant
      const user = users.find(u => 
        u.email === email && u.password === password
      );
      
      if (!user) {
        throw new Error('Email ou mot de passe incorrect');
      }
      
      // Créer un token (simulé)
      const token = btoa(JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        timestamp: Date.now()
      }));
      
      // Retourner les infos utilisateur (sans le mot de passe)
      const { password: _, ...userWithoutPassword } = user;
      
      return {
        token,
        user: userWithoutPassword
      };
      
    } catch (error) {
      if (error.response) {
        throw new Error('Erreur de connexion à la base de données');
      }
      throw error;
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Authentification avec JSON Server
      const { token, user } = await loginWithJson(email, password);
      
      // Sauvegarder dans localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // Rediriger vers la page demandée
      navigate(from, { replace: true });
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4">
      <div className="w-full max-w-md bg-gray-800/40 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 px-8 py-8">
        <h1 className="text-2xl font-semibold text-white text-center">
          Connexion Admin
        </h1>
        <p className="mt-2 text-sm text-gray-400 text-center">
          Connectez-vous pour accéder à l'espace administration
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Adresse e-mail
            </label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/60 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              placeholder="vous@example.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/60 border border-white/15 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 text-sm font-medium text-white shadow-lg hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
          
          <div className="mt-6 pt-4 border-t border-white/10">
            <p className="text-center text-xs text-gray-400">
              <span className="font-medium text-white/80">Identifiants de test :</span><br />
              Email: admin@example.com<br />
              Mot de passe: admin123
            </p>
          </div>
        </form>
        
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-gray-400 hover:text-white text-sm transition"
          >
            ← Retour au portfolio
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;