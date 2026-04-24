import React from 'react';

export default function FormCard({ title, reference, stepNum, isCompleted, children }) {
  return (
    <div className="glass p-6 mb-6 transition-all duration-300">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold relative overflow-hidden ${
            isCompleted
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'bg-sky-500/15 text-sky-400 border border-sky-500/20'
          }`}>
            {isCompleted ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              stepNum
            )}
          </div>
          <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
            {title}
          </h3>
        </div>
        {reference && (
          <span className="text-[10px] font-mono text-slate-500 glass-subtle px-2.5 py-1">
            {reference}
          </span>
        )}
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
