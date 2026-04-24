import React from 'react';

export default function InfoBox({ children }) {
  return (
    <div className="glass-subtle border-l-2 !border-l-sky-500/40 !rounded-l-none px-4 py-3 my-3">
      <div className="text-xs text-slate-400 leading-relaxed">{children}</div>
    </div>
  );
}
