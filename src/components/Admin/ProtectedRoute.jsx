// components/Admin/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

function ProtectedRoute({ children, redirectPath = '/login' }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(Boolean(token));
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white">Vérification de l'authentification...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Sauvegarder l'URL d'origine pour redirection après login
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;