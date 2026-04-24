import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import FormCard from '../inputs/FormCard.jsx';
import SelectField from '../inputs/SelectField.jsx';
import InputField from '../inputs/InputField.jsx';
import CalcRow from '../display/CalcRow.jsx';
import MetricCard from '../display/MetricCard.jsx';
import InfoBox from '../display/InfoBox.jsx';
import WarnBox from '../display/WarnBox.jsx';

export default function Stage5Aggregates() {
  const { inputs, results, setInput } = useMixDesign();
  const s5 = results?.stage5;

  const pctOptions = [
    { value: 15, label: '15%' },
    { value: 40, label: '40%' },
    { value: 60, label: '60%' },
    { value: 70, label: '70%' },
    { value: 80, label: '80%' },
    { value: 100, label: '100%' },
  ];

  return (
    <FormCard title="Fine &amp; Coarse Aggregate" reference="BRE Figure 6" stepNum={5} isCompleted={!!s5}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <SelectField label="% passing 600 μm sieve" value={inputs.pct600} onChange={(v) => setInput('pct600', Number(v))} options={pctOptions} />
        <InputField label="Fine agg proportion override" value={inputs.faPctOverride} onChange={(v) => setInput('faPctOverride', v)} unit="%" min={20} max={70} hint="Blank = use Figure 6 lookup" allowNull />
      </div>

      {s5 && (
        <div className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          <InfoBox>
            Figure 6: W/C = {results.stage3?.effectiveWC}, %600μm = {inputs.pct600}, maxAgg = {inputs.maxAggSize}mm, slump = {inputs.slumpRange}
            {' → '}{s5.usingOverride ? 'manual override' : `lookup = ${s5.faPct_fig6}%`}
          </InfoBox>

          <CalcRow formula={`Fine aggregate = ${results.stage4?.totalAggregate} × ${s5.faPct}%`} result={s5.fineAggregate} unit="kg/m³" />
          <CalcRow formula={`Coarse aggregate = ${results.stage4?.totalAggregate} - ${s5.fineAggregate}`} result={s5.coarseAggregate} unit="kg/m³" />

          {s5.faPct < 20 && (
            <WarnBox>Fine aggregate proportion is unusually low (&lt;20%). Review grading.</WarnBox>
          )}
          {s5.faPct > 70 && (
            <WarnBox>Fine aggregate proportion is unusually high (&gt;70%). Review grading.</WarnBox>
          )}

          <div className="grid grid-cols-3 gap-2 mt-3">
            <MetricCard label="Fine Aggregate" value={s5.fineAggregate} unit="kg/m³" color="amber" />
            <MetricCard label="Coarse Aggregate" value={s5.coarseAggregate} unit="kg/m³" color="slate" />
            <MetricCard label="Total" value={results.stage4?.totalAggregate} unit="kg/m³" color="sky" />
          </div>
        </div>
      )}
    </FormCard>
  );
}
