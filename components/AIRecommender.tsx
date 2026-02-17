
import React, { useState } from 'react';
import { getMoodRecommendation } from '../services/geminiService';
import { Recommendation } from '../types';

const AIRecommender: React.FC = () => {
  const [mood, setMood] = useState('');
  const [rec, setRec] = useState<Recommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;
    setLoading(true);
    const result = await getMoodRecommendation(mood);
    setRec(result);
    setLoading(false);
  };

  return (
    <section className="py-24 bg-[#2d2a26] text-white">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What are you <br /><span className="text-[#c2b280] italic">feeling</span> today?</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Our AI Barista can sense your vibe. Tell us how you're feeling, and we'll suggest the perfect pairing to match your energy.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="e.g. I have a big meeting and need to feel sharp but calm..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#c2b280] min-h-[120px]"
            />
            <button 
              disabled={loading}
              className="w-full py-4 bg-[#c2b280] text-[#2d2a26] font-black rounded-full hover:bg-[#d4c594] transition-colors disabled:opacity-50"
            >
              {loading ? 'Consulting the beans...' : 'Get My Pairing'}
            </button>
          </form>
        </div>

        <div className="relative min-h-[400px] flex items-center justify-center">
          {rec ? (
            <div className="bg-white text-[#2d2a26] p-8 rounded-[40px] shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center gap-3 mb-4 text-[#c2b280] font-bold text-sm tracking-widest uppercase">
                <span className="w-8 h-[2px] bg-[#c2b280]"></span>
                Perfect Match
              </div>
              <h3 className="text-3xl font-bold mb-2">{rec.item}</h3>
              <p className="text-[#6b6257] italic mb-6">"{rec.reason}"</p>
              
              <div className="pt-6 border-t border-[#e5e1da]">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Recommended Pairing</span>
                <p className="font-bold text-lg">{rec.pairing}</p>
              </div>

              <button 
                onClick={() => setRec(null)}
                className="mt-8 text-sm text-[#c2b280] font-bold hover:underline"
              >
                Try another mood
              </button>
            </div>
          ) : (
            <div className="text-center border-2 border-dashed border-white/20 rounded-[40px] p-12 w-full">
              <div className="text-6xl mb-4 opacity-50">☕️</div>
              <p className="text-gray-500 italic">Describe your mood to reveal your recommendation.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIRecommender;
