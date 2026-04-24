import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function MetricCard({ label, value, unit, color = 'sky' }) {
  const valueRef = useRef(null);
  const prevValue = useRef(value);

  useEffect(() => {
    if (valueRef.current && prevValue.current !== value) {
      gsap.fromTo(valueRef.current, 
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
      prevValue.current = value;
    }
  }, [value]);

  const colorClasses = {
    sky: 'text-sky-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
    slate: 'text-slate-300',
  };

  const glowClasses = {
    sky: 'shadow-sky-500/5',
    amber: 'shadow-amber-500/5',
    emerald: 'shadow-emerald-500/5',
    slate: 'shadow-white/5',
  };

  return (
    <div className={`glass p-4 transition-all duration-300 hover:shadow-lg ${glowClasses[color] || ''}`}>
      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-1.5">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <span ref={valueRef} className={`text-lg font-bold font-mono ${colorClasses[color] || colorClasses.sky}`}>
          {typeof value === 'number' ? value.toLocaleString(undefined, { maximumFractionDigits: 1 }) : value}
        </span>
        {unit && <span className="text-xs text-slate-500">{unit}</span>}
      </div>
    </div>
  );
}
