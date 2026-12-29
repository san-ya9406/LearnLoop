"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Fake authentication delay for realistic feel during presentation
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to main dashboard
      // Ye line user ke login hote hi browser mein status save kar degi
  localStorage.setItem('isLoggedIn', 'true');
      router.push('/');
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex bg-white">
      
      {/* Left Side - Brand & Presentation (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-[#152042] relative flex-col justify-between p-12 overflow-hidden">
        <div className="relative z-10 flex items-center gap-3 text-white">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
            <BookOpen size={24} className="text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight">LearnLoop</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold text-white mb-6 leading-tight">
            Your Ultimate <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Academic Portal
            </span>
          </h1>
          <p className="text-indigo-200 text-lg font-medium max-w-md leading-relaxed">
            Access previous year papers, hand-written notes, and official RGPV syllabus all in one unified platform.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-indigo-200/60 text-sm font-bold">
          <span>© 2026 LearnLoop Platform</span>
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
          <span>B.Tech CSE Exclusive</span>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute right-[-10%] top-[-10%] w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute left-[-10%] bottom-[-10%] w-96 h-96 bg-purple-600 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute right-20 bottom-20 text-white/5">
          <GraduationCap size={300} />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md">
          
          {/* Mobile Header (Hidden on large screens) */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#1e1b4b] rounded-xl flex items-center justify-center">
              <BookOpen size={24} className="text-white" />
            </div>
            <span className="text-2xl font-extrabold text-[#1e1b4b] tracking-tight">LearnLoop</span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-[#1e1b4b] mb-2">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-slate-500 font-medium text-sm">
              {isLogin 
                ? 'Enter your credentials to access your dashboard.' 
                : 'Join the platform to access premium academic resources.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Name Field (Only for Signup) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Sanya Chaturvedi" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all font-bold text-slate-800 placeholder-gray-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="email" 
                  required
                  placeholder="you@college.edu" 
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all font-bold text-slate-800 placeholder-gray-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">Password</label>
                {isLogin && <span className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer">Forgot?</span>}
              </div>
              <div className="relative group">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all font-bold text-slate-800 placeholder-gray-400"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#1e1b4b] hover:bg-indigo-900 text-white font-bold text-sm py-4 rounded-2xl transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-indigo-900/20 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">Authenticating...</span>
              ) : (
                <span className="flex items-center gap-2">
                  {isLogin ? 'Sign In' : 'Create Account'} 
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm font-medium text-slate-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-indigo-600 font-extrabold hover:underline transition-all"
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>

        </div>
      </div>
      
    </div>
  );
}