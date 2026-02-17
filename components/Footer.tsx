
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="location" className="bg-[#faf9f6] pt-24 pb-12 border-t border-[#e5e1da]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-[#c2b280] rounded-full"></div>
              <span className="text-xl font-bold tracking-tight serif">AURA BREW</span>
            </div>
            <p className="text-[#6b6257] mb-8 max-w-sm">
              We're more than just a cafe. We're a community of creators, dreamers, and coffee enthusiasts dedicated to the perfect brew.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#2d2a26] hover:text-[#c2b280]">Instagram</a>
              <a href="#" className="text-[#2d2a26] hover:text-[#c2b280]">Pinterest</a>
              <a href="#" className="text-[#2d2a26] hover:text-[#c2b280]">Twitter</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Store Info</h4>
            <ul className="space-y-4 text-[#6b6257] text-sm">
              <li>123 Artisanal Way<br />San Francisco, CA 94103</li>
              <li>Mon - Fri: 7am - 8pm</li>
              <li>Sat - Sun: 8am - 9pm</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
            <p className="text-sm text-[#6b6257] mb-4">Join our community for exclusive brewing tips and secret seasonal items.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white border border-[#e5e1da] px-4 py-2 rounded-l-full flex-1 outline-none focus:border-[#c2b280]"
              />
              <button className="bg-[#2d2a26] text-white px-6 py-2 rounded-r-full text-sm font-bold">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#e5e1da] flex flex-col md:row-reverse md:flex-row justify-between items-center gap-4 text-xs text-[#6b6257] uppercase tracking-widest font-medium">
          <p>© 2024 Aura Brew Co. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#c2b280]">Privacy Policy</a>
            <a href="#" className="hover:text-[#c2b280]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
