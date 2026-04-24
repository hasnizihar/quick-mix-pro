import React from 'react';

export default function RadioGroup({ label, value, onChange, options }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-slate-400 mb-2 tracking-wide uppercase">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all border ${
              value === opt.value
                ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                : 'bg-black/20 border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
