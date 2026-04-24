import React from 'react';

const DIFFERENTIATORS = [
  { icon: '✨', text: 'Clean UI — no clutter, no distractions' },
  { icon: '🔄', text: 'Step-by-step guided workflow' },
  { icon: '📋', text: 'No manual table lookups needed' },
  { icon: '🎯', text: 'Built for real-world use + academics' },
  { icon: '⚡', text: 'Instant results with live recalculation' },
  { icon: '🌐', text: 'Works on any device — desktop, tablet, mobile' },
];

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative text-slate-100">
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative py-16 sm:py-32 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-4 sm:mb-6">About</div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-4 sm:mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              QuickMix Pro
            </span>
          </h1>
          <p className="text-sm sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A web-based engineering tool designed to simplify the concrete mix design process using the BRE method (BR 331).
          </p>
        </div>
      </section>

      {/* ═══════════════════════ STORY ═══════════════════════ */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
            {/* Left: Origin Story */}
            <div>
              <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Our Story</div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 sm:mb-6">
                Built by an Engineer,
                <br />
                <span className="text-slate-500">for Engineers.</span>
              </h2>
              <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                <p>
                  This platform was developed by <strong className="text-slate-200">KR Hasni Zihar</strong>, a civil engineering student at the <strong className="text-slate-200">University of Moratuwa, Sri Lanka</strong>, to bridge the gap between theoretical learning and practical application.
                </p>
                <p>
                  The goal is to provide a clean, intuitive, and accurate tool for both students and professionals — eliminating the tedious manual table lookups and hand calculations that traditionally accompany the BRE mix design method.
                </p>
                <p>
                  Every calculation follows the exact procedures outlined in the <strong className="text-slate-200">BRE publication BR 331</strong>, ensuring results you can trust for academic and professional use.
                </p>
              </div>

              {/* Developer Card */}
              <div className="glass mt-6 sm:mt-8 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/20 relative overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                      <span className="relative text-white text-lg sm:text-xl font-black">H</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-white">KR Hasni Zihar</h4>
                      <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">Civil Engineering Student</p>
                      <p className="text-[11px] sm:text-xs text-slate-500">University of Moratuwa, Sri Lanka</p>
                    </div>
                  </div>
                  <a
                    href="https://hasnizihar.github.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn px-4 py-2 text-[10px] text-sky-400 font-bold uppercase tracking-wider shrink-0 hover:text-sky-300"
                  >
                    Portfolio →
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Mission & Vision */}
            <div className="space-y-4 sm:space-y-8">
              <div className="glass p-6 sm:p-8">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-xl mb-4">🎯</div>
                <h3 className="text-lg font-bold text-white mb-3">Mission</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  To make engineering calculations faster, clearer, and more accessible — without compromising accuracy or adherence to established standards.
                </p>
              </div>

              <div className="glass p-6 sm:p-8">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-xl mb-4">🔭</div>
                <h3 className="text-lg font-bold text-white mb-3">Vision</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  To evolve into a complete platform for structural and material design tools used by engineers worldwide — starting with concrete, expanding into steel, timber, and beyond.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHAT MAKES IT DIFFERENT ═══════════════════════ */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-14">
            <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Approach</div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter">
              What Makes It Different
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.text}
                className="flex items-start gap-3 glass p-4 sm:p-5 transition-all"
              >
                <span className="text-xl shrink-0 mt-0.5">{d.icon}</span>
                <span className="text-sm text-slate-300">{d.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ QUOTE ═══════════════════════ */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-strong p-8 sm:p-16 relative overflow-hidden">
            <div className="absolute -top-8 left-12 text-[120px] text-white/[0.03] font-serif leading-none select-none">"</div>
            <blockquote className="relative z-10 text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug mb-4 sm:mb-6">
              Built by an engineering student,
              <br />
              <span className="text-sky-400">for engineers.</span>
            </blockquote>
            <div className="text-sm text-slate-500">
              — KR Hasni Zihar
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA ═══════════════════════ */}
      <section className="py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 sm:mb-4">
            Ready to get started?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-10">
            Try QuickMix Pro now — design your first concrete mix in under a minute.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('design')}
              className="group glass-btn-primary px-8 sm:px-10 py-3.5 sm:py-4 text-white font-bold text-sm w-full sm:w-auto text-center"
            >
              Start Designing
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="glass-btn px-8 py-3.5 sm:py-4 text-slate-300 font-medium text-sm w-full sm:w-auto text-center"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FOOTER ═══════════════════════ */}
      <footer className="border-t border-white/5 py-6 px-6 flex items-center justify-center">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center">
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} QuickMix Pro | by KR Hasni Zihar
          </p>
        </div>
      </footer>
    </div>
  );
}
