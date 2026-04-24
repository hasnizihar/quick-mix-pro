import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import FormCard from '../inputs/FormCard.jsx';
import InputField from '../inputs/InputField.jsx';
import CalcRow from '../display/CalcRow.jsx';
import MetricCard from '../display/MetricCard.jsx';
import InfoBox from '../display/InfoBox.jsx';

export default function Stage4Density() {
  const { inputs, results, setInput } = useMixDesign();
  const s4 = results?.stage4;

  return (
    <FormCard title="Concrete Density &amp; Total Aggregate" reference="BRE Figure 5" stepNum={4} isCompleted={!!s4}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <InputField label="Relative density (SSD)" value={inputs.relDensity} onChange={(v) => setInput('relDensity', v)} unit="—" min={2.3} max={3.0} step={0.1} hint="Typical: 2.6 uncrushed, 2.7 crushed" />
        <InputField label="Wet density override" value={inputs.densityOverride} onChange={(v) => setInput('densityOverride', v)} unit="kg/m³" min={1800} max={2600} hint="Leave blank to estimate from Figure 5" allowNull />
      </div>

      {s4 && (
        <div className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          <InfoBox>
            Density is estimated from Figure 5 based on the relative density (RD = {inputs.relDensity}) of the {inputs.coarseAggType} aggregate.
            {s4.usingOverride && ' Using manual override.'}
          </InfoBox>

          {!s4.usingOverride && (
            <CalcRow
              formula={`Density = (${inputs.relDensity} × 1000) - (${results.stage2?.freeWater} × 0.15 × ${inputs.relDensity}) - 20`}
              result={s4.density_est}
              unit="kg/m³"
            />
          )}
          {s4.usingOverride && (
            <CalcRow formula={`Density (manual override)`} result={s4.density} unit="kg/m³" highlight />
          )}
          <CalcRow
            formula={`Total aggregate = ${s4.density} - ${results.stage3?.cement_final} - ${results.stage2?.freeWater}`}
            result={s4.totalAggregate}
            unit="kg/m³"
            highlight
          />

          {s4.totalAggregate < 0 && (
            <div className="bg-red-500/5 border-l-2 border-red-500/40 rounded-r-lg px-4 py-3 my-2">
              <span className="text-xs text-red-400">Error: Total aggregate is negative. Check density inputs.</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 mt-3">
            <MetricCard label="Wet Density" value={s4.density} unit="kg/m³" color="slate" />
            <MetricCard label="Total Aggregate" value={s4.totalAggregate} unit="kg/m³" color="sky" />
          </div>
        </div>
      )}
    </FormCard>
  );
}
