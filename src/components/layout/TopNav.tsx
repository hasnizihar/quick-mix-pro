import React, { useState } from 'react';
import { Home, Settings2, BarChart3, Info, RotateCcw, Menu, X } from 'lucide-react';

interface TopNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  designStep?: number;
  onSetStep?: (step: number) => void;
  onReset?: () => void;
}

export default function TopNav({ currentPage, onNavigate, designStep, onSetStep, onReset }: TopNavProps) {
  const isDesignPage = currentPage === 'design';
  const isResultView = designStep === 6;
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const navStep = (step: number) => {
    onSetStep?.(step);
    setMobileOpen(false);
  };

  return (
    <nav className="glass-nav sticky top-0 z-50 px-4 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => nav('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
        >
          <img src="/assets/img/logo.png" alt="QuickMix Pro" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg" />
          <div className="hidden sm:block">
            <span className="font-extrabold text-white tracking-tight text-base">QuickMix</span>
            <span className="font-extrabold text-sky-400 tracking-tight text-base"> Pro</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-0.5 glass-subtle p-1">
          <NavBtn active={currentPage === 'home'} onClick={() => nav('home')} icon={<Home className="w-3.5 h-3.5" />} label="Home" />
          <NavBtn
            active={isDesignPage && !isResultView}
            onClick={() => isDesignPage && onSetStep ? navStep(1) : nav('design')}
            icon={<Settings2 className="w-3.5 h-3.5" />}
            label="Designer"
          />
          {isDesignPage && (
            <NavBtn active={isResultView} onClick={() => navStep(6)} icon={<BarChart3 className="w-3.5 h-3.5" />} label="Results" />
          )}
          <NavBtn active={currentPage === 'about'} onClick={() => nav('about')} icon={<Info className="w-3.5 h-3.5" />} label="About" />
        </div>



        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl glass-subtle text-slate-300"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mt-2 pb-3 border-t border-white/5 pt-3 space-y-1 animate-in">
          <MobileNavBtn active={currentPage === 'home'} onClick={() => nav('home')} icon={<Home className="w-4 h-4" />} label="Home" />
          <MobileNavBtn
            active={isDesignPage && !isResultView}
            onClick={() => isDesignPage && onSetStep ? navStep(1) : nav('design')}
            icon={<Settings2 className="w-4 h-4" />}
            label="Designer"
          />
          {isDesignPage && (
            <MobileNavBtn active={isResultView} onClick={() => navStep(6)} icon={<BarChart3 className="w-4 h-4" />} label="Results" />
          )}
          <MobileNavBtn active={currentPage === 'about'} onClick={() => nav('about')} icon={<Info className="w-4 h-4" />} label="About" />

          {isDesignPage && onReset && (
            <button onClick={() => { onReset(); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-rose-400 hover:bg-rose-500/5 transition-all">
              <RotateCcw className="w-4 h-4" />
              Reset Design
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

function NavBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${active
          ? 'bg-white/10 text-white shadow-sm shadow-black/20'
          : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
        }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function MobileNavBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${active
          ? 'bg-white/10 text-white'
          : 'text-slate-400 hover:bg-white/5 hover:text-white'
        }`}
    >
      {icon}
      {label}
    </button>
  );
}
