
import React from 'react';
import { Upload, ArrowRight, X, Menu, FileCode, Archive } from 'lucide-react';

const BrutalismTheme: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FDE047] text-black font-black selection:bg-black selection:text-[#FDE047]">
      {/* Header */}
      <nav className="border-b-[4px] border-black bg-white flex justify-between items-center px-6 py-4">
        <div className="text-4xl uppercase tracking-tighter">LAURA LINK</div>
        <div className="hidden md:flex gap-8 text-xl uppercase italic">
          <a href="#" className="hover:underline">Files</a>
          <a href="#" className="hover:underline">Share</a>
          <a href="#" className="hover:underline">Pricing</a>
        </div>
        <button className="bg-black text-white px-6 py-3 border-[3px] border-black shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000] transition-all uppercase">
          Login
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <h2 className="text-7xl md:text-9xl leading-[0.8] uppercase">SHARE<br/>YOUR<br/>STUFF.</h2>
            <p className="text-2xl font-bold max-w-sm leading-tight border-l-[6px] border-black pl-6">
              NO ADS. NO TRACKING. NO BULLSHIT. JUST FILES FROM A TO B.
            </p>
            <div className="flex gap-4">
              <button className="bg-black text-[#FDE047] px-8 py-6 text-2xl uppercase border-[4px] border-black shadow-[8px_8px_0px_#000] flex items-center gap-3 active:shadow-none active:translate-x-[8px] active:translate-y-[8px] transition-all">
                GET STARTED <ArrowRight size={32} />
              </button>
            </div>
          </div>

          <div className="space-y-8">
            {/* Upload Area */}
            <div className="bg-white border-[4px] border-black p-1 shadow-[12px_12px_0px_#000]">
              <div className="bg-[#7C3AED] text-white p-4 border-b-[4px] border-black flex justify-between items-center">
                <span className="uppercase text-xl">Uploader_v2.exe</span>
                <div className="flex gap-2">
                  <div className="w-4 h-4 bg-white border-[2px] border-black"></div>
                  <div className="w-4 h-4 bg-white border-[2px] border-black flex items-center justify-center"><X size={12} className="text-black" /></div>
                </div>
              </div>
              <div className="p-12 border-dashed border-[4px] border-black m-4 bg-[#FDE047]/20 flex flex-col items-center justify-center hover:bg-[#FDE047]/40 transition-colors cursor-pointer">
                <Upload size={64} strokeWidth={4} className="mb-6" />
                <span className="text-3xl text-center uppercase">DROP IT HERE</span>
              </div>
              <div className="p-4 bg-black text-white text-center uppercase tracking-widest">
                MAX: 5GB / ENCRYPTED: YES
              </div>
            </div>

            {/* List */}
            <div className="space-y-4">
              {[
                { name: 'SECRET_PLANS.ZIP', size: '200MB', icon: Archive },
                { name: 'LEGACY_CODE.JS', size: '4KB', icon: FileCode },
              ].map((item, i) => (
                <div key={i} className="bg-white border-[4px] border-black p-4 flex justify-between items-center shadow-[6px_6px_0px_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0px_#000] transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <item.icon size={24} strokeWidth={3} />
                    <span className="text-xl uppercase">{item.name}</span>
                  </div>
                  <span className="text-xl italic">{item.size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrutalismTheme;
