import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Products from './components/Products';
import GlobalIP from './components/GlobalIP';
import IRSection from './components/IRSection';
import Contact from './components/Contact';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="w-full min-h-screen bg-slate-900 text-white selection:bg-amber-500 selection:text-black">
        <Navbar />
        
        <main>
          <div id="home">
            <Hero />
          </div>
          
          <div id="about">
            <About />
          </div>
          
          <div id="technology">
            <Technology />
          </div>
          
          <div id="products">
            <Products />
          </div>
          
          <div id="global-ip">
            <GlobalIP />
          </div>
          
          <div id="ir">
            <IRSection />
          </div>
          
          <div id="contact">
            <Contact />
          </div>
        </main>

        <footer className="py-8 bg-black text-center text-slate-500 text-sm border-t border-slate-800">
          <p>&copy; {new Date().getFullYear()} SALÉTOILE. All Rights Reserved.</p>
          <p className="mt-2">Premium NP-Free Salt & Global IP Distribution</p>
        </footer>
      </div>
    </LanguageProvider>
  );
};

export default App;