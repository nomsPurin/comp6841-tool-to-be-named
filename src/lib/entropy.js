// Eckersley's surprisal equation
export function calculateSurprisal(value, shareTable) {
  const probability = shareTable[value] ?? shareTable["_other"];
  return -Math.log2(probability);
}
