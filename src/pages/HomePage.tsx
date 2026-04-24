import React from 'react';

const FEATURES = [
  { icon: '⚡', title: 'Instant Calculations', desc: 'Real-time updates as you input values — no waiting, no reloading.' },
  { icon: '🧱', title: 'BRE Standard Method', desc: 'Based on the internationally recognized BR 331 procedure.' },
  { icon: '📊', title: 'Full Mix Breakdown', desc: 'Cement, water, fine & coarse aggregates — all computed precisely.' },
  { icon: '🧪', title: 'Trial Mix Generator', desc: 'Convert per m³ quantities into lab-ready trial batch sizes.' },
  { icon: '📄', title: 'Export to PDF', desc: 'Generate clean reports for submission, review, or site use.' },
  { icon: '✅', title: 'Compliance Checks', desc: 'Automatic verification against your specified W/C and cement limits.' },
];

const AUDIENCE = [
  { icon: '👷', title: 'Civil Engineers', desc: 'Design mixes quickly for real projects with confidence.' },
  { icon: '🎓', title: 'Engineering Students', desc: 'Learn the BRE method step-by-step with instant feedback.' },
  { icon: '🏗️', title: 'Site & QA/QC Engineers', desc: 'Verify and adjust mix designs on the go.' },
  { icon: '🧪', title: 'Concrete Technologists', desc: 'Fine-tune parameters for specialized concrete applications.' },
];

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="relative text-slate-100">
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center px-4 sm:px-6 overflow-hidden">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="glass-badge inline-flex items-center gap-2 px-4 py-1.5 text-sky-400 text-[11px] font-bold uppercase tracking-wider mb-8 animate-in">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            BRE Mix Design Tool — BR 331
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.1] sm:leading-[1.05] mb-4 sm:mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Design Concrete Mixes
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              with Precision & Speed
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            A modern BRE-based concrete mix design tool built for engineers, students, and site professionals.
            Get accurate mix proportions in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <button
              onClick={() => onNavigate('design')}
              className="group glass-btn-primary px-8 sm:px-10 py-3.5 sm:py-4 text-white font-bold text-sm w-full sm:w-auto text-center"
            >
              Start Designing
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('features');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="glass-btn px-8 py-3.5 sm:py-4 text-slate-300 font-medium text-sm w-full sm:w-auto text-center"
            >
              Learn More
            </button>
          </div>

          {/* Stats strip */}
          <div className="mt-12 sm:mt-20 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-6 sm:gap-12 animate-in fade-in duration-1000 delay-500">
            {[
              { value: '5', label: 'Design Stages' },
              { value: 'BR 331', label: 'Standard' },
              { value: '< 30s', label: 'To Results' },
              { value: 'Free', label: 'Forever' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHAT IT DOES ═══════════════════════ */}
      <section className="py-16 sm:py-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">How It Works</div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter mb-4 sm:mb-6">
            Smart Concrete Mix Design —{' '}
            <span className="text-slate-500">Simplified</span>
          </h2>
          <p className="text-sm sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            QuickMix Pro follows the Building Research Establishment (BRE) method to guide you through a structured, step-by-step mix design process. From strength calculation to final aggregate proportions, everything is automated and accurate.
          </p>

          {/* Process steps */}
          <div className="mt-8 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {['Strength & W/C', 'Water Content', 'Cement', 'Density', 'Aggregates'].map((step, i) => (
              <div key={step} className="relative group">
                <div className="glass p-5 hover:border-sky-500/20 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center text-xs font-black mb-3 mx-auto">
                    {i + 1}
                  </div>
                  <div className="text-xs font-bold text-slate-300">{step}</div>
                </div>
                {i < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-slate-700 text-lg">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ FEATURES ═══════════════════════ */}
      <section id="features" className="py-16 sm:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Features</div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter">
              Everything You Need
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group glass p-5 sm:p-7 hover:border-sky-500/15 transition-all duration-300"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ WHO IS IT FOR ═══════════════════════ */}
      <section className="py-16 sm:py-32 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <div className="text-[11px] text-sky-400 font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4">Built For</div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tighter">
              Who Is It For?
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {AUDIENCE.map((a) => (
              <div
                key={a.title}
                className="text-center glass p-5 sm:p-8 transition-all"
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{a.icon}</div>
                <h3 className="text-sm font-bold text-white mb-2">{a.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA ═══════════════════════ */}
      <section className="py-16 sm:py-32 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-strong p-8 sm:p-16 !border-sky-500/10 glass-glow relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-[80px]" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-3 sm:mb-4 relative z-10">
              Ready to design your first mix?
            </h2>
            <p className="text-slate-400 text-sm sm:text-lg mb-6 sm:mb-10 relative z-10">
              Start your mix design now and get results in seconds.
            </p>
            <button
              onClick={() => onNavigate('design')}
              className="group relative z-10 glass-btn-primary px-8 sm:px-12 py-3.5 sm:py-4 text-white font-bold text-sm"
            >
              👉 Start Designing
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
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
