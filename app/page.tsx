"use client"
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Folder, CloudDownload, ClipboardList, Bell, FileText, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Authentication Check Logic
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      router.push('/login');
    } else {
      setIsAuthChecking(false);
    }
  }, [router]);

  // Loading screen while checking auth status
  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1e1b4b]"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen w-full pb-12">
      <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        
        {/* Welcome Banner */}
        <div className="bg-[#152042] rounded-[2rem] p-8 md:p-12 text-white shadow-xl mb-10 relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-[10px] font-extrabold px-3 py-1.5 rounded-full bg-white/10 border border-white/20 tracking-wider uppercase mb-6 inline-block">
              Academic Important Links
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Welcome back</h1>
            <p className="text-indigo-200 text-sm md:text-base max-w-xl font-medium leading-relaxed">
              Quick access to the most used RGPV resources, official portals, and academic pages from one place.
            </p>
          </div>
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
        </div>

        {/* Quick Actions (Functional Links) */}
        <div className="mb-10">
          <h2 className="text-lg font-extrabold text-[#1e1b4b] mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <Link href="/notes" className="group block h-full">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-lg hover:border-indigo-100 transition-all h-full cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-5 group-hover:scale-110 transition-transform">
                    <Folder size={22} />
                  </div>
                  <h3 className="text-base font-extrabold text-[#1e1b4b] mb-2">Browse Notes</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Access semester-wise hand-written and digital notes.
                </p>
              </div>
            </Link>

            <Link href="/papers" className="group block h-full">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-lg hover:border-purple-100 transition-all h-full cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-5 group-hover:scale-110 transition-transform">
                    <CloudDownload size={22} />
                  </div>
                  <h3 className="text-base font-extrabold text-[#1e1b4b] mb-2">Download Papers</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  10 years of solved & unsolved previous papers.
                </p>
              </div>
            </Link>

            <Link href="/syllabus" className="group block h-full">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all h-full cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-5 group-hover:scale-110 transition-transform">
                    <ClipboardList size={22} />
                  </div>
                  <h3 className="text-base font-extrabold text-[#1e1b4b] mb-2">View Syllabus</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Latest scheme updates for all branch specializations.
                </p>
              </div>
            </Link>

            <div className="group block h-full">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-lg hover:border-red-100 transition-all h-full cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mb-5 group-hover:scale-110 transition-transform">
                    <Bell size={22} />
                  </div>
                  <h3 className="text-base font-extrabold text-[#1e1b4b] mb-2">Exam Alerts</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Stay updated with timetables and result dates.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-extrabold text-[#1e1b4b]">Recent Updates</h2>
              <span className="text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider cursor-pointer hover:underline">See All</span>
            </div>
            
            <div className="flex gap-4 items-start p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-sm text-[#1e1b4b]">Microprocessors - Unit 4 Hand-written Notes</h4>
                  <span className="text-[10px] font-bold text-gray-400">2 hours ago</span>
                </div>
                <p className="text-xs text-slate-500 font-medium mb-3">Detailed architecture of 8086 with timing diagrams and instruction set.</p>
                <div className="flex gap-2">
                  <span className="text-[9px] font-extrabold bg-gray-100 text-gray-500 px-2 py-1 rounded uppercase">6th Sem</span>
                  <span className="text-[9px] font-extrabold bg-gray-100 text-gray-500 px-2 py-1 rounded uppercase">CSE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="text-indigo-600" size={20} />
              <h2 className="text-lg font-extrabold text-[#1e1b4b]">Preparation Progress</h2>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-bold text-slate-700">Software Engineering</span>
                  <span className="text-xs font-extrabold text-indigo-600">75%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1e1b4b] rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-bold text-slate-700">Cloud Computing</span>
                  <span className="text-xs font-extrabold text-indigo-600">40%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1e1b4b] rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}