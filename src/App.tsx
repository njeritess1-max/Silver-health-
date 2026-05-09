import React from 'react';
import VideoCenter from './components/VideoCenter';
import { Phone, User, Menu } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-teal-100">
      {/* Top Header Bar (Action Focused) */}
      <div className="bg-slate-900 text-white px-6 py-2 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-teal-400" /> Emergency Support: 1-800-SILVER-911</span>
          </div>
          <div className="hidden md:flex gap-6 opacity-80">
            <span className="hover:opacity-100 cursor-pointer">Find a Location</span>
            <span className="hover:opacity-100 cursor-pointer">Insurance Partners</span>
          </div>
        </div>
      </div>

      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-700 rounded-xl flex items-center justify-center transform rotate-3 shadow-lg shadow-teal-900/20">
               <span className="text-white font-serif font-bold text-2xl">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-slate-900 leading-tight">SilverCare</span>
              <span className="text-[10px] font-bold text-teal-700 uppercase tracking-widest leading-none">Medical Center</span>
            </div>
          </div>
          
          <div className="hidden lg:flex gap-10 text-sm font-bold text-slate-500 uppercase tracking-widest">
            <span className="hover:text-teal-700 cursor-pointer transition-colors">Home</span>
            <span className="hover:text-teal-700 cursor-pointer transition-colors">Services</span>
            <span className="text-teal-700 border-b-2 border-teal-700 pb-1 cursor-pointer">Education Hub</span>
            <span className="hover:text-teal-700 cursor-pointer transition-colors">Staff</span>
            <span className="hover:text-teal-700 cursor-pointer transition-colors">Contact</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 px-5 py-2.5 rounded-full font-bold text-sm transition-all border border-slate-200">
               <User className="w-4 h-4" /> Patient Portal
            </button>
            <button className="lg:hidden p-2 text-slate-600">
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </nav>
      
      <main>
        <VideoCenter />
      </main>
    </div>
  );
}

export default App;
