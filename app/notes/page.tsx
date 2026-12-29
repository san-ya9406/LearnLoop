"use client"
import { useState } from 'react';
import { BookOpen, Upload, Sparkles, Home, ChevronRight, X, FileText, ArrowLeft, DownloadCloud, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Subject = { code: string; name: string };
type SyllabusData = { [key: string]: Subject[] };

export default function NotesPage() {
  
  const [selectedSem, setSelectedSem] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [downloadingUnit, setDownloadingUnit] = useState<number | null>(null);

  const semesters = [
    { id: "1", title: "Semester 1", count: "8 Subjects", updated: "Updated 2d ago", subjects: ["BT-101", "BT-102", "+6 MORE"], color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: "2", title: "Semester 2", count: "7 Subjects", updated: "Updated 1w ago", subjects: ["BT-201", "BT-202", "+5 MORE"], color: "text-purple-600", bg: "bg-purple-50" },
    { id: "3", title: "Semester 3", count: "9 Subjects", updated: "Updated 3h ago", subjects: ["CS-302", "CS-303", "+7 MORE"], color: "text-blue-600", bg: "bg-blue-50" },
    { id: "4", title: "Semester 4", count: "10 Subjects", updated: "Updated 5d ago", subjects: ["CS-402", "CS-403", "+8 MORE"], color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: "5", title: "Semester 5", count: "8 Subjects", updated: "Updated 12h ago", subjects: ["CS-501", "CS-502", "+6 MORE"], color: "text-purple-600", bg: "bg-purple-50" },
    { id: "6", title: "Semester 6", count: "8 Subjects", updated: "Updated 2w ago", subjects: ["CS-601", "CS-602", "+6 MORE"], color: "text-blue-600", bg: "bg-blue-50" },
    { id: "7", title: "Semester 7", count: "7 Subjects", updated: "Updated 1d ago", subjects: ["CS-701", "CS-702", "+5 MORE"], color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: "8", title: "Semester 8", count: "5 Subjects", updated: "Updated 1mo ago", subjects: ["CS-801", "CS-802", "+3 MORE"], color: "text-purple-600", bg: "bg-purple-50" }
  ];

  const syllabusData: SyllabusData = {
    "1": [ { code: "BT-101", name: "Engineering Chemistry" }, { code: "BT-102", name: "Mathematics-I" }, { code: "BT-103", name: "English for Communication" }, { code: "BT-104", name: "Basic Electrical & Electronics Engineering" }, { code: "BT-105", name: "Engineering Graphics" }, { code: "BT-106", name: "Manufacturing Practices" }, { code: "BT-107", name: "Evaluation of Internship-I" }, { code: "BT-108", name: "Rural Outreach" } ],
    "2": [ { code: "BT-201", name: "Engineering Physics" }, { code: "BT-202", name: "Mathematics-II" }, { code: "BT-203", name: "Basic Mechanical Engineering" }, { code: "BT-204", name: "Basic Civil Engineering & Mechanics" }, { code: "BT-205", name: "Basic Computer Engineering" }, { code: "BT-206", name: "Language Lab & Seminars" }, { code: "BT-107", name: "Evaluation of Internship-I" } ],
    "3": [ { code: "ES-301", name: "Energy & Environmental Engineering" }, { code: "CS-302", name: "Discrete Structure" }, { code: "CS-303", name: "Data Structure" }, { code: "CS-304", name: "Digital Systems" }, { code: "CS-305", name: "Object Oriented Programming and Methodology" }, { code: "CS-306", name: "Computer Workshop" }, { code: "BT-107", name: "Evaluation of Internship-1" }, { code: "BT-307", name: "Internship -II" }, { code: "NC-301", name: "NSS/NCC" } ],
    "4": [ { code: "BT-401", name: "Mathematics-III" }, { code: "CS-402", name: "Analysis Design of Algorithm" }, { code: "CS-403", name: "Software Engineering" }, { code: "CS-404", name: "Computer Org. & Architecture" }, { code: "CS-405", name: "Operating Systems" }, { code: "CS-406", name: "Programming Practices" }, { code: "BT-407", name: "Internship -II" }, { code: "BT-408", name: "Cyber Security" }, { code: "BT-4091", name: "Indian Knowledge System" }, { code: "NC-001", name: "NSS/NCC" } ],
    "5": [ { code: "CS-501", name: "Theory of Computation" }, { code: "CS-502", name: "Database Management Systems" }, { code: "CS-503", name: "Cyber Security" }, { code: "CS-504", name: "Internet and Web Technology" }, { code: "CS-505", name: "Lab (Linux)" }, { code: "CS-506", name: "Lab (Python)" }, { code: "BT-407", name: "Evaluation of internship-2" }, { code: "CS-508", name: "Minor Project-1" } ],
    "6": [ { code: "CS-601", name: "Machine Learning" }, { code: "CS-602", name: "Computer Networks" }, { code: "CS-603", name: "Compiler Design" }, { code: "CS-604", name: "Project Management" }, { code: "CS-605", name: "Data Analytics Lab" }, { code: "CS-606", name: "Skill Development Lab" }, { code: "CS-607", name: "Internship-III" }, { code: "CS-608", name: "Minor Project-2" } ],
    "7": [ { code: "CS-701", name: "Software Architectures" }, { code: "CS-702", name: "Big Data" }, { code: "CS-703", name: "Data Mining and Warehousing" }, { code: "CS-704", name: "Departmental Elective Lab" }, { code: "CS-705", name: "Open Elective Lab" }, { code: "CS-706", name: "Major Project-l" }, { code: "CS-607", name: "Evaluation of Internship -III" } ],
    "8": [ { code: "CS-801", name: "Internet of Things" }, { code: "CS-802", name: "Block Chain Technologies" }, { code: "CS-803", name: "Image Processing and Computer Vision" }, { code: "CS-804", name: "D/O elective lab" }, { code: "CS-805", name: "Major Project-Il" } ]
  };

  const units = [1, 2, 3, 4, 5];

  // Ye raha apna Supabase se data uthane wala function
  const handleDownload = async (code: string, unit: number) => {
  setDownloadingUnit(unit);
  // Click ke turant baad blank tab khol (await se pehle, taaki Safari block na kare)
  const newTab = window.open('', '_blank');

  try {
    const { data, error } = await supabase
      .from('subject_notes')
      .select('file_url')
      .eq('subject_code', code)
      .eq('unit_number', unit)
      .single();

    if (error) {
      console.error("Supabase Error Details:", error);
      throw error;
    }

    if (data && data.file_url) {
      if (newTab) {
        newTab.location.href = data.file_url;
      } else {
        window.location.href = data.file_url;
      }
    } else {
      if (newTab) newTab.close();
      alert("The requested document is currently unavailable. Please check back later.");
    }
  } catch (error) {
    if (newTab) newTab.close();
    console.error("Fetch execution failed:", error);
    alert("Failed to retrieve the document. Ensure the file exists in the repository.");
  } finally {
    setDownloadingUnit(null);
  }
};
  return (
    <div className="bg-[#f8fafc] min-h-screen w-full relative">
      <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        
        <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mb-6 tracking-wide">
          <Home size={14} className="mb-0.5" />
          <span>Home</span>
          <ChevronRight size={14} />
          <span className="text-[#1e1b4b]">Notes</span>
        </div>

        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-[#1e1b4b] mb-4 tracking-tight">Subject Notes Repository</h1>
          <p className="text-slate-600 font-medium max-w-2xl text-sm md:text-base leading-relaxed">
            Access curated study materials, handwritten notes, and digitized textbooks organized by semester for all RGPV engineering branches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {semesters.map((sem) => (
            <div 
              key={sem.id} 
              onClick={() => setSelectedSem(sem.id)}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className={`${sem.bg} ${sem.color} w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform`}>
                    {sem.id}
                  </div>
                  <span className="text-xs font-bold text-slate-500">{sem.count}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-indigo-600 transition-colors">
                  {sem.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {sem.subjects.map((sub, idx) => (
                    <span key={idx} className="text-[9px] font-extrabold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-50 text-[10px] font-bold text-gray-400">
                {sem.updated}
              </div>
            </div>
          ))}
        </div>

        {/* Contribute Banner */}
        <div className="bg-[#1e1b4b] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden gap-8">
          <div className="relative z-10 flex-1">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">Can't find what you're looking for?</h2>
            <p className="text-indigo-200 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
              Upload your own handwritten notes and help the student community. Verified contributors receive premium hub badges.
            </p>
            <button className="bg-white text-[#1e1b4b] px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-md">
              <Upload size={18} /> Contribute Notes
            </button>
          </div>
          
          <div className="bg-white/10 border border-white/20 p-6 rounded-2xl relative z-10 backdrop-blur-sm min-w-[200px] text-center md:text-left">
            <Sparkles className="text-indigo-300 mb-3 mx-auto md:mx-0" size={28} />
            <h3 className="text-2xl font-bold text-white mb-1">1.2K+ Submissions</h3>
            <p className="text-xs text-indigo-200 font-medium">This Academic Session</p>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500 rounded-full blur-[80px] opacity-20"></div>
        </div>
      </div>

      {/* Level 1: Subject Selection Modal */}
      {selectedSem && !selectedSubject && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 pb-4 flex justify-between items-start border-b border-gray-50">
              <div>
                <h3 className="text-xl font-bold text-[#1e1b4b]">Semester {selectedSem}</h3>
                <p className="text-xs font-medium text-slate-500 mt-1">Select a subject to view notes</p>
              </div>
              <button 
                onClick={() => setSelectedSem(null)}
                className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
              {syllabusData[selectedSem]?.map((sub, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedSubject(sub)}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:border-indigo-300 hover:shadow-md cursor-pointer transition-all group hover:bg-indigo-50/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 text-indigo-700 text-[10px] font-extrabold px-2 py-3 rounded-xl w-16 text-center shadow-sm">
                      {sub.code}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 group-hover:text-indigo-700 transition-colors line-clamp-1">{sub.name}</h4>
                      <p className="text-[10px] font-extrabold text-slate-400 mt-1 tracking-wider uppercase">View Notes</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-600 transition-colors shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Level 2: Units Modal (Connected to Database) */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-300">
            
            <div className="bg-[#1e1b4b] p-6 text-white flex justify-between items-start relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500 rounded-full blur-[40px] opacity-30"></div>
              
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-center mb-4">
                  <button 
                    onClick={() => setSelectedSubject(null)}
                    className="flex items-center gap-1.5 text-indigo-200 hover:text-white text-xs font-bold transition-colors bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm"
                  >
                    <ArrowLeft size={14} /> Back to Subjects
                  </button>
                  <button 
                    onClick={() => { setSelectedSubject(null); setSelectedSem(null); }}
                    className="text-white/60 hover:text-white p-1 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-indigo-500/30 text-indigo-100 text-xs font-extrabold px-2.5 py-1 rounded-md border border-indigo-400/30">
                    {selectedSubject.code}
                  </span>
                  <h3 className="text-xl font-bold line-clamp-1">{selectedSubject.name}</h3>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-3">
              {units.map((unit) => (
                <div key={unit} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:border-indigo-300 hover:shadow-md transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-800">Unit - {unit}</h4>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">Complete handwritten notes</p>
                    </div>
                  </div>
                  
                  {/* The Magic Button */}
                  <button 
                    onClick={() => handleDownload(selectedSubject.code, unit)}
                    disabled={downloadingUnit === unit}
                    className="text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloadingUnit === unit ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Fetching...
                      </>
                    ) : (
                      <>
                        <DownloadCloud size={16} /> Get PDF
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}