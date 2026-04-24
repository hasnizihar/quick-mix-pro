import React from 'react';
import { useMixDesign } from '../../context/MixDesignContext.jsx';
import FormCard from '../inputs/FormCard.jsx';
import InputField from '../inputs/InputField.jsx';
import CalcRow from '../display/CalcRow.jsx';
import MetricCard from '../display/MetricCard.jsx';
import WarnBox from '../display/WarnBox.jsx';

export default function Stage3Cement() {
  const { inputs, results, setInput } = useMixDesign();
  const s3 = results?.stage3;

  return (
    <FormCard title="Cement Content" reference="BRE Stage 3" stepNum={3} isCompleted={!!s3}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <InputField label="Minimum cement content" value={inputs.minCement} onChange={(v) => setInput('minCement', v)} unit="kg/m³" min={100} max={600} hint="Leave blank if not specified" allowNull />
        <InputField label="Maximum cement content" value={inputs.maxCement} onChange={(v) => setInput('maxCement', v)} unit="kg/m³" min={100} max={600} hint="Leave blank if not specified" allowNull />
      </div>

      {s3 && (
        <div className="mt-4 space-y-1.5 border-t border-white/5 pt-4">
          <CalcRow formula={`Cement = W / (W/C) = ${results.stage2?.freeWater} / ${results.stage1?.wc_final}`} result={s3.cement_calc} unit="kg/m³" />

          {inputs.minCement && (
            <CalcRow formula={`Check ≥ min (${inputs.minCement})`} result={s3.cement_calc >= inputs.minCement ? 'PASS' : 'FAIL'} />
          )}
          {inputs.maxCement && (
            <CalcRow formula={`Check ≤ max (${inputs.maxCement})`} result={s3.cement_calc <= inputs.maxCement ? 'PASS' : 'FAIL'} />
          )}

          {s3.limitedByMin && (
            <WarnBox>
              Cement adjusted UP to minimum: {s3.cement_calc} → {s3.cement_final} kg/m³
            </WarnBox>
          )}
          {s3.limitedByMax && (
            <WarnBox>
              Cement adjusted DOWN to maximum: {s3.cement_calc} → {s3.cement_final} kg/m³
            </WarnBox>
          )}
          {s3.modifiedWC && (
            <CalcRow formula={`Modified W/C = ${results.stage2?.freeWater} / ${s3.cement_final}`} result={s3.modifiedWC} unit="—" />
          )}

          <div className="grid grid-cols-1 mt-3">
            <MetricCard label="Final Cement Content" value={s3.cement_final} unit="kg/m³" color="amber" />
          </div>
        </div>
      )}
    </FormCard>
  );
}
