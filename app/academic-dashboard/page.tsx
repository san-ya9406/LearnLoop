"use client"
import { useState } from 'react';
import { ChevronRight, FileText, Download, BookOpen, Calendar, Link as LinkIcon, CheckCircle2, Circle, X, ArrowLeft, DownloadCloud, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Subject = { code: string; name: string };
type SyllabusData = { [key: string]: Subject[] };

export default function AcademicDashboard() {
  
  const [selectedSem, setSelectedSem] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  
  const [modalMode, setModalMode] = useState<'notes' | 'papers' | null>(null);
  const [downloadingUnit, setDownloadingUnit] = useState<string | number | null>(null);

  // FIX 1: Default semester ab 6th (06) set kar diya hai
  const [activeSemCard, setActiveSemCard] = useState<string>("06");

  const semesters = ["01", "02", "03", "04", "05", "06", "07", "08"];

  const syllabusData: SyllabusData = {
    "01": [ { code: "BT-101", name: "Engineering Chemistry" }, { code: "BT-202", name: "Mathematics-II" }, { code: "BT-103", name: "English for Communication" }, { code: "BT-104", name: "Basic Electrical & Electronics Engineering" }, { code: "BT-105", name: "Engineering Graphics" }, { code: "BT-106", name: "Manufacturing Practices" }, { code: "BT-107", name: "Evaluation of Internship-I" }, { code: "BT-108", name: "Rural Outreach" } ],
    "02": [ { code: "BT-201", name: "Engineering Physics" }, { code: "BT-102", name: "Mathematics-I" }, { code: "BT-203", name: "Basic Mechanical Engineering" }, { code: "BT-204", name: "Basic Civil Engineering & Mechanics" }, { code: "BT-205", name: "Basic Computer Engineering" }, { code: "BT-206", name: "Language Lab & Seminars" }, { code: "BT-107", name: "Evaluation of Internship-I" } ],
    "03": [ { code: "ES-301", name: "Energy & Environmental Engineering" }, { code: "CS-302", name: "Discrete Structure" }, { code: "CS-303", name: "Data Structure" }, { code: "CS-304", name: "Digital Systems" }, { code: "CS-305", name: "Object Oriented Programming and Methodology" }, { code: "CS-306", name: "Computer Workshop" }, { code: "BT-107", name: "Evaluation of Internship-1" }, { code: "BT-307", name: "Internship -II" }, { code: "NC-301", name: "NSS/NCC" } ],
    "04": [ { code: "BT-401", name: "Mathematics-III" }, { code: "CS-402", name: "Analysis Design of Algorithm" }, { code: "CS-403", name: "Software Engineering" }, { code: "CS-404", name: "Computer Org. & Architecture" }, { code: "CS-405", name: "Operating Systems" }, { code: "CS-406", name: "Programming Practices" }, { code: "BT-407", name: "Internship -II" }, { code: "BT-408", name: "Cyber Security" }, { code: "BT-4091", name: "Indian Knowledge System" }, { code: "NC-001", name: "NSS/NCC" } ],
    "05": [ { code: "CS-501", name: "Theory of Computation" }, { code: "CS-502", name: "Database Management Systems" }, { code: "CS-503", name: "Departmental Elective" }, { code: "CS-504", name: "Open Elective" }, { code: "CS-505", name: "Lab (Linux)" }, { code: "CS-506", name: "Lab (Python)" }, { code: "BT-407", name: "Evaluation of internship-2" }, { code: "CS-508", name: "Minor Project-1" } ],
    "06": [ { code: "CS-601", name: "Machine Learning" }, { code: "CS-602", name: "Computer Networks" }, { code: "CS-603", name: "Compiler Design" }, { code: "CS-604", name: "Project Management" }, { code: "CS-605", name: "Data Analytics Lab" }, { code: "CS-606", name: "Skill Development Lab" }, { code: "CS-607", name: "Internship-III" }, { code: "CS-608", name: "Minor Project-2" } ],
    "07": [ { code: "CS-701", name: "Software Architectures" }, { code: "CS-702", name: "Departmental Elective" }, { code: "CS-703", name: "Open Elective" }, { code: "CS-704", name: "Departmental Elective Lab" }, { code: "CS-705", name: "Open Elective Lab" }, { code: "CS-706", name: "Major Project-l" }, { code: "CS-607", name: "Evaluation of Internship -III" } ],
    "08": [ { code: "CS-801", name: "Internet of Things" }, { code: "CS-802", name: "Departmental Elective" }, { code: "CS-803", name: "Open Elective" }, { code: "CS-804", name: "D/O elective lab" }, { code: "CS-805", name: "Major Project-Il" } ]
  };

  const units = [1, 2, 3, 4, 5];

  // FIX 2: Sabke Codes 6th Sem wale (CS-601, CS-602, etc.) kar diye
  const currentSubjects = [
    { code: "CS-601", tag: "ADVANCED ELECTIVE", title: "Machine Learning", desc: "Foundations of supervised and unsupervised learning,...", codes: ["CS-601", "Math Focus"], bg: "from-blue-900 to-indigo-900", fullNotesPdf: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/machine%20learning.pdf" },
    { code: "CS-602", tag: "NETWORKING", title: "Computer Network", desc: "OSI model, TCP/IP protocols, wireless networking, and netwo...", codes: ["CS-602", "Practical Lab"], bg: "from-emerald-800 to-teal-900", fullNotesPdf: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/COMPUTER%20NETWORKS%20NOTES.pdf" },
    { code: "CS-603", tag: "CORE TECHNICAL", title: "Compiler Design", desc: "Principles of language translation, lexical analysis, and syntax-...", codes: ["CS-603", "Unit 1-5"], bg: "from-slate-800 to-slate-900", fullNotesPdf: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/compiler%20design.pdf" },
    { code: "CS-604", tag: "MANAGEMENT", title: "Project Management", desc: "Agile methodologies, project lifecycles, resource allocation,...", codes: ["CS-604", "Skill-based"], bg: "from-amber-700 to-orange-900", fullNotesPdf: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/software%20managment.pdf" }
  ];
  const papers = [
    { title: "Database Management Systems - Final 6", desc: "RGPV Main Exam • Semester 4 • PDF (2.4 MB)" },
    { title: "Discrete Mathematics - Mid-Sem 2026", desc: "Autonomous Internal • Semester 3 • PDF (1.1 MB)" },
    { title: "Operating Systems - Backlog 2021", desc: "Special Exam • Semester 4 • PDF (3.8 MB)" }
  ];

  // ==========================================================
  // FIX 3: Paper links ke codes bhi 6th sem wale kar diye
  // ==========================================================
  const dummyPaperLinks: Record<string, { june: string, dec: string }> = {
    "CS-601": { june: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-601-machine-learning-jun-2025.pdf", dec: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-601-machine-learning-jun-2025.pdf" },
    "CS-602": { june: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cd-cs-602-computer-networks-jun-2025.pdf", dec: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cd-cs-602-computer-networks-jun-2025.pdf" },
    "CS-603": { june: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-sd-603-c-compiler-design-jun-2025.pdf", dec: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-sd-603-c-compiler-design-jun-2025.pdf" },
    "CS-604": { june: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-604-b-project-management-jun-2025.pdf", dec: "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-604-b-project-management-jun-2025.pdf" }
  };

  const handleDownloadNote = async (code: string, unit: number) => {
    setDownloadingUnit(unit); 
    try {
      const { data, error } = await supabase
        .from('subject_notes')
        .select('file_url')
        .eq('subject_code', code)
        .eq('unit_number', unit)
        .single();

      if (error) throw error;

      if (data && data.file_url) {
        window.open(data.file_url, '_blank'); 
      } else {
        alert("The requested document is currently unavailable. Please check back later.");
      }
    } catch (error) {
      console.error("Fetch execution failed:", error);
      alert("Failed to retrieve the document. Ensure the file exists in the repository.");
    } finally {
      setDownloadingUnit(null); 
    }
  };

  const handleDownloadPaper = (url: string, id: string) => {
    if (!url || url === "PASTE_URL") {
      alert("This Previous Year Paper has not been uploaded to the database yet.");
      return;
    }
    setDownloadingUnit(id);
    setTimeout(() => {
      window.open(url, '_blank');
      setDownloadingUnit(null);
    }, 600);
  };

  const handleSubjectCardClick = (subCode: string, subName: string, mode: 'notes' | 'papers') => {
    setSelectedSubject({ code: subCode, name: subName });
    setModalMode(mode); 
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen w-full pb-12 relative">
      <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
        
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1e1b4b] mb-2 tracking-tight">Welcome back, Scholar</h1>
          <p className="text-slate-500 font-medium text-sm md:text-base">
            Your academic journey continues from where you left off.
          </p>
        </div>

        <div className="mb-10">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-2xl font-extrabold text-[#1e1b4b]">Academic Semesters</h2>
            <span className="text-xs font-bold text-[#1e1b4b] cursor-pointer flex items-center hover:text-indigo-600 transition-colors">
              View Curriculum <ChevronRight size={16} />
            </span>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {semesters.map((semNum, idx) => {
              const isActive = activeSemCard === semNum;
              return (
                <div 
                  key={idx} 
                  onClick={() => {
                    setActiveSemCard(semNum); 
                    setSelectedSem(semNum);   
                  }}
                  className={`min-w-[100px] flex flex-col items-center justify-center p-4 rounded-xl border transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-[#2a266b] text-white border-transparent shadow-lg shadow-indigo-900/20 transform scale-105' 
                      : 'bg-white text-slate-400 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                  }`}
                >
                  <span className="text-[10px] font-extrabold tracking-widest uppercase mb-1">SEM</span>
                  <span className={`text-3xl font-black ${isActive ? 'text-white' : 'currentColor'}`}>{semNum}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-extrabold text-[#1e1b4b] mb-6">Current Subjects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentSubjects.map((sub, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className={`h-32 bg-gradient-to-tr ${sub.bg} p-4 relative`}>
                  <span className="bg-white/90 text-xs font-extrabold px-2 py-1 rounded text-slate-800 shadow-sm backdrop-blur-sm inline-block uppercase tracking-wider">
                    {sub.tag}
                  </span>
                  <div className="absolute inset-0 bg-black/20 z-0"></div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-[#1e1b4b] mb-2">{sub.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mb-4 flex-1 line-clamp-2 leading-relaxed">
                    {sub.desc}
                  </p>
                  
                  <div className="flex gap-2 mb-6">
                    {sub.codes.map((code, cIdx) => (
                      <span key={cIdx} className="text-[10px] bg-gray-50 border border-gray-100 text-gray-600 font-bold px-2 py-1 rounded">
                        {code}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    {/* YAHAN FIX HUA HAI: Direct PDF open logic */}
                    <button 
                      onClick={() => {
                        if (sub.fullNotesPdf && !sub.fullNotesPdf.includes("PASTE_")) {
                          window.open(sub.fullNotesPdf, '_blank');
                        } else {
                          alert("The complete notes document for this subject is currently unavailable. Please check back later.");
                        }
                      }}
                      className="flex-1 bg-[#2a266b] text-white flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold hover:bg-indigo-800 transition-colors"
                    >
                      <FileText size={14} /> Full Notes
                    </button>
                    <button 
                      onClick={() => handleSubjectCardClick(sub.code, sub.title, 'papers')}
                      className="flex-1 bg-white border border-gray-200 text-slate-600 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors"
                    >
                      <Download size={14} /> Papers
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-extrabold text-[#1e1b4b]">Recent Previous Year Papers</h2>
              <span className="text-xs font-bold text-[#1e1b4b] cursor-pointer hover:text-indigo-600">View All</span>
            </div>
            
            <div className="space-y-4">
              {papers.map((paper, idx) => (
                <div key={idx} className="bg-white border border-gray-100 p-4 rounded-2xl flex items-center justify-between shadow-sm hover:border-indigo-100 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="bg-red-50 text-red-500 w-12 h-12 flex items-center justify-center rounded-xl">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1e1b4b] text-sm md:text-base group-hover:text-indigo-600 transition-colors">{paper.title}</h4>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{paper.desc}</p>
                    </div>
                  </div>
                  <button className="text-gray-300 group-hover:text-indigo-500 p-2">
                    <Download size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#2a266b] p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-2">Need Guidance?</h3>
                <p className="text-xs text-indigo-200 font-medium mb-5 leading-relaxed">
                  Connect with seniors and professors for complex topic clarifications.
                </p>
                <button className="bg-white text-[#1e1b4b] text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm hover:bg-gray-100 transition-colors">
                  Join Student Forum
                </button>
              </div>
              <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500 rounded-full blur-[50px] opacity-20"></div>
            </div>

            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
              <h3 className="text-sm font-bold text-[#1e1b4b] mb-4">Quick Links</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors text-sm font-medium">
                  <BookOpen size={18} /> Syllabus Tracker
                </li>
                <li className="flex items-center gap-3 text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors text-sm font-medium">
                  <FileText size={18} /> My Personal Notes
                </li>
                <li className="flex items-center gap-3 text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors text-sm font-medium">
                  <Calendar size={18} /> Exam Timetable
                </li>
                <li className="flex items-center gap-3 text-slate-500 hover:text-indigo-600 cursor-pointer transition-colors text-sm font-medium">
                  <LinkIcon size={18} /> External Resources
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-[#1e1b4b]">Course Progress</h3>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">68%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                <div className="bg-[#4ade80] h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <CheckCircle2 size={16} className="text-[#4ade80]" /> Internal Assessment 1
                </li>
                <li className="flex items-center gap-3 text-xs font-medium text-slate-600">
                  <CheckCircle2 size={16} className="text-[#4ade80]" /> Lab Assignments
                </li>
                <li className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <Circle size={16} className="text-gray-300" /> End Semester Project
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {selectedSem && !selectedSubject && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            
            <div className="p-6 pb-4 flex justify-between items-start border-b border-gray-50">
              <div>
                <h3 className="text-lg font-bold text-[#1e1b4b]">Semester {selectedSem} Subjects</h3>
                <p className="text-xs font-medium text-slate-500">Official RGPV Syllabus</p>
              </div>
              <button 
                onClick={() => setSelectedSem(null)}
                className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 space-y-2 max-h-[60vh] overflow-y-auto">
              {syllabusData[selectedSem]?.map((sub, i) => (
                <div 
                  key={i} 
                  onClick={() => {
                    setSelectedSubject(sub);
                    setModalMode('notes'); 
                  }}
                  className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:border-indigo-300 hover:shadow-md cursor-pointer transition-all group hover:bg-indigo-50/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-2 py-3 rounded-lg w-16 text-center">
                      {sub.code}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1e1b4b] group-hover:text-indigo-600 transition-colors line-clamp-1">{sub.name}</h4>
                      <p className="text-[10px] font-extrabold text-slate-400 mt-1 tracking-wider uppercase">View Notes</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-500 transition-colors shrink-0" />
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {selectedSubject && modalMode && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-300">
            
            <div className="bg-[#1e1b4b] p-6 text-white flex justify-between items-start relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500 rounded-full blur-[40px] opacity-30"></div>
              
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-center mb-4">
                  <button 
                    onClick={() => {
                      if (selectedSem) {
                        setSelectedSubject(null); 
                        setModalMode(null);
                      } else {
                        setSelectedSubject(null); 
                        setModalMode(null);
                      }
                    }}
                    className="flex items-center gap-1.5 text-indigo-200 hover:text-white text-xs font-bold transition-colors bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button 
                    onClick={() => { setSelectedSubject(null); setSelectedSem(null); setModalMode(null); }}
                    className="text-white/60 hover:text-white p-1 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-indigo-500/30 text-indigo-100 text-xs font-extrabold px-2.5 py-1 rounded-md border border-indigo-400/30">
                    {selectedSubject.code}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold line-clamp-1">{selectedSubject.name}</h3>
                    <p className="text-[10px] text-indigo-300 font-bold mt-1 uppercase tracking-wider">
                      {modalMode === 'notes' ? 'Unit Wise Notes' : 'Previous Year Papers'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-3">
              
              {modalMode === 'notes' && units.map((unit) => (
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
                  
                  <button 
                    onClick={() => handleDownloadNote(selectedSubject.code, unit)}
                    disabled={downloadingUnit === unit}
                    className="text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {downloadingUnit === unit ? (
                      <><Loader2 size={16} className="animate-spin" /> Fetching...</>
                    ) : (
                      <><DownloadCloud size={16} /> Get PDF</>
                    )}
                  </button>
                </div>
              ))}

              {modalMode === 'papers' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:border-purple-300 hover:shadow-md transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-50 text-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span> June Session
                        </h4>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Main / Supplementary Exam</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleDownloadPaper(dummyPaperLinks[selectedSubject.code]?.june, 'june')}
                      disabled={downloadingUnit === 'june'}
                      className="text-purple-600 bg-purple-50 hover:bg-purple-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {downloadingUnit === 'june' ? (
                        <><Loader2 size={16} className="animate-spin" /> Fetching...</>
                      ) : (
                        <><DownloadCloud size={16} /> Get Paper</>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:border-purple-300 hover:shadow-md transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-50 text-purple-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span> December Session
                        </h4>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Main Exam</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleDownloadPaper(dummyPaperLinks[selectedSubject.code]?.dec, 'dec')}
                      disabled={downloadingUnit === 'dec'}
                      className="text-purple-600 bg-purple-50 hover:bg-purple-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {downloadingUnit === 'dec' ? (
                        <><Loader2 size={16} className="animate-spin" /> Fetching...</>
                      ) : (
                        <><DownloadCloud size={16} /> Get Paper</>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}