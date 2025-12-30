import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Products: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white text-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
                <span className="text-amber-600 font-bold tracking-widest text-sm uppercase">{t.products.badge}</span>
                <h2 className="text-4xl md:text-5xl font-serif mt-4 text-slate-900">
                  {t.products.title}
                </h2>
            </div>
            <div className="mt-6 md:mt-0">
                <button className="px-6 py-3 border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors uppercase text-sm font-bold tracking-wide">
                    {t.products.btn}
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Product 1 */}
            <div className="group cursor-pointer">
                <div className="h-96 overflow-hidden relative bg-slate-100 mb-4">
                     <img 
                        src="/saltstar.png" 
                        alt="Premium Spherical Salt" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider">{t.products.p1tag}</div>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-amber-600 transition-colors">{t.products.p1title}</h3>
                <p className="text-slate-600 text-sm mb-4">{t.products.p1desc}</p>
                <div className="w-full h-px bg-slate-200 group-hover:bg-amber-500 transition-colors"></div>
            </div>

             {/* Product 2 */}
             <div className="group cursor-pointer">
                <div className="h-96 overflow-hidden relative bg-slate-100 mb-4">
                     <img 
                        src="/High-Purity Industrial.png" 
                        alt="Industrial B2B Salt" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                     <div className="absolute top-4 left-4 bg-slate-900 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">{t.products.p2tag}</div>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-amber-600 transition-colors">{t.products.p2title}</h3>
                <p className="text-slate-600 text-sm mb-4">{t.products.p2desc}</p>
                <div className="w-full h-px bg-slate-200 group-hover:bg-amber-500 transition-colors"></div>
            </div>

             {/* Product 3 */}
             <div className="group cursor-pointer">
                <div className="h-96 overflow-hidden relative bg-slate-100 mb-4">
                     <img 
                        src="/OEMODM.jpg" 
                        alt="OEM Services" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                    />
                     <div className="absolute top-4 left-4 bg-slate-200 text-slate-800 px-3 py-1 text-xs font-bold uppercase tracking-wider">{t.products.p3tag}</div>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-amber-600 transition-colors">{t.products.p3title}</h3>
                <p className="text-slate-600 text-sm mb-4">{t.products.p3desc}</p>
                <div className="w-full h-px bg-slate-200 group-hover:bg-amber-500 transition-colors"></div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Products;
