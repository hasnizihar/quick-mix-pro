export function calcStage4(inputs) {
  const { freeWater, cement, relDensity, densityOverride } = inputs;

  const density_est = Math.round(
    (relDensity * 1000) - (freeWater * 0.15 * relDensity) - 20
  );

  const density = densityOverride ?? density_est;

  const totalAggregate = density - cement - freeWater;

  return {
    density_est,
    density,
    totalAggregate,
    usingOverride: densityOverride !== null,
  };
}
