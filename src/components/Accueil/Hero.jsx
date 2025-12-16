import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown, FaCode, FaLaptopCode } from 'react-icons/fa';
import { RiReactjsFill, RiFlutterFill } from 'react-icons/ri';

// CHEMIN CORRIGÉ - Sans "public/"
const profilePhoto = "/images/rania.jpeg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Animated Tech Icons */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-white/10 text-4xl animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${10 + Math.random() * 20}s`
            }}
          >
            {i % 3 === 0 ? <RiReactjsFill /> : i % 3 === 1 ? <RiFlutterFill /> : <FaLaptopCode />}
          </div>
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Column - Photo & Info */}
          <div className="lg:w-2/5 text-center lg:text-left">
            {/* Photo Container avec effet de halo */}
            <div className="relative mb-8 mx-auto lg:mx-0 w-64 h-64">
              {/* Halo effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
              
              {/* Photo Frame */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                {/* Votre photo */}
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <img 
                    src={profilePhoto}
                    alt="Rania Ben Ahmed"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center text-white">
                          <div class="text-center">
                            <div class="text-6xl font-bold mb-2">RB</div>
                            <div class="text-sm">Rania Ben Ahmed</div>
                          </div>
                        </div>
                      `;
                    }}
                  />
                </div>
                
                {/* Badge Online */}
                <div className="absolute bottom-4 right-4 w-6 h-6 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              
              {/* Tech Badges supprimés ici */}
            </div>

            {/* Quick Info */}
            <div className="space-y-4">
              {/* Espace vide ou vous pouvez ajouter d'autres informations si besoin */}
            </div>
          </div>

          {/* Right Column - Text & CTA */}
          <div className="lg:w-3/5 text-center lg:text-left">
            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-purple-500/30">
              <span className="text-purple-300">👋</span>
              <span className="text-white/80 text-sm">Bienvenue sur mon portfolio</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="block text-white">Rania</span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                Ben Ahmed
              </span>
            </h1>
            
            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl text-white/90 mb-8 font-light">
              <span className="text-purple-300 font-semibold">Étudiante en Génie Logiciel</span> &<br />
            </h2>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-6">
              {[
                { icon: <FaGithub />, href: "https://github.com/rania-benahmed", label: "GitHub", color: "hover:text-gray-300" },
                { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/rania-ben-ahmed", label: "LinkedIn", color: "hover:text-blue-400" },
                { icon: <FaEnvelope />, href: "mailto:benahmedrania81@gmail.com", label: "Email", color: "hover:text-pink-400" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`group relative bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 text-white ${social.color} transition-all duration-300 hover:scale-110 hover:border-white/40`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <span className="text-xl">{social.icon}</span>
                  <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-xs bg-black/70 px-2 py-1 rounded whitespace-nowrap">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/40 text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-4 bg-white rounded-full animate-scrollIndicator"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;