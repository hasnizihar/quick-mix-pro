import React, { useState, useCallback } from 'react';

export default function InputField({ label, value, onChange, unit, min, max, step = 1, hint, allowNull = false }) {
  const [localVal, setLocalVal] = useState(value ?? '');
  const [error, setError] = useState(null);

  const validate = useCallback((val) => {
    if (allowNull && (val === '' || val === null)) return null;
    const num = parseFloat(val);
    if (isNaN(num)) return 'Invalid number';
    if (min !== undefined && num < min) return `Minimum ${min}`;
    if (max !== undefined && num > max) return `Maximum ${max}`;
    return null;
  }, [min, max, allowNull]);

  const handleChange = (e) => {
    const raw = e.target.value;
    setLocalVal(raw);
    if (allowNull && raw === '') {
      setError(null);
      onChange(null);
      return;
    }
    const num = parseFloat(raw);
    if (!isNaN(num)) {
      const err = validate(num);
      setError(err);
      if (!err) onChange(num);
    }
  };

  const handleBlur = () => {
    const num = parseFloat(localVal);
    if (!isNaN(num)) {
      setLocalVal(num);
    } else if (allowNull && localVal === '') {
      onChange(null);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-slate-400 mb-1.5 tracking-wide uppercase">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={localVal}
          onChange={handleChange}
          onBlur={handleBlur}
          min={min}
          max={max}
          step={step}
          className={`w-full glass-input px-3 py-2.5 text-sm text-slate-100 font-mono placeholder-slate-600 focus:outline-none transition-all ${error ? '!border-red-500/50' : ''}`}
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 pointer-events-none">
            {unit}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-600 mt-1">{hint}</p>}
    </div>
  );
}
