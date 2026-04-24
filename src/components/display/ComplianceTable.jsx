import React from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';

export default function ComplianceTable({ checks }) {
  if (!checks || checks.length === 0) return null;

  return (
    <div className="mt-4">
      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Compliance Check</h4>
      <div className="space-y-1.5 glass-stagger">
        {checks.map((check, i) => (
          <div key={i} className="flex items-center justify-between py-2.5 px-4 rounded-xl glass-subtle transition-all hover:bg-white/[0.03]">
            <span className="text-xs text-slate-400">{check.item}</span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500 font-mono">{typeof check.provided === 'number' ? check.provided.toFixed(2) : check.provided}</span>
              <span className="text-[10px] text-slate-500 font-mono">{check.required}</span>
              <div className={`w-5 h-5 rounded-lg flex items-center justify-center ${
                check.pass ? 'bg-emerald-500/15 border border-emerald-500/20' : 'bg-red-500/15 border border-red-500/20'
              }`}>
                {check.pass ? (
                  <FaCheck className="text-emerald-400 text-[8px]" />
                ) : (
                  <FaTimes className="text-red-400 text-[8px]" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
