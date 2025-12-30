import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: t.nav.about, id: 'about' },
    { label: t.nav.tech, id: 'technology' },
    { label: t.nav.products, id: 'products' },
    { label: t.nav.globalIp, id: 'global-ip', isHighlight: true },
    { label: t.nav.ir, id: 'ir' },
    { label: t.nav.contact, id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md border-slate-800 py-3 shadow-lg'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="cursor-pointer flex items-center gap-2 group" 
          onClick={() => scrollToSection('home')}
        >
          <div className="w-8 h-8 border border-amber-400 rotate-45 group-hover:bg-amber-400 transition-all duration-500"></div>
          <span className="text-2xl font-bold tracking-widest font-serif text-white">
            SALÉ<span className="text-amber-400">TOILE</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                link.isHighlight
                  ? 'text-amber-400 border border-amber-400 px-4 py-1.5 hover:bg-amber-400 hover:text-black rounded-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <span className="text-slate-500">|</span>
          <button 
            onClick={() => setLanguage('kr')}
            className={`text-xs font-bold transition-colors ${language === 'kr' ? 'text-amber-400' : 'text-slate-500 hover:text-amber-400'}`}
          >
            KR
          </button>
          <button 
            onClick={() => setLanguage('en')}
            className={`text-xs font-bold transition-colors ${language === 'en' ? 'text-amber-400' : 'text-slate-500 hover:text-amber-400'}`}
          >
            EN
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-white cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 py-6 px-6 shadow-2xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-left text-lg font-medium ${
                  link.isHighlight ? 'text-amber-400' : 'text-slate-200'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 flex gap-4 border-t border-slate-800">
              <button 
                onClick={() => { setLanguage('kr'); setIsMobileMenuOpen(false); }}
                className={`text-sm font-bold ${language === 'kr' ? 'text-amber-400' : 'text-slate-500'}`}
              >
                KOREAN
              </button>
              <button 
                onClick={() => { setLanguage('en'); setIsMobileMenuOpen(false); }}
                className={`text-sm font-bold ${language === 'en' ? 'text-amber-400' : 'text-slate-500'}`}
              >
                ENGLISH
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;