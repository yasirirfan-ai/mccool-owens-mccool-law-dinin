
import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`font-serif text-2xl font-bold transition-colors ${isScrolled ? 'text-amber-500' : 'text-white'}`}>
            McCool Owens & McCool
          </span>
          <span className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors ${isScrolled ? 'text-slate-400' : 'text-slate-300'}`}>
            Attorneys at Law & Fine Dining
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          {['Menu', 'About', 'Reviews', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium uppercase tracking-wider hover:text-amber-500 transition-colors ${isScrolled ? 'text-slate-100' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <a 
            href={`tel:${BUSINESS_INFO.phone}`}
            className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            Order Now
          </a>
        </nav>
      </div>
    </header>
  );
};
