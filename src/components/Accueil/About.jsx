import React from 'react';

const About = () => {
  const stats = [
    { number: '10+', label: 'Projets Réalisés' },
    { number: '15', label: 'Technologies' },
    { number: '2+', label: 'Ans d\'Études' },
    { number: '95%', label: 'Satisfaction' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            À <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Propos</span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Découvrez mon parcours et ma passion pour le développement
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">Mon Histoire</h3>
              <p className="text-white/70 leading-relaxed mb-4">
                Actuellement étudiante en Génie Logiciel et Systèmes d'Information, 
                je me spécialise dans le développement web et mobile. Mon parcours 
                académique m'a permis d'acquérir des compétences solides en 
                programmation et en conception de solutions digitales.
              </p>
              <p className="text-white/70 leading-relaxed">
                Passionnée par l'innovation technologique, je cherche constamment 
                à me perfectionner et à relever de nouveaux défis dans le domaine 
                du développement logiciel.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-md rounded-xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="text-2xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Preview */}
          <div className="space-y-4">
            {[
              { name: 'Développement Frontend', level: 90 },
              { name: 'Développement Backend', level: 85 },
              { name: 'Mobile Development', level: 80 },
              { name: 'Base de Données', level: 85 },
            ].map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-white">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;