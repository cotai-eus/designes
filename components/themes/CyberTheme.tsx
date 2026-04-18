
import React from 'react';
import { Terminal, ShieldAlert, Cpu, Lock, Activity, Hash, RefreshCcw } from 'lucide-react';

const CyberTheme: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0F172A] font-mono text-[#00FF41] selection:bg-[#00FF41] selection:text-[#0F172A]">
      {/* Background scanline effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
      
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        {/* Terminal Header */}
        <div className="border border-[#00FF41]/20 bg-[#1E293B]/50 p-4 flex justify-between items-center shadow-[0_0_15px_rgba(0,255,65,0.1)]">
          <div className="flex items-center gap-3">
            <Terminal size={20} className="animate-pulse" />
            <h1 className="text-lg font-bold tracking-[0.2em] uppercase">LauraLink.v1.0.4_Encrypted</h1>
          </div>
          <div className="flex items-center gap-6 text-[10px] text-slate-400">
            <span className="flex items-center gap-1"><Activity size={12} className="text-[#00FF41]" /> SYSTEM_ONLINE</span>
            <span className="flex items-center gap-1"><Cpu size={12} className="text-[#00D1FF]" /> LOAD: 0.04%</span>
            <span className="text-[#00D1FF]">CID: 9481-22-LX</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Dropzone Area */}
          <div className="lg:col-span-3 space-y-6">
            <div className="relative group overflow-hidden">
              {/* Animated Scan Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00FF41] opacity-50 shadow-[0_0_10px_#00FF41] animate-[scan_4s_linear_infinite]"></div>
              
              <div className="border-2 border-double border-[#00FF41]/40 bg-black/40 p-12 flex flex-col items-center justify-center text-center group-hover:border-[#00FF41] transition-all cursor-crosshair">
                <div className="mb-6 border border-[#00FF41]/30 p-4 bg-[#00FF41]/5 shadow-[inset_0_0_10px_rgba(0,255,65,0.1)]">
                  <ShieldAlert size={40} className="text-[#00FF41]" />
                </div>
                <h2 className="text-xl mb-2 tracking-tighter">[ UPLOAD_PROTOCOL_INITIATED ]</h2>
                <p className="text-xs text-[#00FF41]/60 mb-8 max-w-sm">Feed raw data into the portal for cryptographic sealing and decentralized distribution.</p>
                <button className="bg-[#00FF41] text-[#0F172A] px-8 py-2 text-xs font-black uppercase hover:bg-white hover:shadow-[0_0_20px_#00FF41] transition-all">Execute Transfer</button>
              </div>
            </div>

            {/* Active Data Streams */}
            <div className="bg-[#1E293B]/30 border border-slate-800 p-6 space-y-4">
              <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-500 mb-2">
                <span>Active Data Streams</span>
                <span className="text-[#00FF41]">Live</span>
              </div>
              
              {[
                { id: '82f1-9k21', size: '1.2GB', type: 'bin', progress: 100 },
                { id: 'x901-p00k', size: '4.5MB', type: 'enc', progress: 45 },
                { id: 'q281-llp9', size: '0.9KB', type: 'sys', progress: 12 },
              ].map((item, i) => (
                <div key={i} className="flex flex-col gap-2 p-3 bg-black/40 border border-[#00D1FF]/10 hover:border-[#00D1FF]/40 transition-colors">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <Hash size={14} className="text-[#00D1FF]" />
                      <span className="text-xs">ID_{item.id}</span>
                      <span className="text-[10px] bg-[#00D1FF]/10 text-[#00D1FF] px-1">{item.type}</span>
                    </div>
                    <span className="text-[10px] text-[#00FF41]">{item.progress}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 w-full">
                    <div className="h-full bg-gradient-to-r from-transparent to-[#00D1FF]" style={{ width: `${item.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Tools */}
          <div className="space-y-6">
            <div className="border border-[#00D1FF]/20 bg-[#1E293B]/20 p-4 space-y-4">
              <h3 className="text-xs font-bold flex items-center gap-2 text-[#00D1FF]">
                <Lock size={14} /> SECURITY_VAULT
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">ENCRYPTION:</span>
                  <span>AES-GCM-256</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">PROTOCOL:</span>
                  <span>ZERO-LEAK-V3</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-500">HASH:</span>
                  <span>SHA-512/256</span>
                </div>
              </div>
              <button className="w-full border border-[#00D1FF]/40 py-2 text-[10px] hover:bg-[#00D1FF]/10 transition-colors flex items-center justify-center gap-2">
                <RefreshCcw size={12} /> CYCLE_KEYS
              </button>
            </div>

            <div className="bg-red-500/5 border border-red-500/20 p-4">
              <h4 className="text-[10px] text-red-400 font-bold mb-2">ANOMALY_DETECTION</h4>
              <p className="text-[9px] text-slate-500 leading-relaxed">No intrusion attempts detected in current cycle. Peripheral firewall active and logging.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(280px); }
        }
      `}</style>
    </div>
  );
};

export default CyberTheme;
