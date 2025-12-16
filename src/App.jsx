// App.jsx
import './App.css';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Layouts
import Layout from './Pages/Layout';
import AdminLayout from './components/Admin/AdminLayout.jsx';

// Composants
import Hero from './components/Accueil/Hero';
import About from './components/Accueil/About';
import Skills from './components/Accueil/Skills';
import Projects from './components/Accueil/Projects';
import Experience from './components/Accueil/Experience';
import ContactForm from './components/Formulaire/FormulaireG6';
import ProjectsManager from './Pages/ProjectsManager';


// Composants Auth
import Login from './Pages/Login';
import Logout from './components/Admin/Logout';

// Composants Admin
import AdminDashboard from './components/Admin/Dashboard';
import AdminUsers from './components/Admin/Users';
import AdminAnalytics from './components/Admin/Statistics';
import AdminSettings from './components/Admin/Settings';
import AdminFormSubmissions from "./components/Admin/AdminFormSubmissions";
// Protection
import ProtectedRoute from './components/Admin/ProtectedRoute';

// PAGE PRINCIPALE UNIQUE - TOUT sur une page
const HomePage = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <ContactForm />
    </>
  );
};

// 404
const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page non trouvée</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
};

function App() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Vérifier l'authentification au chargement et quand l'URL change
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(Boolean(token));
  }, [location.pathname]);

  // Empêcher le scroll sur la page admin
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [location.pathname]);

  // Récupérer la page d'origine pour la redirection après login
  const from = location.state?.from?.pathname || '/admin';

  return (
    <Routes>
      {/* Routes Publiques - Site Portfolio */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="contact-page" element={<ContactForm />} />
        <Route path="about-page" element={<About />} />
        <Route path="experience-page" element={<Experience />} />
        <Route path="/projects" element={<ProjectsManager />} />
        {/* Nouvelle route pour la gestion des projets */}
        
      </Route>

      {/* Route Login - Redirige si déjà connecté */}
      <Route 
        path="/login" 
        element={
          isAuthenticated ? (
            <Navigate to={from} replace />
          ) : (
            <Login />
          )
        } 
      />

      {/* Route Logout */}
      <Route path="/logout" element={<Logout />} />

      {/* Routes Admin - Protégées */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute 
            isAllowed={isAuthenticated} 
            redirectPath="/login"
          >
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="forms" element={<AdminFormSubmissions />} /> {/* Route des soumissions de formulaires */}
      </Route>

      {/* 404 - Doit être en dernier */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;