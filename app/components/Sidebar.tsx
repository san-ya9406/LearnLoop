"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, FileText, BookMarked, Sparkles, User } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Notes', icon: BookOpen, path: '/notes' },
    { name: 'Papers', icon: FileText, path: '/papers' },
    { name: 'Syllabus', icon: BookMarked, path: '/syllabus' },
    { name: 'Academic', icon: LayoutDashboard, path: '/academic-dashboard' }
  ];

  return (
    <>
      {/* ============================================================== */}
      {/* DESKTOP SIDEBAR (Sirf Laptop/Badi screen par dikhega) */}
      {/* ============================================================== */}
      <div className="hidden md:flex w-64 bg-white h-screen border-r border-gray-100 flex-col sticky top-0 z-40">
        
        <div className="p-6 md:p-8">
          <div className="group cursor-pointer">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Sparkles size={14} className="text-indigo-500 animate-pulse" />
              <span className="text-[9px] font-extrabold text-indigo-500 uppercase tracking-widest">Premium</span>
            </div>
            <h2 className="text-2xl font-black tracking-tighter leading-none flex flex-col">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500">
                Academic
              </span>
              <span className="text-[#1e1b4b] group-hover:translate-x-1 transition-transform duration-300 mt-1">
                Portal
              </span>
            </h2>
            <div className="h-1.5 w-8 bg-gradient-to-r from-indigo-600 to-purple-500 rounded-full mt-3 group-hover:w-full transition-all duration-700 ease-in-out"></div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.name} href={item.path}>
                <div className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl cursor-pointer transition-all font-bold text-sm ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100/50'
                    : 'text-slate-500 hover:bg-gray-50 hover:text-slate-700'
                }`}>
                  <item.icon size={18} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        <Link href="/profile" className="block m-4">
          <div className={`p-4 rounded-2xl border flex items-center gap-3 transition-colors hover:shadow-md cursor-pointer ${
            pathname === '/profile' 
              ? 'bg-indigo-50 border-indigo-100' 
              : 'bg-gray-50 border-gray-100 hover:border-indigo-100/50'
          }`}>
            <div className="w-10 h-10 rounded-xl bg-[#1e1b4b] text-white flex items-center justify-center font-bold shadow-sm transition-transform hover:scale-105">
              S
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Sanya Chaturvedi</h4>
              <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mt-0.5">View Profile</p>
            </div>
          </div>
        </Link>
      </div>

      {/* ============================================================== */}
      {/* MOBILE BOTTOM NAVIGATION (Sirf Phone par dikhega) */}
      {/* ============================================================== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center h-16 z-[100] px-2 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)]">
        {menuItems.map((item) => {
          // Mobile ke liye lambe naam chhote kar rahe hain
          const mobileName = item.name === 'Academic' ? 'Portal' : item.name;
          const isActive = pathname === item.path;
          return (
            <Link key={item.name} href={item.path} className="flex flex-col items-center justify-center w-full h-full pt-1">
              <item.icon size={20} className={`${isActive ? 'text-indigo-600 scale-110' : 'text-slate-400'} transition-transform duration-200`} />
              <span className={`text-[9px] font-bold mt-1 tracking-wide ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                {mobileName}
              </span>
            </Link>
          );
        })}
        {/* Profile Link for Mobile */}
        <Link href="/profile" className="flex flex-col items-center justify-center w-full h-full pt-1">
          <User size={20} className={`${pathname === '/profile' ? 'text-indigo-600 scale-110' : 'text-slate-400'} transition-transform duration-200`} />
          <span className={`text-[9px] font-bold mt-1 tracking-wide ${pathname === '/profile' ? 'text-indigo-600' : 'text-slate-400'}`}>
            Profile
          </span>
        </Link>
      </div>
    </>
  );
}