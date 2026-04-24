import React, { useRef, useEffect, useState, useCallback } from 'react';
import { MixDesignProvider, useMixDesign } from './context/MixDesignContext.jsx';
import FluidBackground from './components/FluidBackground.jsx';
import TopNav from './components/layout/TopNav';
import StepNav from './components/layout/StepNav.jsx';
import Stage1Strength from './components/stages/Stage1Strength.jsx';
import Stage2Water from './components/stages/Stage2Water.jsx';
import Stage3Cement from './components/stages/Stage3Cement.jsx';
import Stage4Density from './components/stages/Stage4Density.jsx';
import Stage5Aggregates from './components/stages/Stage5Aggregates.jsx';
import ResultsPanel from './components/display/ResultsPanel.jsx';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

/* ───────────────────────── Design Calculator View ───────────────────────── */

function DesignView() {
  const ctx = useMixDesign() as any;
  const { currentStep, advance, goBack, setStep } = ctx;
  const stepRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  useEffect(() => {
    if (currentStep <= 5) {
      const ref = stepRefs[currentStep - 1];
      if (ref?.current) {
        ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [currentStep]);

  const showStage = (num: number) => currentStep === num;
  const isInputPage = currentStep <= 5;
  const isResultPage = currentStep === 6;

  return (
    <>
      {isInputPage && (
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-12 flex flex-col">
          <header className="mb-6 sm:mb-10 text-center md:text-left">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-1 sm:mb-2">Mix Configuration</h2>
            <p className="text-slate-400 text-sm sm:text-lg">Follow the 5 stages to define your concrete parameters.</p>
          </header>

          <StepNav />

          <div className="glass-strong p-4 sm:p-8 md:p-12">
            <div ref={stepRefs[0]} style={{ display: showStage(1) ? 'block' : 'none' }}><Stage1Strength /></div>
            <div ref={stepRefs[1]} style={{ display: showStage(2) ? 'block' : 'none' }}><Stage2Water /></div>
            <div ref={stepRefs[2]} style={{ display: showStage(3) ? 'block' : 'none' }}><Stage3Cement /></div>
            <div ref={stepRefs[3]} style={{ display: showStage(4) ? 'block' : 'none' }}><Stage4Density /></div>
            <div ref={stepRefs[4]} style={{ display: showStage(5) ? 'block' : 'none' }}><Stage5Aggregates /></div>

            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-8 sm:mt-12">
              <button
                onClick={goBack}
                disabled={currentStep === 1}
                className="glass-btn px-4 sm:px-6 py-3 text-slate-400 font-bold uppercase tracking-widest text-[10px] disabled:opacity-20 disabled:pointer-events-none text-center"
              >
                Previous Stage
              </button>
              <button
                onClick={advance}
                className="glass-btn-primary px-6 sm:px-10 py-3 text-white font-bold uppercase tracking-widest text-[10px] text-center"
              >
                {currentStep === 5 ? 'Process Results' : 'Next Stage'}
              </button>
            </div>
          </div>

          <footer className="border-t border-white/5 py-6 px-4 sm:px-6 flex items-center justify-center mt-8">
            <p className="text-[9px] sm:text-[10px] text-slate-600 font-bold uppercase tracking-widest text-center">
              © {new Date().getFullYear()} QuickMix Pro | by KR Hasni Zihar
            </p>
          </footer>
        </div>
      )}

      {isResultPage && (
        <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-12">
          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            <div className="flex flex-col gap-4 sm:gap-6 mb-2 sm:mb-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-3 sm:mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Calculation Complete
                </div>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter">Design Report</h2>
                <p className="text-slate-400 mt-1 sm:mt-2 text-sm sm:text-lg">Final composition analysis and compliance summary.</p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                <button
                  onClick={() => window.print()}
                  className="glass-btn px-4 sm:px-5 py-2.5 sm:py-3 text-slate-300 font-bold text-[10px] uppercase tracking-widest text-center"
                >
                  Print Report
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="glass-btn-primary px-4 sm:px-5 py-2.5 sm:py-3 text-white font-bold text-[10px] uppercase tracking-widest text-center"
                >
                  Adjust Inputs
                </button>
              </div>
            </div>

            <ResultsPanel />
          </div>
        </div>
      )}
    </>
  );
}

/* ───────────────────────── Main App Shell ───────────────────────── */

function AppShell() {
  const [currentPage, setCurrentPage] = useState<'home' | 'design' | 'about'>('home');
  const { currentStep, setStep, reset } = useMixDesign() as any;

  // Dynamic page titles for SEO
  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'QuickMix Pro — BRE Concrete Mix Design Calculator',
      design: 'Mix Designer — QuickMix Pro',
      about: 'About — QuickMix Pro | BRE Mix Design Tool',
    };
    document.title = titles[currentPage] || titles.home;
  }, [currentPage]);

  const navigate = useCallback((page: string) => {
    setCurrentPage(page as 'home' | 'design' | 'about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 flex flex-col text-slate-100">
      <TopNav
        currentPage={currentPage}
        onNavigate={navigate}
        designStep={currentPage === 'design' ? currentStep : undefined}
        onSetStep={currentPage === 'design' ? setStep : undefined}
        onReset={currentPage === 'design' ? reset : undefined}
      />

      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <FluidBackground />
      </div>

      <main className="relative z-10 flex-1 flex flex-col pb-20 md:pb-0">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'design' && <DesignView />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
      </main>
    </div>
  );
}

/* ───────────────────────── Error Boundary ───────────────────────── */

interface EBState { hasError: boolean; error: Error | null; }
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, EBState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-10 text-white">
          <div className="max-w-md bg-red-500/10 border border-red-500/30 p-8 rounded-2xl">
            <h1 className="text-xl font-bold mb-4">Runtime Exception</h1>
            <pre className="text-xs bg-black/30 p-4 rounded overflow-auto whitespace-pre-wrap max-h-64">
              {this.state.error?.toString() || 'Unknown Error'}
            </pre>
            <button onClick={() => window.location.reload()} className="mt-6 px-4 py-2 bg-red-600 rounded-lg text-sm font-bold shadow-lg shadow-red-600/20">
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ───────────────────────── Root ───────────────────────── */

function App() {
  return (
    <MixDesignProvider>
      <ErrorBoundary>
        <AppShell />
      </ErrorBoundary>
    </MixDesignProvider>
  );
}

export default App;
