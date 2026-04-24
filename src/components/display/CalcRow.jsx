import React from 'react';

export default function CalcRow({ formula, result, unit, highlight = false }) {
  return (
    <div className={`flex items-center justify-between py-2.5 px-4 rounded-xl text-sm transition-all ${
      highlight 
        ? 'glass border-sky-500/20 bg-sky-500/[0.06]' 
        : 'glass-subtle'
    }`}>
      <span className="text-slate-400 text-xs">{formula}</span>
      <div className="flex items-baseline gap-1">
        <span className={`font-mono font-semibold ${highlight ? 'text-sky-300' : 'text-slate-200'}`}>
          {typeof result === 'number' ? result.toLocaleString(undefined, { maximumFractionDigits: 2 }) : result}
        </span>
        {unit && <span className="text-xs text-slate-500">{unit}</span>}
      </div>
    </div>
  );
}
