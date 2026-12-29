"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, BookOpen, MapPin, LogOut, Save, Loader2, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Fake Update Profile Function
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Profile updated successfully!");
    }, 1000);
  };

  // Logout Function (Redirects to Login Page & Clears Auth)
  const handleLogout = () => {
    setIsLoggingOut(true);
    // Yahan hum browser ki memory se user ka status hata rahe hain
    localStorage.removeItem('isLoggedIn'); 
    setTimeout(() => {
      router.push('/login');
    }, 800);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen w-full pb-12">
      <div className="p-6 md:p-8 max-w-4xl mx-auto w-full">
        
        <div className="mb-8 mt-4">
          <h1 className="text-3xl font-extrabold text-[#1e1b4b] mb-2">My Profile</h1>
          <p className="text-slate-500 font-medium text-sm">
            Manage your personal information, academic details, and account settings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column: Avatar & Quick Stats */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-[#1e1b4b] text-white flex items-center justify-center text-3xl font-extrabold shadow-lg mb-4 ring-4 ring-indigo-50">
                S
              </div>
              <h2 className="text-xl font-extrabold text-[#1e1b4b]">Sanya Chaturvedi</h2>
              <p className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mt-2 uppercase tracking-wider">
                Student
              </p>
              
              <div className="w-full h-[1px] bg-gray-100 my-6"></div>
              
              <div className="w-full space-y-4 text-left">
                <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                  <BookOpen size={16} className="text-indigo-400" /> B.Tech CSE (6th Sem)
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                  <MapPin size={16} className="text-indigo-400" /> Rewa, Madhya Pradesh
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                  <ShieldCheck size={16} className="text-green-500" /> Account Verified
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold text-sm py-4 rounded-2xl transition-all flex items-center justify-center gap-2 border border-red-100 disabled:opacity-70 shadow-sm"
            >
              {isLoggingOut ? (
                <><Loader2 size={18} className="animate-spin" /> Logging out...</>
              ) : (
                <><LogOut size={18} /> Log Out Securely</>
              )}
            </button>
          </div>

          {/* Right Column: Editable Form */}
          <div className="md:col-span-2">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-extrabold text-[#1e1b4b] mb-6 border-b border-gray-100 pb-4">Personal Details</h3>
              
              <form onSubmit={handleSave} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Full Name</label>
                    <div className="relative group">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="text" defaultValue="Sanya Chaturvedi" className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-bold text-slate-800" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                    <div className="relative group">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" defaultValue="sanya.c@college.edu" disabled className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-100 border border-gray-200 text-sm font-bold text-slate-500 cursor-not-allowed" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">University / College</label>
                    <input type="text" defaultValue="Jawaharlal Nehru College of Technology" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-bold text-slate-800" />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Enrollment Number</label>
                    <input type="text" defaultValue="0306CS231091" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-bold text-slate-800" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Branch</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-bold text-slate-800">
                      <option>Computer Science & Engineering</option>
                      <option>Information Technology</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Current Semester</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 font-bold text-slate-800">
                      <option>1st Semester</option>
                      <option>2nd Semester</option>
                      <option>3rd Semester</option>
                      <option>4th Semester</option>
                      <option>5th Semester</option>
                      <option>6th Semester</option>
                      <option>7th Semester</option>
                      <option>8th Semester</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-6">
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="bg-[#1e1b4b] hover:bg-indigo-900 text-white font-bold text-sm px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-70 ml-auto"
                  >
                    {isSaving ? (
                      <><Loader2 size={16} className="animate-spin" /> Saving Changes...</>
                    ) : (
                      <><Save size={16} /> Save Profile</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}