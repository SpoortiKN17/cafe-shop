
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
          alt="Cafe Interior" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f6]/90 via-[#faf9f6]/40 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1 bg-[#c2b280] text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
            Artisan Experience
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight text-[#2d2a26]">
            Morning <br /> 
            <span className="italic text-[#c2b280]">Rituals,</span> <br /> 
            Redefined.
          </h1>
          <p className="text-xl text-[#6b6257] mb-10 max-w-lg leading-relaxed">
            Discover a sanctuary where artisanal roasting meets modern tranquility. Every cup is a story of craft, culture, and connection.
          </p>
          <div className="flex gap-4">
            <a href="#menu" className="px-8 py-4 bg-[#2d2a26] text-white rounded-full font-bold hover:scale-105 transition-transform">
              Explore Menu
            </a>
            <a href="#about" className="px-8 py-4 border-2 border-[#2d2a26] text-[#2d2a26] rounded-full font-bold hover:bg-[#2d2a26] hover:text-white transition-all">
              Our Story
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-1 h-12 bg-[#2d2a26]/20 rounded-full relative">
          <div className="w-1 h-4 bg-[#c2b280] rounded-full absolute top-0"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
