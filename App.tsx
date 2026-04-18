
import React, { useState } from 'react';
import { ThemeSession } from './types';
import CloudflareTheme from './components/themes/CloudflareTheme';
import GlassmorphismTheme from './components/themes/GlassmorphismTheme';
import CyberTheme from './components/themes/CyberTheme';
import BrutalismTheme from './components/themes/BrutalismTheme';
import SoftTealTheme from './components/themes/SoftTealTheme';
import { LayoutDashboard, Layers, ShieldCheck, Square, Leaf } from 'lucide-react';

const App: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<ThemeSession>(ThemeSession.CLOUDFLARE);

  const renderTheme = () => {
    switch (activeTheme) {
      case ThemeSession.CLOUDFLARE:
        return <CloudflareTheme />;
      case ThemeSession.GLASSMORPHISM:
        return <GlassmorphismTheme />;
      case ThemeSession.CYBER:
        return <CyberTheme />;
      case ThemeSession.BRUTALISM:
        return <BrutalismTheme />;
      case ThemeSession.SOFT_TEAL:
        return <SoftTealTheme />;
      default:
        return <CloudflareTheme />;
    }
  };

  const navItems = [
    { id: ThemeSession.CLOUDFLARE, icon: LayoutDashboard },
    { id: ThemeSession.GLASSMORPHISM, icon: Layers },
    { id: ThemeSession.CYBER, icon: ShieldCheck },
    { id: ThemeSession.BRUTALISM, icon: Square },
    { id: ThemeSession.SOFT_TEAL, icon: Leaf },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Universal Theme Switcher Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full px-4 py-2 shadow-xl flex gap-2 sm:gap-4 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTheme === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTheme(item.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                isActive 
                ? 'bg-slate-900 text-white scale-105 shadow-md' 
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <Icon size={18} />
              <span className="hidden md:inline text-sm font-medium">{item.id}</span>
            </button>
          );
        })}
      </nav>

      <main className="flex-1">
        {renderTheme()}
      </main>

      <footer className="py-8 text-center text-slate-400 text-xs mb-20">
        LauraLink V1 UI Concepts &bull; Built for Performance & Security
      </footer>
    </div>
  );
};

export default App;
