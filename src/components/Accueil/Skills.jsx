import React from 'react';
import { FaReact, FaNodeJs, FaDatabase, FaMobile } from 'react-icons/fa';
import { SiFlutter, SiSpringboot, SiDotnet, SiMysql } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <FaReact className="text-3xl text-cyan-400" />,
      skills: ['React', 'JavaScript', 'HTML/CSS', 'Flutter', 'Tailwind CSS'],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'Backend',
      icon: <FaNodeJs className="text-3xl text-green-500" />,
      skills: ['Node.js', 'Spring Boot', 'ASP.NET', 'PHP', 'REST APIs'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Mobile',
      icon: <FaMobile className="text-3xl text-purple-500" />,
      skills: ['Flutter', 'Dart', 'React Native', 'GetX', 'Supabase'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Base de Données',
      icon: <FaDatabase className="text-3xl text-orange-500" />,
      skills: ['MySQL', 'SQL Server', 'MongoDB', 'Supabase', 'Entity Framework'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Mes <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Compétences</span>
          </h2>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            Technologies et outils que j'utilise pour créer des solutions digitales
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                {category.icon}
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-center gap-2 text-white/70">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;