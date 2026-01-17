export function detectRule(term, totalTerms) {
  if (term.power === 0) return "Constant Rule";

  const coeffIsOne = term.coeff.num === 1 && term.coeff.den === 1;
  if (!coeffIsOne) return "Constant Multiple Rule + Power Rule";

  if (totalTerms > 1) return "Sum Rule";

  return "Power Rule";
}
