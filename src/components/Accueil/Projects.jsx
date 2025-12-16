import React from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'MedAssist - Application Mobile',
      description: 'Application Flutter pour la gestion des médicaments et rendez-vous médicaux avec interface intuitive et base de données cloud.',
      image: '/api/placeholder/400/250',
      technologies: ['Flutter', 'Dart', 'GetX', 'Supabase'],
      github: '#',
      demo: '#',
      category: 'Mobile'
    },
    {
      title: 'Gestion Restaurant - Backend',
      description: 'Système backend complet pour la gestion des commandes, menus et réservations avec API REST sécurisée.',
      image: '/api/placeholder/400/250',
      technologies: ['Spring Boot', 'Java', 'MySQL', 'REST API'],
      github: '#',
      demo: '#',
      category: 'Backend'
    },
    {
      title: 'Site E-commerce Techelite',
      description: 'Plateforme e-commerce moderne avec gestion de panier dynamique et interface responsive.',
      image: '/api/placeholder/400/250',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'DOM'],
      github: '#',
      demo: '#',
      category: 'Frontend'
    },
    {
      title: 'Gestion Produits Cosmétiques',
      description: 'Application web ASP.NET avec système d\'authentification et gestion complète des produits.',
      image: '/api/placeholder/400/250',
      technologies: ['ASP.NET', 'C#', 'SQL Server', 'Entity Framework'],
      github: '#',
      demo: '#',
      category: 'Full Stack'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mes <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projets</span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Découvrez mes réalisations académiques et personnelles
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/40 text-6xl font-bold">
                    {project.category.charAt(0)}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-white/60 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-white/10 text-white/80 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a 
                    href={project.github}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <FaGithub />
                    Code
                  </a>
                  <a 
                    href={project.demo}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition"
                  >
                    <FaExternalLinkAlt />
                    Démo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;