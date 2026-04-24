import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import FormCard from '../inputs/FormCard.jsx';
import SelectField from '../inputs/SelectField.jsx';
import RadioGroup from '../inputs/RadioGroup.jsx';
import CalcRow from '../display/CalcRow.jsx';
import MetricCard from '../display/MetricCard.jsx';

export default function Stage2Water() {
  const { inputs, results, setInput } = useMixDesign();
  const s2 = results?.stage2;

  const slumpOptions = [
    { value: '0-10', label: '0–10 mm (Very low)' },
    { value: '10-30', label: '10–30 mm (Low)' },
    { value: '30-60', label: '30–60 mm (Medium)' },
    { value: '60-180', label: '60–180 mm (High)' },
  ];

  const aggOptions = [
    { value: 10, label: '10 mm' },
    { value: 20, label: '20 mm' },
    { value: 40, label: '40 mm' },
  ];

  return (
    <FormCard title="Free Water Content" reference="BRE Table 3" stepNum={2} isCompleted={!!s2}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <SelectField label="Slump required" value={inputs.slumpRange} onChange={(v) => setInput('slumpRange', v)} options={slumpOptions} />
        <RadioGroup label="Maximum aggregate size" value={inputs.maxAggSize} onChange={(v) => setInput('maxAggSize', Number(v))} options={aggOptions} />
        <div className="md:col-span-2">
          <div className="flex gap-4 text-xs text-slate-500 bg-white/[0.02] rounded-lg px-3 py-2 mb-4">
            <span>Coarse: <strong className="text-slate-300 capitalize">{inputs.coarseAggType}</strong></span>
            <span>Fine: <strong className="text-slate-300 capitalize">{inputs.fineAggType}</strong></span>
            {s2?.mixedTypes && <span className="text-amber-400/70">(Mixed — using ⅔Wf + ⅓Wc)</span>}
          </div>
        </div>
      </div>

      {s2 && (
        <div className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          {!s2.mixedTypes ? (
            <CalcRow formula={`Table 3 lookup: ${inputs.maxAggSize}mm, ${inputs.coarseAggType}, ${inputs.slumpRange}`} result={s2.freeWater} unit="kg/m³" />
          ) : (
            <>
              <CalcRow formula={`Water for fine agg (Wf: ${inputs.fineAggType})`} result={s2.Wf} unit="kg/m³" />
              <CalcRow formula={`Water for coarse agg (Wc: ${inputs.coarseAggType})`} result={s2.Wc} unit="kg/m³" />
              <CalcRow formula={`Mixed: W = ⅔Wf + ⅓Wc = ⅔(${s2.Wf}) + ⅓(${s2.Wc})`} result={s2.freeWater} unit="kg/m³" highlight />
            </>
          )}
          <div className="grid grid-cols-1 mt-3">
            <MetricCard label="Free Water Content" value={s2.freeWater} unit="kg/m³" color="sky" />
          </div>
        </div>
      )}
    </FormCard>
  );
}
