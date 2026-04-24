import { BRE_FIGURE_6, WC_POINTS, PCT_POINTS } from '../data/breFigure6.js';

export function lookupFig6(wc, pct600, maxAggSize, slumpRange) {
  const sizeData = BRE_FIGURE_6[maxAggSize]?.[slumpRange];
  if (!sizeData) return 35;

  const wcClamped = Math.min(Math.max(wc, 0.3), 0.9);
  const pctClamped = Math.min(Math.max(pct600, 15), 100);

  let wcLo = 0;
  for (let i = 0; i < WC_POINTS.length; i++) {
    if (wcClamped <= WC_POINTS[i]) {
      wcLo = Math.max(i - 1, 0);
      break;
    }
    if (i === WC_POINTS.length - 1) wcLo = i;
  }
  const wcHi = Math.min(wcLo + 1, WC_POINTS.length - 1);
  const wcFrac = wcLo === wcHi ? 0 :
    (wcClamped - WC_POINTS[wcLo]) / (WC_POINTS[wcHi] - WC_POINTS[wcLo]);

  const pctKeys = PCT_POINTS;
  let pLoIdx = 0;
  for (let i = 0; i < pctKeys.length; i++) {
    if (pctKeys[i] <= pctClamped) pLoIdx = i;
  }
  let pHiIdx = pLoIdx;
  for (let i = 0; i < pctKeys.length; i++) {
    if (pctKeys[i] >= pctClamped) {
      pHiIdx = i;
      break;
    }
  }
  const pLo = pctKeys[pLoIdx];
  const pHi = pctKeys[pHiIdx];
  const pFrac = pLo === pHi ? 0 : (pctClamped - pLo) / (pHi - pLo);

  const v00 = sizeData[pLo]?.[wcLo] ?? 30;
  const v01 = sizeData[pLo]?.[wcHi] ?? 30;
  const v10 = sizeData[pHi]?.[wcLo] ?? 35;
  const v11 = sizeData[pHi]?.[wcHi] ?? 35;

  const v0 = v00 + (v01 - v00) * wcFrac;
  const v1 = v10 + (v11 - v10) * wcFrac;
  const result = v0 + (v1 - v0) * pFrac;

  return Math.round(result);
}

export function calcStage5(inputs) {
  const { totalAggregate, pct600, wc_final, maxAggSize,
          slumpRange, faPctOverride } = inputs;

  const faPct_fig6 = lookupFig6(wc_final, pct600, maxAggSize, slumpRange);
  const faPct = faPctOverride ?? faPct_fig6;

  const fineAggregate = Math.round(totalAggregate * faPct / 100);
  const coarseAggregate = Math.round(totalAggregate - fineAggregate);

  return {
    faPct_fig6,
    faPct,
    usingOverride: faPctOverride !== null,
    fineAggregate,
    coarseAggregate,
  };
}
