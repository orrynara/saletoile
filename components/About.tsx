import React from 'react';
import { Star, ShieldCheck, Droplet } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-slate-900 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-4 border border-amber-500/20 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
            <div className="relative h-[600px] w-full overflow-hidden bg-slate-800">
              {/* Pure Salt Crystals Image */}
              <img 
                src="/saltstar.png" 
                alt="Pure Salt Crystals" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-slate-900/30"></div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="text-amber-400 font-bold tracking-widest text-sm uppercase">{t.about.badge}</span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-8 leading-tight">
              {t.about.title} <br />
              <span className="text-slate-400 text-3xl italic">{t.about.subtitle}</span>
            </h2>
            
            <p className="text-slate-300 leading-relaxed mb-8">
              {t.about.desc}
            </p>

            <div className="border-l-4 border-amber-500 pl-6 mb-10 py-2">
              <p className="text-xl font-light text-white italic">
                {t.about.quote}
              </p>
              <p className="text-sm text-slate-400 mt-4 font-bold uppercase tracking-wide">{t.about.ceo}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4 border border-slate-800 bg-slate-800/50 hover:border-amber-500/50 transition-colors">
                <ShieldCheck className="text-amber-400 w-8 h-8 mb-3" />
                <h4 className="font-bold text-white mb-1">{t.about.stat1}</h4>
                <p className="text-xs text-slate-400">{t.about.stat1desc}</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 border border-slate-800 bg-slate-800/50 hover:border-amber-500/50 transition-colors">
                <Star className="text-amber-400 w-8 h-8 mb-3" />
                <h4 className="font-bold text-white mb-1">{t.about.stat2}</h4>
                <p className="text-xs text-slate-400">{t.about.stat2desc}</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 border border-slate-800 bg-slate-800/50 hover:border-amber-500/50 transition-colors">
                <Droplet className="text-amber-400 w-8 h-8 mb-3" />
                <h4 className="font-bold text-white mb-1">{t.about.stat3}</h4>
                <p className="text-xs text-slate-400">{t.about.stat3desc}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
