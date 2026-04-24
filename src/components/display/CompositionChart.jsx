import React, { useRef, useEffect, useMemo, useState } from 'react';
import gsap from 'gsap';

const COLORS = {
  cement: '#38bdf8',
  water: '#1e3a5f',
  fineAggregate: '#f59e0b',
  coarseAggregate: '#64748b',
};

const LABELS = {
  cement: 'Cement',
  water: 'Water',
  fineAggregate: 'Fine Agg',
  coarseAggregate: 'Coarse Agg',
};

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = (angleDeg - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

export default function CompositionChart({ perM3 }) {
  const svgRef = useRef(null);
  const groupRef = useRef(null);
  const tooltipRef = useRef(null);
  const [hovered, setHovered] = React.useState(null);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  const segments = useMemo(() => {
    if (!perM3 || perM3.total === 0) return [];
    const keys = ['cement', 'water', 'fineAggregate', 'coarseAggregate'];
    const total = keys.reduce((sum, k) => sum + (perM3[k] || 0), 0);
    let currentAngle = 0;
    return keys.map((key) => {
      const val = perM3[key] || 0;
      const pct = total > 0 ? (val / total) * 360 : 0;
      const start = currentAngle;
      const end = currentAngle + pct;
      currentAngle = end;
      return { key, val, pct, start, end, color: COLORS[key], label: LABELS[key] };
    });
  }, [perM3]);

  useEffect(() => {
    if (groupRef.current) {
      gsap.fromTo(groupRef.current, { rotation: -5 }, { rotation: 0, duration: 0.6, ease: 'power2.out' });
    }
  }, [perM3]);

  const handleMouseMove = (e) => {
    if (svgRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const cx = 140, cy = 140, r = 110, strokeW = 40;

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox="0 0 280 280"
        className="w-full max-w-[280px] mx-auto"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(null)}
      >
        <g ref={groupRef} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {/* Background ring */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeW} />
          {segments.map((seg) => (
            <path
              key={seg.key}
              d={describeArc(cx, cy, r, seg.start + 1, seg.end - 1)}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeW}
              strokeLinecap="butt"
              className="cursor-pointer transition-all"
              style={{
                filter: hovered === seg.key ? `drop-shadow(0 0 8px ${seg.color})` : 'none',
                opacity: hovered && hovered !== seg.key ? 0.4 : 1,
              }}
              onMouseEnter={() => setHovered(seg.key)}
            />
          ))}
          {/* Center text */}
          <text x={cx} y={cy - 8} textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="600" fontFamily="Inter, sans-serif">
            {perM3 ? `${Math.round(perM3.total)}` : '0'}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="Inter, sans-serif">
            kg/m³ total
          </text>
        </g>
      </svg>

      {/* Tooltip */}
      {hovered && (
        <div
          className="absolute pointer-events-none z-50 bg-slate-900/95 border border-white/10 rounded-lg px-3 py-2 shadow-xl"
          style={{ left: mousePos.x + 15, top: mousePos.y - 10 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[hovered] }} />
            <span className="text-xs text-slate-300">{LABELS[hovered]}</span>
          </div>
          <p className="text-sm font-mono font-bold text-slate-100 mt-0.5">
            {perM3?.[hovered]} kg/m³
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex justify-center gap-4 mt-4 flex-wrap">
        {Object.entries(LABELS).map(([key, label]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[key] }} />
            <span className="text-[10px] text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
