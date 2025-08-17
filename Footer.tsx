import React from 'react';
import { TrendingUp, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">ScaleWorks</span>
            </div>
            
            <p className="text-slate-400 mb-8 leading-relaxed max-w-md">
              We help ambitious brands scale beyond limits through strategic growth, 
              operational excellence, and data-driven systems.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-800 hover:bg-amber-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-slate-800 hover:bg-amber-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer">
                <Twitter className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-slate-400">
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Growth Strategy</button></li>
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Brand Positioning</button></li>
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Operations Scaling</button></li>
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Performance Analytics</button></li>
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Team Development</button></li>
              <li><button onClick={scrollToServices} className="hover:text-amber-400 transition-colors">Market Expansion</button></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500">
              © 2024 ScaleWorks. All rights reserved.
            </p>
            <div className="flex items-center gap-8 text-slate-500">
              <button className="hover:text-amber-400 transition-colors">Privacy Policy</button>
              <button className="hover:text-amber-400 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 