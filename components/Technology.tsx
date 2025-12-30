import React from 'react';
import { Filter, Layers, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Technology: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      id: '01',
      title: t.tech.step1,
      icon: <Layers className="w-10 h-10 text-white" />,
      desc: t.tech.step1desc,
      detail: t.tech.step1detail
    },
    {
      id: '02',
      title: t.tech.step2,
      icon: <Zap className="w-10 h-10 text-white" />,
      desc: t.tech.step2desc,
      detail: t.tech.step2detail
    },
    {
      id: '03',
      title: t.tech.step3,
      icon: <Filter className="w-10 h-10 text-white" />,
      desc: t.tech.step3desc,
      detail: t.tech.step3detail
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-amber-400 font-bold tracking-widest text-sm uppercase">{t.tech.badge}</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 text-white">
            {t.tech.titleStart} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-200">{t.tech.titleEnd}</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            {t.tech.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-800 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="group relative z-10">
              <div className="bg-slate-900 border border-slate-800 p-8 hover:border-amber-500/50 transition-all duration-300 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center border border-blue-500/30 group-hover:bg-amber-500/20 group-hover:border-amber-500 transition-colors">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-serif text-slate-800 group-hover:text-slate-700 transition-colors select-none">
                    {step.id}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <span className="text-xs font-bold text-amber-500 uppercase tracking-wide mb-4 block">{step.detail}</span>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-slate-800 pt-12">
            <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">50<span className="text-lg text-amber-400">nm</span></div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{t.tech.stat1label}</div>
            </div>
            <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">0<span className="text-lg text-amber-400">%</span></div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{t.tech.stat2label}</div>
            </div>
            <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">99<span className="text-lg text-amber-400">%</span></div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{t.tech.stat3label}</div>
            </div>
            <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">3<span className="text-lg text-amber-400">+</span></div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{t.tech.stat4label}</div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;