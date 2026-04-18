
import React from 'react';
import { Upload, Sparkles, Zap, Lock, Eye, Share2 } from 'lucide-react';

const GlassmorphismTheme: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0F172A] relative overflow-hidden flex flex-col items-center justify-center selection:bg-indigo-500/50">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"></div>
      
      {/* Navbar Overlay */}
      <nav className="fixed top-8 w-full max-w-lg px-6 flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full py-3 z-20 shadow-2xl">
        <div className="flex items-center gap-2 px-4">
          <Sparkles className="text-indigo-400" size={20} />
          <span className="font-bold text-white tracking-wide">LauraLink <span className="text-indigo-400">Glass</span></span>
        </div>
        <div className="flex gap-2 pr-2">
          <button className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-all border border-white/10">Sign In</button>
        </div>
      </nav>

      <div className="relative z-10 w-full max-w-2xl px-6 py-20 flex flex-col items-center space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Ethereal <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">File Sharing</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Experience the future of secure communication. Lightweight, private, and strikingly beautiful.
          </p>
        </div>

        {/* Upload Card */}
        <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 md:p-12 shadow-2xl transform hover:scale-[1.01] transition-transform duration-500">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-full h-64 rounded-2xl flex flex-col items-center justify-center border border-white/20 group cursor-pointer relative overflow-hidden">
            {/* Glossy overlay effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-full border border-white/30 shadow-2xl group-hover:scale-110 transition-transform duration-500">
              <Upload className="text-white" size={40} />
            </div>
            
            <p className="text-white font-bold text-xl mt-6 tracking-wide drop-shadow-sm">Drop your magic here</p>
            <p className="text-indigo-100/60 text-sm mt-2 font-medium">Click to select files from your universe</p>
            
            {/* Animated particles mockup */}
            <div className="absolute bottom-4 left-4 h-2 w-2 rounded-full bg-white/20 animate-ping"></div>
            <div className="absolute top-12 right-12 h-1 w-1 rounded-full bg-white/30 animate-pulse"></div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all cursor-default">
              <div className="text-indigo-400 group-hover:scale-110 transition-transform"><Zap size={20} /></div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Instant</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all cursor-default">
              <div className="text-purple-400 group-hover:scale-110 transition-transform"><Lock size={20} /></div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Secret</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center gap-2 group hover:bg-white/10 transition-all cursor-default">
              <div className="text-pink-400 group-hover:scale-110 transition-transform"><Share2 size={20} /></div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Limitless</span>
            </div>
          </div>
        </div>

        {/* Floating Mini Player for Status */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-xl">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
          <p className="text-sm text-slate-300 font-medium">Ready for transmission. <span className="text-indigo-400">Secure link</span> is just one click away.</p>
          <div className="h-8 w-px bg-white/10"></div>
          <div className="flex items-center -space-x-2">
            <div className="h-8 w-8 rounded-full border-2 border-[#0F172A] bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">E2E</div>
            <div className="h-8 w-8 rounded-full border-2 border-[#0F172A] bg-purple-500 flex items-center justify-center text-[10px] text-white font-bold">AES</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassmorphismTheme;
