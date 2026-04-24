import React from 'react';

export default function WarnBox({ children }) {
  return (
    <div className="glass-subtle border-l-2 !border-l-amber-500/40 !rounded-l-none px-4 py-3 my-3">
      <div className="text-xs text-amber-400/80 leading-relaxed">{children}</div>
    </div>
  );
}
