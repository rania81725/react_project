import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaDownload, FaPaperclip } from 'react-icons/fa';

const Experience = () => {
  const user = {
    name: "Rania Ben Ahmed",
    title: "Étudiante en Génie Logiciel",
    email: "benahmedrania81@gmail.com",
    phone: "+216 93 332 464",
    location: "Sfax, Tunisie",
    experience: "2+ ans",
    availability: "Disponible pour stage",
    bio: "Étudiante passionnée par le développement web et mobile. Je cherche à acquérir de l'expérience professionnelle et à contribuer à des projets innovants.",
    
    experiences: [
      {
        id: 1,
        period: "Juil 2025 – Sept 2025",
        role: "Stagiaire en Développement",
        company: "Steros – Sfax",
        location: "Sfax, Tunisie",
        type: "Stage obligatoire",
        description: "Stage en développement d'applications mobile et web avec ASP.NET et Flutter.",
        achievements: [
          "Développement d'une application mobile de consultation d'analyses médicales",
          "Création d'APIs REST avec ASP.NET (C#)",
          "Gestion de base de données MySQL",
          "Collaboration avec une équipe de développement"
        ],
        technologies: ["ASP.NET", "C#", "Flutter", "Dart", "MySQL", "API REST"]
      },
      {
        id: 2,
        period: "Juin 2024 – Juil 2024",
        role: "Stagiaire en Développement Web",
        company: "Groupe Chimique Tunisien (GCT)",
        location: "Tunisie",
        type: "Stage non obligatoire",
        description: "Stage en développement web avec focus sur la conception d'interfaces et bases de données.",
        achievements: [
          "Développement d'une application web interne",
          "Conception de base de données",
          "Création d'interfaces utilisateur responsive",
          "Maintenance et évolution d'applications existantes"
        ],
        technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
      }
    ],

    academicProjects: [
      {
        id: 1,
        period: "Année universitaire 2025",
        name: "MedAssist - Application Mobile",
        description: "Conception et développement d'une application Flutter complète pour la gestion des médicaments et des rendez-vous médicaux.",
        technologies: ["Flutter", "Dart", "GetX", "Supabase"],
        achievements: [
          "Interface utilisateur intuitive et responsive",
          "Gestion des stocks de médicaments",
          "Système de rendez-vous intégré",
          "Base de données cloud avec Supabase"
        ]
      },
      {
        id: 2,
        period: "Année universitaire 2024–2025",
        name: "Gestion Restaurant - Backend",
        description: "Développement du backend pour la gestion des commandes, du menu et des réservations d'un restaurant.",
        technologies: ["Spring Boot", "Java", "MySQL", "REST API"],
        achievements: [
          "API REST complète pour la gestion du restaurant",
          "Système d'authentification sécurisé",
          "Gestion des commandes en temps réel",
          "Documentation API avec Swagger"
        ]
      },
      {
        id: 3,
        period: "Année universitaire 2024–2025",
        name: "Gestion Produits Cosmétiques - ASP.NET",
        description: "Application web avec authentification et gestion complète des produits cosmétiques.",
        technologies: ["ASP.NET MVC/Core", "Entity Framework", "SQL Server", "Razor Pages"],
        achievements: [
          "Système d'authentification et d'autorisation",
          "CRUD complet pour les produits",
          "Interface d'administration",
          "Gestion des catégories et stocks"
        ]
      },
      {
        id: 4,
        period: "Année universitaire 2023–2024",
        name: "Site E-commerce Techelite",
        description: "Conception d'un site dynamique avec gestion du panier en ligne pour la vente de vêtements femmes.",
        technologies: ["JavaScript", "HTML5", "CSS3", "DOM"],
        achievements: [
          "Interface e-commerce responsive",
          "Gestion dynamique du panier",
          "Système de filtrage des produits",
          "Design moderne et attractif"
        ]
      }
    ],

    certifications: [
     
      
    ]
  };

  return (
    <section className="min-h-screen bg-gray-50 py-16" id="experience">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Mon Parcours</h2>
          <p className="text-xl text-gray-600 max-w-3xl">
            {user.experience} d'expérience académique et stages en développement web et mobile.
          </p>
        </div>

        {/* User Info Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{user.name}</h3>
              <p className="text-lg text-purple-600 font-semibold mb-4">{user.title}</p>
              <p className="text-gray-600 leading-relaxed">{user.bio}</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <FaMapMarkerAlt className="text-purple-600" />
                <span>{user.location}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-purple-600">📧</span>
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <span className="text-purple-600">📱</span>
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaBriefcase className="text-purple-600" />
                <span className="font-semibold text-green-600">{user.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stages Professionnels */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Stages Professionnels</h3>
          
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-600 to-pink-600"></div>

            <div className="space-y-12">
              {user.experiences.map((exp, index) => (
                <div 
                  key={exp.id}
                  className={`relative grid md:grid-cols-2 gap-8 items-start ${
                    index % 2 === 0 ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`${index % 2 === 0 ? 'md:text-right' : 'md:col-start-2'}`}>
                    {index % 2 === 0 && (
                      <div className="hidden md:block">
                        <div className="inline-block bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                          <div className="flex items-center gap-2 text-purple-600 font-semibold mb-2 justify-end">
                            <FaCalendar />
                            <span>{exp.period}</span>
                          </div>
                          <p className="text-sm text-gray-500">{exp.type}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  </div>

                  <div className={`${index % 2 === 0 ? 'md:col-start-2' : ''}`}>
                    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                      
                      <div className="md:hidden flex items-center gap-2 text-purple-600 font-semibold mb-4">
                        <FaCalendar />
                        <span>{exp.period}</span>
                        <span className="ml-auto text-sm bg-purple-100 px-3 py-1 rounded-full">{exp.type}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.role}</h3>
                      
                      <div className="flex items-center gap-2 text-gray-600 mb-4">
                        <FaBriefcase className="text-purple-600" />
                        <span className="font-semibold">{exp.company}</span>
                        <span className="text-gray-400">•</span>
                        <FaMapMarkerAlt className="text-gray-400" />
                        <span>{exp.location}</span>
                      </div>

                      <p className="text-gray-600 mb-6 leading-relaxed">{exp.description}</p>

                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Réalisations</h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700">
                              <span className="text-green-500 mt-1">✓</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 transition"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  {index % 2 !== 0 && (
                    <div className="hidden md:block">
                      <div className="inline-block bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                        <div className="flex items-center gap-2 text-purple-600 font-semibold mb-2">
                          <FaCalendar />
                          <span>{exp.period}</span>
                        </div>
                        <p className="text-sm text-gray-500">{exp.type}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projets Académiques */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Projets Académiques</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {user.academicProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-2 text-purple-600 font-semibold mb-4">
                  <FaCalendar />
                  <span>{project.period}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.name}</h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Fonctionnalités</h4>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium hover:bg-purple-100 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Experience;