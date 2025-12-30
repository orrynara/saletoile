import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative w-full h-screen overflow-hidden bg-slate-900">
      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <iframe 
          src='https://my.spline.design/interactivecubes-6hUpHRDQuLKPW3fHZFhFT5bd/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="w-full h-full opacity-80"
          title="Spline 3D Background"
        ></iframe>
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/40 to-transparent z-10 pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className="inline-block px-3 py-1 mb-6 border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs tracking-[0.2em] font-bold uppercase backdrop-blur-sm">
            {t.hero.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
            {t.hero.titleLine1} <br />
            <span className="text-amber-400 italic">{t.hero.titleLine2}</span>
            <span className="block text-2xl md:text-4xl mt-4 font-sans font-light text-slate-300">
              {t.hero.subtitle}
            </span>
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
            {t.hero.desc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-amber-500 text-slate-900 font-bold hover:bg-white transition-all duration-300 tracking-wide"
            >
              {t.hero.btnTech}
            </button>
            <button 
              onClick={() => document.getElementById('global-ip')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-white text-white hover:bg-white hover:text-slate-900 transition-all duration-300 tracking-wide"
            >
              {t.hero.btnIp}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="text-amber-400 w-8 h-8 opacity-75" />
      </div>
    </section>
  );
};

export default Hero;