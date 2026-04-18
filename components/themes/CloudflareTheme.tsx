
import React from 'react';
import { Upload, Cloud, Shield, Link, FileText, Globe, MoreVertical } from 'lucide-react';

const CloudflareTheme: React.FC = () => {
  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#052237] font-sans selection:bg-[#F38020] selection:text-white pb-10">
      {/* Header */}
      <header className="bg-white border-b border-[#E2E8F0] px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#F38020] p-1.5 rounded-md">
            <Cloud className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">LauraLink <span className="text-[#F38020]">Core</span></h1>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <button className="text-[#F38020] border-b-2 border-[#F38020] py-4">Dashboard</button>
          <button className="text-[#64748B] hover:text-[#052237] py-4 transition-colors">Files</button>
          <button className="text-[#64748B] hover:text-[#052237] py-4 transition-colors">Security</button>
          <div className="h-6 w-px bg-slate-200"></div>
          <button className="bg-[#052237] text-white px-4 py-1.5 rounded-[6px] hover:bg-[#0a3554] transition-colors">Profile</button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Upload Area */}
          <section className="bg-white border border-[#E2E8F0] rounded-[6px] p-8 shadow-[0_1px_3px_0_rgba(0,0,0,0.1)] transition-transform hover:shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Upload size={18} className="text-[#F38020]" />
                Upload Asset
              </h2>
              <span className="text-xs text-[#64748B]">Cloudflare Global Edge Network</span>
            </div>
            
            <div className="border-2 border-dashed border-[#E2E8F0] rounded-[6px] p-12 flex flex-col items-center justify-center bg-[#FAFAFA] hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 border border-slate-100 group-hover:scale-110 transition-transform">
                <Upload size={32} className="text-[#F38020]" />
              </div>
              <p className="text-sm font-medium text-slate-700">Drag and drop files here, or click to browse</p>
              <p className="text-xs text-[#64748B] mt-2">Maximum file size: 500 MB</p>
            </div>
          </section>

          {/* Recent Files Table */}
          <section className="bg-white border border-[#E2E8F0] rounded-[6px] shadow-[0_1px_3px_0_rgba(0,0,0,0.1)] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex justify-between items-center bg-[#FAFAFA]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#64748B]">Recent Files</h3>
              <button className="text-[#F38020] text-sm font-medium hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">File Name</th>
                    <th className="px-6 py-3 font-semibold">Size</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Shared</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {[
                    { name: 'backup_database_2024.sql', size: '124.5 MB', status: 'Encrypted', shared: true },
                    { name: 'project_assets.zip', size: '45.2 MB', status: 'Secure', shared: false },
                    { name: 'api_documentation.pdf', size: '2.1 MB', status: 'Secure', shared: true },
                  ].map((file, i) => (
                    <tr key={i} className="hover:bg-[#F8FAFC] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <FileText size={18} className="text-slate-400 group-hover:text-[#F38020]" />
                          <span className="font-medium text-[#052237]">{file.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-mono">{file.size}</td>
                      <td className="px-6 py-4">
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xs font-semibold border border-emerald-100 uppercase">
                          {file.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{file.shared ? <Globe size={16} className="text-[#F38020]" /> : '-'}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 hover:bg-slate-200 rounded transition-colors text-slate-400">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-[#052237] text-white rounded-[6px] p-6 shadow-lg">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#F38020] mb-4">Network Status</h4>
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#F38020] h-3 w-3 rounded-full animate-pulse shadow-[0_0_8px_#F38020]"></div>
              <span className="text-sm font-medium">All Edge Locations Operational</span>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400">Latency</span>
                <span>12ms</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-slate-400">Uptime</span>
                <span>99.99%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Threats Blocked</span>
                <span>1,429 today</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-6 shadow-sm">
            <h4 className="text-sm font-bold text-[#052237] mb-4 flex items-center gap-2">
              <Shield size={16} className="text-[#F38020]" />
              Privacy Features
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-slate-600">
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F38020]"></div>
                End-to-end AES-256 Encryption
              </li>
              <li className="flex gap-3 text-sm text-slate-600">
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F38020]"></div>
                Automatic Link Expiration
              </li>
              <li className="flex gap-3 text-sm text-slate-600">
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F38020]"></div>
                Zero-Knowledge Storage
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudflareTheme;
