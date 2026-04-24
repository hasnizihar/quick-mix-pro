import { BRE_TABLE_2 } from '../data/breTable2.js';

export const K_VALUES = {
  10:  1.28,
  5:   1.64,
  2.5: 1.96,
  1:   2.33,
  0.1: 3.09,
};

export function calcStage1(inputs) {
  const { fc, age, proportionDefective, sdMode, sdCustom,
          cementStrength, coarseAggType, maxSpecWC } = inputs;

  const k = K_VALUES[proportionDefective] ?? 1.96;

  let sd;
  if (sdMode === 'nodata') {
    sd = fc < 20 ? 4 : 8;
  } else {
    sd = sdCustom;
  }

  const margin = k * sd;

  const fm = fc + margin;

  const tableKey = `${cementStrength}_${coarseAggType}`;
  const s0_5 = BRE_TABLE_2[tableKey]?.[age];
  if (!s0_5) throw new Error(`No Table 2 data for key: ${tableKey}, age: ${age}`);

  let wc_calc = parseFloat(
    (0.5 * Math.pow(s0_5 / fm, 1 / 1.5)).toFixed(2)
  );

  if (wc_calc < 0.3) wc_calc = 0.30;
  if (wc_calc > 0.9) wc_calc = 0.90;

  const wc_final = maxSpecWC
    ? Math.min(wc_calc, maxSpecWC)
    : wc_calc;

  return {
    k,
    sd: parseFloat(sd.toFixed(1)),
    margin: parseFloat(margin.toFixed(2)),
    fm: parseFloat(fm.toFixed(1)),
    s0_5,
    tableKey,
    wc_calc,
    wc_spec: maxSpecWC,
    wc_final: parseFloat(wc_final.toFixed(2)),
    wc_limited: wc_calc > (maxSpecWC ?? Infinity),
    wc_clamped: wc_calc === 0.30 || wc_calc === 0.80,
  };
}
