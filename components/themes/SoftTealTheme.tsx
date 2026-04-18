
import React from 'react';
import { Upload, Leaf, ShieldCheck, Heart, ArrowUpCircle, File, CheckCircle2 } from 'lucide-react';

const SoftTealTheme: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F0FDFA] text-[#115E59] font-sans selection:bg-[#99F6E4] selection:text-[#115E59] pb-20">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-[#0D9488] p-2 rounded-2xl group-hover:rotate-12 transition-transform duration-500">
            <Leaf className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#115E59]">LauraLink <span className="text-[#0D9488]">Soft</span></h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold hover:text-[#0D9488] transition-colors">How it works</button>
          <button className="bg-white text-[#0D9488] px-6 py-2.5 rounded-[24px] text-sm font-bold shadow-sm hover:shadow-md border border-teal-100 transition-all hover:scale-105 active:scale-95">Get Started</button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-12 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Simple, Secure, <span className="text-[#0D9488]">Serene.</span></h2>
          <p className="text-lg text-teal-700/80 max-w-xl mx-auto leading-relaxed">
            Sending sensitive files shouldn't be stressful. We handle everything with care and transparency.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white border border-teal-100 rounded-[32px] p-10 shadow-[0_20px_50px_rgba(13,148,136,0.05)] hover:scale-[1.02] transition-transform duration-500">
          <div className="border-2 border-dashed border-teal-100 rounded-[24px] p-16 flex flex-col items-center justify-center bg-teal-50/30 hover:bg-teal-50/50 transition-colors cursor-pointer group">
            <div className="bg-[#0D9488] p-6 rounded-[24px] shadow-lg shadow-teal-500/20 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
              <Upload className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Ready to share something?</h3>
            <p className="text-sm text-teal-600 font-medium">Click to pick a file or drop it right here</p>
            <div className="mt-8 flex gap-6">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-teal-400">
                <ShieldCheck size={14} /> Encrypted
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-teal-400">
                <CheckCircle2 size={14} /> Verified
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-teal-400">Recently Handled</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Family_Photos.jpeg', size: '24 MB', icon: Heart },
                { name: 'Tax_Returns_2023.pdf', size: '1.2 MB', icon: ShieldCheck },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-[20px] bg-teal-50/20 border border-teal-50/50 hover:border-teal-200 transition-all cursor-default group">
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2.5 rounded-xl shadow-sm border border-teal-50 group-hover:scale-110 transition-transform">
                      <item.icon size={18} className="text-[#0D9488]" />
                    </div>
                    <div>
                      <div className="text-sm font-bold truncate max-w-[120px]">{item.name}</div>
                      <div className="text-[10px] font-bold text-teal-400">{item.size}</div>
                    </div>
                  </div>
                  <button className="text-[#0D9488] hover:bg-[#0D9488] hover:text-white p-2 rounded-full transition-all">
                    <ArrowUpCircle size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits Icons */}
        <div className="grid grid-cols-3 gap-8 pt-8 text-center">
          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-[#0D9488]">
              <ShieldCheck size={24} />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-400">Private</div>
          </div>
          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-[#0D9488]">
              <Heart size={24} />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-400">Kind</div>
          </div>
          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-[#0D9488]">
              <Leaf size={24} />
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-400">Efficient</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoftTealTheme;
