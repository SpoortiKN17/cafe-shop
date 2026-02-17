
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import AIRecommender from './components/AIRecommender';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* About/Philosophy Section */}
        <section id="about" className="py-24 bg-[#faf9f6]">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-[40px] overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1000&auto=format&fit=crop" 
                  alt="Coffee Roasting" 
                  className="w-full h-full object-cover aspect-[4/5]"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#c2b280] rounded-[40px] -z-10"></div>
            </div>
            
            <div>
              <span className="text-[#c2b280] font-black tracking-widest uppercase text-xs block mb-4">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Beyond just a <span className="italic">morning fix.</span></h2>
              <p className="text-lg text-[#6b6257] mb-6 leading-relaxed">
                At Aura Brew, we believe coffee is the connective tissue of civilization. We source our beans ethically from single-origin farms that prioritize biodiversity and fair labor.
              </p>
              <p className="text-lg text-[#6b6257] mb-10 leading-relaxed">
                Our space is designed for flow—whether you're here to brainstorm your next big project or lose yourself in a book, we provide the perfect atmospheric frequency.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold mb-1">100%</h4>
                  <p className="text-xs uppercase tracking-widest text-[#c2b280] font-bold">Organic Beans</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold mb-1">4.9/5</h4>
                  <p className="text-xs uppercase tracking-widest text-[#c2b280] font-bold">Guest Rating</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Menu />
        <AIRecommender />
        
        {/* Gallery/Vibe Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <h2 className="text-4xl font-bold">The Aura Vibe</h2>
              <p className="text-[#c2b280] font-bold hover:underline cursor-pointer">Follow us @aurabrew</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1521017432531-fbd92d744264?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover md:mt-12" />
              <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-64 w-full object-cover md:mt-12" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default App;
