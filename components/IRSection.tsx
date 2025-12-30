import React from 'react';
import { ArrowUpRight, FileText, BarChart3, PieChart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const IRSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-slate-900 text-white border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-400 font-bold tracking-widest text-sm uppercase">{t.ir.badge}</span>
          <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-4">{t.ir.title}</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            {t.ir.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-slate-800 p-8 rounded-sm border border-slate-700 hover:border-amber-500 transition-colors">
                <div className="flex justify-between items-start mb-8">
                    <BarChart3 className="text-slate-400 w-8 h-8" />
                    <span className="text-green-400 flex items-center font-bold text-sm">+215% <ArrowUpRight size={16}/></span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">$4.2M</h3>
                <p className="text-slate-400 text-sm">{t.ir.stat1desc}</p>
                <div className="w-full bg-slate-700 h-1 mt-6">
                    <div className="bg-amber-500 h-1 w-3/4"></div>
                </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-sm border border-slate-700 hover:border-amber-500 transition-colors">
                <div className="flex justify-between items-start mb-8">
                    <PieChart className="text-slate-400 w-8 h-8" />
                    <span className="text-green-400 flex items-center font-bold text-sm">{t.ir.stat2}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">35%</h3>
                <p className="text-slate-400 text-sm">{t.ir.stat2desc}</p>
                <div className="w-full bg-slate-700 h-1 mt-6">
                    <div className="bg-blue-500 h-1 w-1/3"></div>
                </div>
            </div>

            <div className="bg-slate-800 p-8 rounded-sm border border-slate-700 hover:border-amber-500 transition-colors">
                <div className="flex justify-between items-start mb-8">
                    <GlobeIcon className="text-slate-400 w-8 h-8" />
                    <span className="text-amber-400 flex items-center font-bold text-sm">{t.ir.stat3}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">12</h3>
                <p className="text-slate-400 text-sm">{t.ir.stat3desc}</p>
                <div className="w-full bg-slate-700 h-1 mt-6">
                    <div className="bg-purple-500 h-1 w-1/2"></div>
                </div>
            </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-800 rounded-lg p-6 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="bg-slate-700 p-3 rounded-full">
                    <FileText className="text-white" />
                </div>
                <div>
                    <h4 className="font-bold text-white">{t.ir.reportTitle}</h4>
                    <p className="text-slate-400 text-sm">{t.ir.reportDate}</p>
                </div>
            </div>
            <button className="px-6 py-2 bg-slate-700 text-white hover:bg-amber-500 hover:text-black transition-colors rounded font-medium text-sm">
                {t.ir.btn}
            </button>
        </div>
      </div>
    </section>
  );
};

const GlobeIcon = ({className}: {className?: string}) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
)

export default IRSection;