import React from 'react';
import { Coffee, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const GlobalIP: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-indigo-950 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-20 left-20 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="lg:w-1/2">
                <div className="inline-block px-3 py-1 mb-6 border border-purple-400 text-purple-300 rounded-full text-xs font-bold uppercase">
                    {t.globalIp.badge}
                </div>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                    {t.globalIp.title}
                </h2>
                <p className="text-indigo-200 text-lg leading-relaxed mb-8">
                    {t.globalIp.desc}
                </p>

                <div className="space-y-6">
                    <div className="flex items-start">
                        <div className="p-3 bg-indigo-900 rounded-lg mr-4 text-purple-400">
                            <Coffee size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white">{t.globalIp.item1title}</h4>
                            <p className="text-indigo-300 text-sm mt-1">{t.globalIp.item1desc}</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <div className="p-3 bg-indigo-900 rounded-lg mr-4 text-pink-400">
                            <ShoppingBag size={24} />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white">{t.globalIp.item2title}</h4>
                            <p className="text-indigo-300 text-sm mt-1">{t.globalIp.item2desc}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="lg:w-1/2 relative">
                 {/* Stylized Card for IP Business */}
                 <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                    <div className="absolute -top-10 -right-10 w-20 h-20 bg-amber-400 rounded-full flex items-center justify-center font-bold text-slate-900 shadow-lg z-20">
                        {t.globalIp.cardTag}
                    </div>
                    <img 
                        src="/kipCoffee.png" 
                        alt="Coffee Concept" 
                        className="w-full h-64 object-cover rounded-lg mb-6 opacity-90"
                    />
                    <h3 className="text-2xl font-bold text-white mb-2">{t.globalIp.cardTitle}</h3>
                    <p className="text-indigo-200 text-sm mb-6">
                        {t.globalIp.cardDesc}
                    </p>
                    <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:shadow-lg hover:from-purple-500 hover:to-pink-500 transition-all">
                        {t.globalIp.cardBtn}
                    </button>
                 </div>
                 
                 {/* Abstract background box */}
                 <div className="absolute inset-0 bg-indigo-600 rounded-2xl transform -rotate-2 scale-95 opacity-50 z-0"></div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default GlobalIP;
