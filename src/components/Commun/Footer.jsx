import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gray-800 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                RB
              </div>
              <span className="text-xl font-bold text-white">Rania Ben Ahmed</span>
            </div>
            <p className="text-white/60">
              Étudiante en Génie Logiciel & Systèmes d'Information passionnée par le développement web et mobile.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://github.com/rania-benahmed" 
                className="text-white/60 hover:text-white transition transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="text-2xl" />
              </a>
              <a 
                href="https://www.linkedin.com/in/rania-ben-ahmed" 
                className="text-white/60 hover:text-white transition transform hover:scale-110"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60 hover:text-white transition">
                <FaEnvelope />
                <a href="mailto:benahmedrania81@gmail.com">benahmedrania81@gmail.com</a>
              </div>
              <div className="flex items-center gap-3 text-white/60 hover:text-white transition">
                <FaPhone />
                <a href="tel:+21693332464">+216 93 332 464</a>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <FaMapMarkerAlt />
                <span>Sfax, Tunisie</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              <a href="#home" className="text-white/60 hover:text-white transition">Accueil</a>
              <a href="#about" className="text-white/60 hover:text-white transition">À propos</a>
              <a href="#skills" className="text-white/60 hover:text-white transition">Compétences</a>
              <a href="#projects" className="text-white/60 hover:text-white transition">Projets</a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/60">
            © {currentYear} Rania Ben Ahmed. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;