import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import FormCard from '../inputs/FormCard.jsx';
import InputField from '../inputs/InputField.jsx';
import SelectField from '../inputs/SelectField.jsx';
import RadioGroup from '../inputs/RadioGroup.jsx';
import CalcRow from '../display/CalcRow.jsx';
import InfoBox from '../display/InfoBox.jsx';
import WarnBox from '../display/WarnBox.jsx';

export default function Stage1Strength() {
  const { inputs, results, setInput } = useMixDesign();
  const s1 = results?.stage1;

  const ageOptions = [
    { value: 3, label: '3 days' },
    { value: 7, label: '7 days' },
    { value: 28, label: '28 days' },
    { value: 91, label: '91 days' },
  ];

  const pdOptions = [
    { value: 10, label: '10% (k=1.28)' },
    { value: 5, label: '5% (k=1.64)' },
    { value: 2.5, label: '2.5% (k=1.96)' },
    { value: 1, label: '1% (k=2.33)' },
    { value: 0.1, label: '0.1% (k=3.09)' },
  ];

  return (
    <FormCard title="Strength &amp; W/C Ratio" reference="BRE Table 2 / Figure 4" stepNum={1} isCompleted={!!s1}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <InputField label="Characteristic strength fc" value={inputs.fc} onChange={(v) => setInput('fc', v)} unit="N/mm²" min={10} max={80} />
        <SelectField label="Age at test" value={inputs.age} onChange={(v) => setInput('age', Number(v))} options={ageOptions} />
        <SelectField label="Proportion defective" value={inputs.proportionDefective} onChange={(v) => setInput('proportionDefective', Number(v))} options={pdOptions} />
        <SelectField label="Standard deviation" value={inputs.sdMode} onChange={(v) => setInput('sdMode', v)} options={[{ value: 'nodata', label: 'No data (auto)' }, { value: 'custom', label: 'Custom value' }]} />
        {inputs.sdMode === 'custom' && (
          <InputField label="Custom standard deviation" value={inputs.sdCustom} onChange={(v) => setInput('sdCustom', v)} unit="N/mm²" min={1} max={20} />
        )}
        <RadioGroup label="Cement strength class" value={inputs.cementStrength} onChange={(v) => setInput('cementStrength', v)} options={[{ value: '42.5', label: '42.5' }, { value: '52.5', label: '52.5' }]} />
        <RadioGroup label="Coarse aggregate" value={inputs.coarseAggType} onChange={(v) => setInput('coarseAggType', v)} options={[{ value: 'uncrushed', label: 'Uncrushed' }, { value: 'crushed', label: 'Crushed' }]} />
        <RadioGroup label="Fine aggregate" value={inputs.fineAggType} onChange={(v) => setInput('fineAggType', v)} options={[{ value: 'uncrushed', label: 'Uncrushed' }, { value: 'crushed', label: 'Crushed' }]} />
        <InputField label="Max specified W/C" value={inputs.maxSpecWC} onChange={(v) => setInput('maxSpecWC', v)} unit="—" min={0.3} max={0.8} step={0.05} />
      </div>

      {s1 && (
        <div className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          <InfoBox>
            Table 2 reference: {inputs.cementStrength} + {inputs.coarseAggType}, {inputs.age}d @ W/C=0.5 = <strong className="text-sky-400">{s1.s0_5} N/mm²</strong>
          </InfoBox>
          <CalcRow formula={`Standard deviation (s) = ${inputs.fc} ≤ 20 ? ${(inputs.fc * 0.4).toFixed(1)} : 8`} result={s1.sd} unit="N/mm²" />
          <CalcRow formula={`Margin = k × s = ${s1.k} × ${s1.sd}`} result={s1.margin} unit="N/mm²" />
          <CalcRow formula={`Target mean strength = ${inputs.fc} + ${s1.margin}`} result={s1.fm} unit="N/mm²" highlight />
          <CalcRow formula={`W/C from Figure 4 (calculated)`} result={s1.wc_calc} unit="—" />
          {s1.wc_limited && (
            <WarnBox>
              W/C limited by specification: {s1.wc_calc} → {s1.wc_final} (max = {inputs.maxSpecWC})
            </WarnBox>
          )}
          {s1.wc_clamped && (
            <WarnBox>
              W/C was clamped to safe range (0.30–0.80). Check cement class or strength target.
            </WarnBox>
          )}
          <CalcRow formula={`Design W/C`} result={s1.wc_final} unit="—" highlight />
        </div>
      )}
    </FormCard>
  );
}
