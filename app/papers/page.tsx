"use client"
import { useState, useEffect } from 'react';
import { FileText, Search, Download, Loader2, AlertCircle } from 'lucide-react';

// RGPV CSE Syllabus Data for cascading dropdowns
const syllabusData: Record<string, { code: string; name: string }[]> = {
  "1": [ { code: "BT-101", name: "Engineering Chemistry" }, { code: "BT-202", name: "Mathematics-II" }, { code: "BT-103", name: "English for Communication" }, { code: "BT-104", name: "BEEE" }, { code: "BT-105", name: "Engineering Graphics" } ],
  "2": [ { code: "BT-201", name: "Engineering Physics" }, { code: "BT-102", name: "Mathematics-I" }, { code: "BT-203", name: "Basic Mechanical Engg" }, { code: "BT-204", name: "Basic Civil Engg" }, { code: "BT-205", name: "Basic Computer Engg" } ],
  "3": [ { code: "ES-301", name: "Energy & Environmental Engg" }, { code: "CS-302", name: "Discrete Structure" }, { code: "CS-303", name: "Data Structure" }, { code: "CS-304", name: "Digital Systems" }, { code: "CS-305", name: "OOP Methodology" } ],
  "4": [ { code: "BT-401", name: "Mathematics-III" }, { code: "CS-402", name: "Analysis Design of Algorithm" }, { code: "CS-403", name: "Software Engineering" }, { code: "CS-404", name: "Computer Org. & Arch." }, { code: "CS-405", name: "Operating Systems" } ],
  "5": [ { code: "CS-501", name: "Theory of Computation" }, { code: "CS-502", name: "Database Management Systems" }, { code: "CS-503", name: "Data Analytics" }, { code: "CS-504", name: "Cyber Security" } ],
  "6": [ { code: "CS-601", name: "Machine Learning" }, { code: "CS-602", name: "Computer Networks" }, { code: "CS-603", name: "Compiler Design" }, { code: "CS-604", name: "Project Management" } ],
  "7": [ { code: "CS-701", name: "Software Architectures" }, { code: "CS-702", name: "Artificial Intelligence" }, { code: "CS-703", name: "Cloud Computing" } ],
  "8": [ { code: "CS-801", name: "Internet of Things" }, { code: "CS-802", name: "Data Mining" }, { code: "CS-803", name: "Information Security" } ]
};

const years = ["2026", "2025", "2024", "2023", "2022", "2021"];
const sessions = ["June (Main/Supple)", "December (Main/Supple)"];

// =========================================================================
// 🚨 YAHAN PASTE KARNI HAI APNI LINKS 🚨
// =========================================================================
const paperLinks: Record<string, string> = {

  // SEMESTER 1
  "BT-101": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-101-engineering-chemistry-dec-2025.pdf",
  "BT-102": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-102-mathematics-1-dec-2025.pdf",
  "BT-103": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-103-english-for-communication-dec-2025.pdf",
  "BT-104": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-104-basic-electrical-and-electronics-engineering-dec-2025.pdf",
  "BT-105": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-105-engineering-graphics-dec-2025.pdf",

  // SEMESTER 2
  "BT-201": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-201-engineering-physics-dec-2025.pdf",
  "BT-202": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-202-mathematics-2-dec-2025.pdf",
  "BT-203": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-203-basic-mechanical-engineering-dec-2025.pdf",
  "BT-204": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-204-basic-civil-engineering-&-mechanics-dec-2025.pdf",
  "BT-205": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/bt-205-basic-computer-engineering-dec-2025.pdf",

  // SEMESTER 3
  "ES-301": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/btech-301-energy-and-environmental-engineering-dec-2025.pdf",
  "CS-302": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-ct-co-it-ci-csit-302-discrete-structure-dec-2024.pdf",
  "CS-303": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/ad-ai-al-cd-cy-io-is-sd-cs-ra-303-data-structure-and-algorithms-dec-2025.pdf",
  "CS-304": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-cy-csit-304-digital-system-digital-circuits-and-system-dec-2025.pdf",
  "CS-305": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/ad-ai-al-cd-cs-cy-is-sd-305-object-oriented-programming-and-methodology-dec-2025.pdf",

  // SEMESTER 4
  "BT-401": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/ad-ag-at-ci-cs-ct-co-ee-ex-ft-it-mi-mm-bt-401-mathematics-3-jun-2022.pdf",
  "CS-402": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-sd-402-analysis-design-of-algorithm-jun-2025.pdf",
  "CS-403": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/al-cd-cs-ct-co-sd-403-software-engineering-jun-2025.pdf",
  "CS-404": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/al-csit-cs-ct-co-io-is-404-computer-organization-and-architecture-jun-2025.pdf",
  "CS-405": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/ad-cd-cs-sd-405-operating-systems-jun-2025.pdf",

  // SEMESTER 5
  "CS-501": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-501-theory-of-computation-dec-2025.pdf",
  "CS-502": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-502-database-management-systems-dec-2025.pdf",
  "CS-503": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-503-c-cyber-security-dec-2025.pdf",
  "CS-504": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-504-internet-and-web-technology-dec-2025.pdf",

  // SEMESTER 6
  "CS-601": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-601-machine-learning-jun-2025.pdf",
  "CS-602": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cd-cs-602-computer-networks-jun-2025.pdf",
  "CS-603": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-sd-603-c-compiler-design-jun-2025.pdf",
  "CS-604": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-604-b-project-management-jun-2025.pdf",

  // SEMESTER 7
  "CS-701": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-701-software-architectures-dec-2025.pdf",
  "CS-702": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-702-b-deep-and-reinforcement-learning-jun-2025.pdf",
  "CS-703": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cd-cs-703-data-mining-and-warehousing-dec-2025.pdf",

  // SEMESTER 8
  "CS-801": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/cs-801-internet-of-things-may-2026.pdf",
  "CS-802": "https://ucpblltxrsauuqpqsqsu.supabase.co/storage/v1/object/public/rgpv-files/notes/syllabus/papers/ai-cs-802-b-cloud-computing-may-2026.pdf",
  "CS-803": "PASTE_CS803_URL_HERE"
};
// =========================================================================
type PaperResult = { id: string; subjectName: string; subjectCode: string; year: string; session: string; size: string; url: string; };

export default function PapersPage() {
  const [selectedSem, setSelectedSem] = useState<string>("");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedSession, setSelectedSession] = useState<string>("");

  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<PaperResult[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSubject("");
  }, [selectedSem]);

  const handleSearch = () => {
    if (!selectedSem || !selectedSubject) {
      alert("Please select at least a Semester and a Subject to search.");
      return;
    }

    setIsSearching(true);
    setHasSearched(false);

    setTimeout(() => {
      const subDetails = syllabusData[selectedSem].find(s => s.code === selectedSubject);
      const subjectName = subDetails?.name || "";
      
      const mockResults: PaperResult[] = [];
      const currentYear = selectedYear || "2025";
      const currentSession = selectedSession || "Main Examination";

      // Ye line automatically check karegi ki user ne jo subject select kiya hai, 
      // uski link tune upar wale 'paperLinks' box mein daali hai ya nahi.
      const actualPdfUrl = paperLinks[selectedSubject];

      mockResults.push({
        id: `${selectedSubject}-Complete`,
        subjectName: subjectName,
        subjectCode: selectedSubject,
        year: currentYear,
        session: currentSession,
        size: "2.8 MB",
        url: actualPdfUrl || "NOT_FOUND" 
      });

      setResults(mockResults);
      setIsSearching(false);
      setHasSearched(true);
    }, 800);
  };

  const handleDownload = (id: string, url: string) => {
    // Agar link nahi mili, toh app crash hone ki jagah ye professional message aayega
    if (url === "NOT_FOUND" || !url) {
      alert("The paper for this specific subject is currently being digitized. Please check the available subjects for the demo.");
      return;
    }
    
    setDownloadingId(id);
    setTimeout(() => {
      window.open(url, '_blank');
      setDownloadingId(null);
    }, 600);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen w-full pb-12">
      <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
        
        <div className="mb-8 mt-4">
          <h1 className="text-3xl font-extrabold text-[#1e1b4b] mb-2">Examination Archive</h1>
          <p className="text-slate-500 font-medium text-sm max-w-2xl">
            Search and download previous year university question papers. Filter by semester, specific subject, academic year, and examination session.
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            
            <div>
              <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">1. Semester <span className="text-red-500">*</span></label>
              <select 
                value={selectedSem}
                onChange={(e) => setSelectedSem(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all cursor-pointer"
              >
                <option value="">Select Semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num.toString()}>Semester {num}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">2. Subject <span className="text-red-500">*</span></label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                disabled={!selectedSem}
                className="w-full bg-gray-50 border border-gray-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <option value="">{selectedSem ? "Select Subject" : "Choose Sem First"}</option>
                {selectedSem && syllabusData[selectedSem]?.map((sub) => (
                  <option key={sub.code} value={sub.code}>{sub.code} - {sub.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">3. Exam Year (Optional)</label>
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all cursor-pointer"
              >
                <option value="">All Years</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-wider mb-2">4. Session (Optional)</label>
              <select 
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all cursor-pointer"
              >
                <option value="">All Sessions</option>
                {sessions.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

          </div>

          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className="w-full bg-[#1e1b4b] hover:bg-indigo-900 text-white font-bold text-sm py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-70"
          >
            {isSearching ? (
              <><Loader2 size={18} className="animate-spin" /> Locating Papers in Database...</>
            ) : (
              <><Search size={18} /> Search Papers</>
            )}
          </button>
        </div>

        {hasSearched && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-extrabold text-[#1e1b4b] mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> 
              Search Results ({results.length})
            </h2>
            
            {results.length > 0 ? (
              <div className="space-y-4">
                {results.map((paper) => (
                  <div key={paper.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                    
                    <div className="flex items-start md:items-center gap-5">
                      <div className="bg-indigo-50 text-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                        <FileText size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1.5">
                          <h3 className="text-lg font-extrabold text-[#1e1b4b]">{paper.subjectName}</h3>
                          <span className="bg-gray-100 text-gray-600 border border-gray-200 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wider">
                            {paper.subjectCode}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                          <span className="text-indigo-600">{paper.year}</span> • {paper.session} 
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleDownload(paper.id, paper.url)}
                      disabled={downloadingId === paper.id}
                      className="flex items-center justify-center gap-2 bg-indigo-50 text-indigo-700 font-bold text-sm hover:bg-indigo-600 hover:text-white px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto shadow-sm"
                    >
                      {downloadingId === paper.id ? (
                        <><Loader2 size={16} className="animate-spin" /> Fetching...</>
                      ) : (
                        <><Download size={16} /> Get PDF</>
                      )}
                    </button>

                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm text-center">
                <AlertCircle size={40} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-[#1e1b4b] mb-2">No Papers Found</h3>
                <p className="text-sm text-slate-500">We couldn't find any papers matching your specific criteria. Try changing the Year or Session.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}