import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import CompositionChart from './CompositionChart.jsx';
import MetricCard from './MetricCard.jsx';
import ComplianceTable from './ComplianceTable.jsx';

export default function ResultsPanel() {
  const { inputs, results, setInput } = useMixDesign();

  if (!results || !results.ok) {
    return (
      <div className="glass p-8 text-center">
        <p className="text-sm text-red-400">Calculation error: {results?.error}</p>
      </div>
    );
  }

  const { perM3, trial, compliance, stage1, stage2, stage3, stage4, stage5 } = results;
  const round5 = (v) => Math.round(v / 5) * 5;

  return (
    <div className="space-y-4 sm:space-y-6 glass-stagger">
      {/* Composition Chart */}
      <div className="glass p-4 sm:p-8">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 sm:mb-4 text-center">Mix Composition</h3>
        <CompositionChart perM3={perM3} />
      </div>

      {/* Summary Metrics */}
      <div className="glass p-4 sm:p-8">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 sm:mb-4">Design Summary</h3>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
          <MetricCard label="Target Mean Strength" value={stage1.fm} unit="N/mm²" color="sky" />
          <MetricCard label="Design W/C" value={stage1.wc_final} unit="—" color="sky" />
          <MetricCard label="Free Water" value={stage2.freeWater} unit="kg/m³" color="sky" />
          <MetricCard label="Cement" value={stage3.cement_final} unit="kg/m³" color="amber" />
          <MetricCard label="Fine Aggregate" value={stage5.fineAggregate} unit="kg/m³" color="amber" />
          <MetricCard label="Coarse Aggregate" value={stage5.coarseAggregate} unit="kg/m³" color="slate" />
        </div>
      </div>

      {/* Per m³ Table */}
      <div className="glass p-4 sm:p-8">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 sm:mb-4">Quantities per m³ (to nearest 5 kg)</h3>
        <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full text-xs min-w-[280px]">
          <thead>
            <tr className="glass-divider">
              <th className="text-left py-2.5 text-slate-500 font-medium">Constituent</th>
              <th className="text-right py-2.5 text-slate-500 font-medium">kg/m³</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Cement</td><td className="py-2.5 text-right font-mono text-sky-400">{round5(perM3.cement)}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Water</td><td className="py-2.5 text-right font-mono text-sky-400">{round5(perM3.water)}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Fine aggregate</td><td className="py-2.5 text-right font-mono text-amber-400">{round5(perM3.fineAggregate)}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Coarse aggregate</td><td className="py-2.5 text-right font-mono text-slate-400">{round5(perM3.coarseAggregate)}</td></tr>
            <tr><td className="py-2.5 font-semibold text-slate-200">Total</td><td className="py-2.5 text-right font-mono font-bold text-slate-200">{round5(perM3.total)}</td></tr>
          </tbody>
        </table>
        </div>
      </div>

      {/* Trial Mix */}
      <div className="glass p-4 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Trial Mix Quantities</h3>
          <div className="flex items-center gap-2">
            <label className="text-[10px] text-slate-500">Volume (m³):</label>
            <input
              type="number"
              value={inputs.trialVolume}
              onChange={(e) => setInput('trialVolume', Math.max(0.001, parseFloat(e.target.value) || 0.05))}
              min={0.001}
              max={1}
              step={0.001}
              className="glass-input w-20 px-2.5 py-1.5 text-xs text-slate-100 font-mono text-right"
            />
          </div>
        </div>
        <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full text-xs min-w-[360px]">
          <thead>
            <tr className="glass-divider">
              <th className="text-left py-2.5 text-slate-500 font-medium">Constituent</th>
              <th className="text-right py-2.5 text-slate-500 font-medium">Per m³ (kg)</th>
              <th className="text-right py-2.5 text-slate-500 font-medium">Trial (kg)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Cement</td><td className="py-2.5 text-right font-mono text-slate-400">{perM3.cement}</td><td className="py-2.5 text-right font-mono text-sky-400">{trial.cement}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Water</td><td className="py-2.5 text-right font-mono text-slate-400">{perM3.water}</td><td className="py-2.5 text-right font-mono text-sky-400">{trial.water}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Fine aggregate</td><td className="py-2.5 text-right font-mono text-slate-400">{perM3.fineAggregate}</td><td className="py-2.5 text-right font-mono text-amber-400">{trial.fineAggregate}</td></tr>
            <tr className="border-b border-white/[0.04]"><td className="py-2.5 text-slate-300">Coarse aggregate</td><td className="py-2.5 text-right font-mono text-slate-400">{perM3.coarseAggregate}</td><td className="py-2.5 text-right font-mono text-slate-400">{trial.coarseAggregate}</td></tr>
            <tr><td className="py-2.5 font-semibold text-slate-200">Total</td><td className="py-2.5 text-right font-mono font-bold text-slate-200">{perM3.total}</td><td className="py-2.5 text-right font-mono font-bold text-slate-200">{trial.total.toFixed(1)}</td></tr>
          </tbody>
        </table>
        </div>
      </div>

      {/* Compliance */}
      <div className="glass p-4 sm:p-8">
        <ComplianceTable checks={compliance} />
      </div>
    </div>
  );
}
