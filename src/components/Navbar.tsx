import React from 'react';
import { Search, Bell, Command, User } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  return (
    <header className="h-20 w-full flex items-center justify-between px-8 border-b border-black/[0.04] bg-white/60 backdrop-blur-2xl sticky top-0 z-30 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)]">
      <div className="flex-1 max-w-lg relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-black/40 group-focus-within:text-black/80 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search everywhere..."
          className="block w-full pl-10 pr-12 py-2.5 bg-white/50 border border-black/5 rounded-xl text-sm placeholder-black/30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] focus:bg-white focus:outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/10 focus:shadow-[0_4px_12px_rgba(14,165,233,0.1)] transition-all backdrop-blur-md"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <div className="hidden sm:flex items-center gap-1 text-[10px] text-black/40 font-mono bg-black/[0.05] px-1.5 py-0.5 rounded-md">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 ml-4">
        <button className="relative p-2 rounded-xl text-black/50 hover:text-black hover:bg-white hover:shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-transparent hover:border-black/[0.04] transition-all">
          <Bell className="w-5 h-5" />
          <motion.span 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white"
          />
        </button>
        
        <div className="h-6 w-[1px] bg-black/[0.05] mx-1" />
        
        <button className="flex items-center gap-3 p-1 rounded-full hover:bg-white hover:shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] transition-all group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-secondary to-primary flex items-center justify-center p-[2px] shadow-sm group-hover:shadow-[0_0_12px_rgba(14,165,233,0.3)] transition-shadow duration-300">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
              <User className="w-4 h-4 text-black/70" />
            </div>
          </div>
        </button>
      </div>
    </header>
  );
}
