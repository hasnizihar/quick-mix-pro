import { calcStage1 } from './stage1.js';
import { calcStage2 } from './stage2.js';
import { calcStage3 } from './stage3.js';
import { calcStage4 } from './stage4.js';
import { calcStage5 } from './stage5.js';

export function runFullDesign(inputs) {
  try {
    const s1 = calcStage1({
      fc:                  inputs.fc,
      age:                 inputs.age,
      proportionDefective: inputs.proportionDefective,
      sdMode:              inputs.sdMode,
      sdCustom:            inputs.sdCustom,
      cementStrength:      inputs.cementStrength,
      coarseAggType:       inputs.coarseAggType,
      maxSpecWC:           inputs.maxSpecWC,
    });

    const s2 = calcStage2({
      slumpRange:    inputs.slumpRange,
      maxAggSize:    inputs.maxAggSize,
      coarseAggType: inputs.coarseAggType,
      fineAggType:   inputs.fineAggType,
    });

    const s3 = calcStage3({
      freeWater: s2.freeWater,
      wc_final:  s1.wc_final,
      minCement: inputs.minCement,
      maxCement: inputs.maxCement,
    });

    const s4 = calcStage4({
      freeWater:       s2.freeWater,
      cement:          s3.cement_final,
      relDensity:      inputs.relDensity,
      densityOverride: inputs.densityOverride,
    });

    const wc_for_fig6 = s3.effectiveWC;

    const s5 = calcStage5({
      totalAggregate: s4.totalAggregate,
      pct600:         inputs.pct600,
      wc_final:       wc_for_fig6,
      maxAggSize:     inputs.maxAggSize,
      slumpRange:     inputs.slumpRange,
      faPctOverride:  inputs.faPctOverride,
    });

    const perM3 = {
      cement:          s3.cement_final,
      water:           s2.freeWater,
      fineAggregate:   s5.fineAggregate,
      coarseAggregate: s5.coarseAggregate,
      total: s3.cement_final + s2.freeWater + s5.fineAggregate + s5.coarseAggregate,
    };

    const trialVol = inputs.trialVolume ?? 0.05;
    const trial = {};
    for (const [k, v] of Object.entries(perM3)) {
      if (k !== 'total') {
        trial[k] = Math.round(v * trialVol * 10) / 10;
      }
    }
    trial.total = Object.values(trial).reduce((a, b) => a + b, 0);

    const compliance = [
      { item: 'W/C ratio ≤ maximum specified', required: inputs.maxSpecWC ? `≤ ${inputs.maxSpecWC}` : 'N/A', provided: s1.wc_final, pass: !inputs.maxSpecWC || s1.wc_final <= inputs.maxSpecWC },
      { item: 'Cement content ≥ minimum specified', required: inputs.minCement ? `≥ ${inputs.minCement} kg/m³` : 'N/A', provided: s3.cement_final, pass: !inputs.minCement || s3.cement_final >= inputs.minCement },
      { item: 'Cement content ≤ maximum specified', required: inputs.maxCement ? `≤ ${inputs.maxCement} kg/m³` : 'N/A', provided: s3.cement_final, pass: !inputs.maxCement || s3.cement_final <= inputs.maxCement },
      { item: 'W/C consistent with strength target', required: 'Yes', provided: s1.wc_final === s1.wc_calc ? 'Yes' : 'Limited by spec', pass: s1.wc_final <= s1.wc_calc },
    ];

    return { ok: true, stage1: s1, stage2: s2, stage3: s3, stage4: s4, stage5: s5, perM3, trial, trialVol, compliance };

  } catch (err) {
    return { ok: false, error: err.message };
  }
}
