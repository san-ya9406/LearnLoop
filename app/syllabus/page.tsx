"use client"
import { Search, Download, CheckCircle2, CloudDownload, Home, ChevronRight, HelpCircle, Lightbulb } from 'lucide-react';

export default function SyllabusPage() {
  
  // 100% Accurate CSE Subject Data (as per official RGPV document)
  // Yahan pdfUrl ke aage apni asali Supabase URLs paste karna
  const cseSyllabus = [
    {
      sem: "Semester 1",
      updated: "Updated Jan 2026",
      badge: "COMMON",
      subjects: ["Engineering Physics", "Mathematics-I", "Basic Civil Engineering"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/1st%20semmmm.pdf"
    },
    {
      sem: "Semester 2",
      updated: "Updated Jan 2026",
      badge: "COMMON",
      subjects: ["Engineering Chemistry", "Mathematics-II", "Basic Computer Engg"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/2nd%20semmm.pdf"
    },
    {
      sem: "Semester 3",
      updated: "Updated July 2025",
      badge: "",
      subjects: ["Data Structures", "Digital Systems", "Discrete Structure"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/3rd%20semmmmm.pdf"
    },
    {
      sem: "Semester 4",
      updated: "Updated July 2025",
      badge: "",
      subjects: ["Operating Systems", "Analysis Design Alg.", "Software Engineering"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/4rth%20semmmmmm.pdf"
    },
    {
      sem: "Semester 5",
      updated: "Updated Aug 2025",
      badge: "",
      subjects: ["Theory of Computation", "DBMS", "Cyber Security"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/5th%20semmmm.pdf"
    },
    {
      sem: "Semester 6",
      updated: "Updated Aug 2025",
      badge: "",
      subjects: ["Machine Learning", "Computer Networks", "Skill Dev Lab"],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/6th%20semmmmmmmm.pdf"
    },
    {
      sem: "Semester 7",
      updated: "Updated Dec 2025",
      badge: "",
      subjects: ["Software Architectures","Big Data" ,"Major Project-I",],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/7th%20semmmmmm.pdf"
    },
    {
      sem: "Semester 8",
      updated: "Updated Dec 2025",
      badge: "",
      subjects: ["Internet of Things","Block Chain Technologies" ,"Major Project-II",],
      pdfUrl: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/8th%20semmmmmmm.pdf"
    }
  ];

  // Professional Download Logic (No UI change)
  const handleDownload = (url: string) => {
    if (!url || url.includes("PASTE_SEM_")) {
      alert("The syllabus document for this semester is currently unavailable. Please check back later or contact support.");
      return;
    }
    window.open(url, '_blank');
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen w-full">
      <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mb-6 tracking-wide">
          <Home size={14} className="mb-0.5" />
          <span>Home</span>
          <ChevronRight size={14} />
          <span className="text-[#1e1b4b]">Syllabus</span>
        </div>

        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-[#1e1b4b] mb-3 tracking-tight">Syllabus Finder</h1>
            <p className="text-slate-600 font-medium max-w-xl text-sm leading-relaxed">
              Find and download the official RGPV curriculum for all Bachelor of Technology branches and semesters.
            </p>
          </div>
          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search branch or subject..." 
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-slate-700 shadow-sm"
            />
          </div>
        </div>

        {/* Main Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Left Large Banner */}
          <div className="lg:col-span-2 bg-[#0f172a] rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden flex flex-col justify-end min-h-[260px]">
            {/* Library background simulation */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
            
            <div className="relative z-10">
              <span className="bg-blue-600/90 backdrop-blur-sm text-[10px] font-extrabold px-3 py-1.5 rounded-full mb-4 inline-block tracking-wider uppercase border border-blue-500/50">
                Latest Update: 2026-27 Session
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">New Grading Scheme Syllabus</h2>
              <p className="text-gray-300 max-w-md text-sm font-medium leading-relaxed">
                Download updated curriculum documents for all engineering programs under RGPV University.
              </p>
            </div>
          </div>

          {/* Right Small Banner */}
          <div className="bg-[#1e1b4b] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-center">
            <CloudDownload size={32} className="text-indigo-400 mb-6" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Bulk Download Available</h3>
              <p className="text-indigo-200 text-sm font-medium leading-relaxed">
                Get all semester syllabi in a single zip archive for offline reference.
              </p>
            </div>
            {/* Decorative blur */}
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-indigo-500 rounded-full blur-[50px] opacity-20"></div>
          </div>
        </div>

        {/* Branch Section - CSE */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-1.5 h-8 bg-[#1e1b4b] rounded-full"></div>
            <h2 className="text-2xl font-extrabold text-[#1e1b4b]">Computer Science & Engineering</h2>
            <span className="bg-gray-100 text-gray-600 text-[10px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-wider border border-gray-200">BE / B.Tech</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cseSyllabus.map((semData, index) => (
              <div key={index} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-extrabold text-[#1e1b4b]">{semData.sem}</h3>
                    {semData.badge && (
                      <span className="bg-indigo-50 text-indigo-700 text-[9px] font-extrabold px-2 py-1 rounded uppercase tracking-wider">
                        {semData.badge}
                      </span>
                    )}
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {semData.subjects.map((subject, subIdx) => (
                      <li key={subIdx} className="flex items-center gap-2.5 text-slate-600 text-xs font-medium">
                        <CheckCircle2 size={14} className="text-gray-400 shrink-0"/> 
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400 font-bold italic">{semData.updated}</span>
                  {/* YAHAN ONCLICK ADD KIYA HAI, BAKI DESIGN SAME HAI */}
                  <button 
                    onClick={() => handleDownload(semData.pdfUrl)}
                    className="flex items-center gap-1.5 text-[#1e1b4b] font-extrabold hover:text-indigo-600 text-xs transition-colors group"
                  >
                    Download PDF <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Help Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-gray-200/60">
          <div>
            <h3 className="text-lg font-extrabold text-[#1e1b4b] mb-2">Need Official Help?</h3>
            <p className="text-sm text-slate-500 font-medium mb-4 max-w-md">
              If you find any discrepancy in the syllabus files, please refer to the official RGPV portal or contact your department HOD.
            </p>
            <div className="flex items-center gap-6">
              <a 
  href="https://www.rgpv.ac.in" 
  target="_blank" 
  rel="noopener noreferrer" 
  className="flex items-center gap-2 text-xs font-extrabold text-[#1e1b4b] hover:text-indigo-600 transition-colors"
>
  <HelpCircle size={14} /> Official RGPV Portal
</a>
              <button className="flex items-center gap-2 text-xs font-extrabold text-[#1e1b4b] hover:text-indigo-600 transition-colors">
                <HelpCircle size={14} /> FAQ Support
              </button>
            </div>
          </div>
          
          <div className="bg-gray-100/80 rounded-2xl p-5 flex gap-4 items-start border border-gray-200">
            <div className="bg-[#1e1b4b] p-2.5 rounded-xl text-white shrink-0">
              <Lightbulb size={20} />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-[#1e1b4b] mb-1">Study Tip</h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Combine the syllabus with our "Important Questions" section to optimize your exam preparation for the 2026-27 session.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}