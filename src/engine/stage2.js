import { BRE_TABLE_3 } from '../data/breTable3.js';

export function calcStage2(inputs) {
  const { slumpRange, maxAggSize, coarseAggType, fineAggType } = inputs;

  const sizeTable = BRE_TABLE_3[maxAggSize];
  if (!sizeTable) throw new Error(`No Table 3 data for agg size: ${maxAggSize}`);

  let freeWater;
  let mixedTypes = coarseAggType !== fineAggType;

  let Wf = sizeTable[fineAggType][slumpRange];
  let Wc = sizeTable[coarseAggType][slumpRange];

  if (!mixedTypes) {
    freeWater = Wc;
  } else {
    freeWater = Math.round((2 / 3) * Wf + (1 / 3) * Wc);
  }

  return {
    freeWater,
    mixedTypes,
    Wf,
    Wc,
  };
}
