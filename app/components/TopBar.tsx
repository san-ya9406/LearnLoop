"use client"
import { usePathname } from 'next/navigation';
import { Search, MapPin, Bell, Menu, Clock as ClockIcon, BookOpen } from 'lucide-react';
import Clock from "./Clock";

export default function TopBar() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  return (
    <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50">
      
      {/* Left Logo (LearnLoop Animated) */}
      <div className="flex items-center gap-3">
        <Menu className="text-gray-400 md:hidden cursor-pointer hover:text-gray-700 transition-colors" size={24} />
        
        <div className="hidden md:flex items-center gap-2.5 group cursor-pointer">
          <div className="w-9 h-9 bg-gradient-to-tr from-[#1e1b4b] to-indigo-800 rounded-xl flex items-center justify-center shadow-md group-hover:rotate-[360deg] transition-all duration-700 ease-in-out">
            <BookOpen size={16} className="text-white group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#1e1b4b] tracking-tight">
            Learn<span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">Loop</span>
          </h1>
        </div>
      </div>

      {/* Center Search */}
      <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search for subjects, topics, or course codes..." 
          className="w-full pl-12 pr-4 py-2.5 rounded-full bg-gray-50/80 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white transition-all font-medium text-slate-700 placeholder-gray-400"
        />
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4 md:gap-6">
        
        {/* Clock Section */}
        <div className="hidden lg:flex items-center gap-2 text-gray-500">
          <ClockIcon size={16} />
          <Clock />
        </div>
        
        <div className="hidden lg:flex items-center gap-1.5 text-indigo-700 bg-indigo-50/80 hover:bg-indigo-100 cursor-pointer transition-colors px-3 py-1.5 rounded-full">
          <MapPin size={14} />
          <span className="text-xs font-bold">Rewa, MP</span>
        </div>
        
        <div className="flex items-center gap-3 md:border-l border-gray-200 md:pl-6">
          <button className="text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 p-2 rounded-full transition-all relative">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-sm border-[2.5px] border-white cursor-pointer hover:scale-105 transition-transform"></div>
        </div>
      </div>
    </div>
  );
}