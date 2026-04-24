import React from 'react';
import { Home, Settings2, BarChart3, Info, RotateCcw } from 'lucide-react';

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

  const nav = (page: string) => {
    onNavigate(page);
  };

  const navStep = (step: number) => {
    onSetStep?.(step);
  };

  return (
    <>
      <nav className="glass-nav sticky top-0 z-50 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => nav('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
          >
            <img src="/assets/img/logo.png" alt="QuickMix Pro" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg" />
            <div className="flex sm:block items-center">
              <span className="font-extrabold text-white tracking-tight text-base">QuickMix</span>
              <span className="font-extrabold text-sky-400 tracking-tight text-base ml-1 sm:ml-0"> Pro</span>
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

            {/* Desktop Reset Button */}
            {isDesignPage && onReset && (
              <div className="w-px h-4 bg-white/10 mx-2" />
            )}
            {isDesignPage && onReset && (
              <button 
                onClick={onReset} 
                className="flex flex-row items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Fixed Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-white/5 px-2 py-2 pb-safe bg-slate-950/80 backdrop-blur-xl">
        <div className="flex justify-around items-center">
          <MobileTabBtn active={currentPage === 'home'} onClick={() => nav('home')} icon={<Home className="w-5 h-5 mb-1" />} label="Home" />
          <MobileTabBtn
            active={isDesignPage && !isResultView}
            onClick={() => isDesignPage && onSetStep ? navStep(1) : nav('design')}
            icon={<Settings2 className="w-5 h-5 mb-1" />}
            label="Designer"
          />
          {isDesignPage && (
            <MobileTabBtn active={isResultView} onClick={() => navStep(6)} icon={<BarChart3 className="w-5 h-5 mb-1" />} label="Results" />
          )}
          <MobileTabBtn active={currentPage === 'about'} onClick={() => nav('about')} icon={<Info className="w-5 h-5 mb-1" />} label="About" />

          {isDesignPage && onReset && (
             <button onClick={onReset} className="flex flex-col flex-1 items-center justify-center py-1 px-0.5 rounded-xl transition-all text-rose-400 hover:bg-rose-500/10">
               <RotateCcw className="w-5 h-5 mb-1" />
               <span className="text-[10px] font-medium">Reset</span>
             </button>
          )}
        </div>
      </div>
    </>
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

function MobileTabBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col flex-1 items-center justify-center py-1 px-0.5 rounded-xl transition-all ${
        active
          ? 'text-sky-400 font-semibold'
          : 'text-slate-400 hover:text-white hover:bg-white/5 font-medium'
      }`}
    >
      {icon}
      <span className="text-[10px]">{label}</span>
    </button>
  );
}
