
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#c2b280] rounded-full"></div>
          <span className={`text-2xl font-bold tracking-tight serif ${isScrolled ? 'text-[#2d2a26]' : 'text-[#2d2a26]'}`}>AURA BREW</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-[#2d2a26]">
          <a href="#home" className="hover:text-[#c2b280] transition-colors">Home</a>
          <a href="#menu" className="hover:text-[#c2b280] transition-colors">Menu</a>
          <a href="#about" className="hover:text-[#c2b280] transition-colors">Philosophy</a>
          <a href="#location" className="hover:text-[#c2b280] transition-colors">Find Us</a>
        </div>

        <button className="px-6 py-2 bg-[#2d2a26] text-white text-sm rounded-full font-semibold hover:bg-[#4a4540] transition-colors">
          Order Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
