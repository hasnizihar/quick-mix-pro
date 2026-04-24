export function calcStage3(inputs) {
  const { freeWater, wc_final, minCement, maxCement } = inputs;

  const cement_calc = Math.round(freeWater / wc_final);

  let cement_final = cement_calc;
  let modifiedWC = null;
  let limitedByMin = false;
  let limitedByMax = false;

  if (minCement !== null && cement_calc < minCement) {
    cement_final = minCement;
    modifiedWC = parseFloat((freeWater / minCement).toFixed(2));
    limitedByMin = true;
  }

  if (maxCement !== null && cement_calc > maxCement) {
    cement_final = maxCement;
    modifiedWC = parseFloat((freeWater / maxCement).toFixed(2));
    limitedByMax = true;
  }

  return {
    cement_calc,
    cement_final,
    modifiedWC,
    limitedByMin,
    limitedByMax,
    effectiveWC: modifiedWC ?? wc_final,
  };
}
