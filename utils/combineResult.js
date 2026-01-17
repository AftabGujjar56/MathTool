import { toString } from "./fraction";

export function combineTerms(terms, mode) {
  const valid = terms.filter(t => t.coeff.num !== 0);
  if (valid.length === 0) return "0";

  let result = valid.map(t => {
    const c = toString(t.coeff);
    if (t.power === 0) return c;
    if (t.power === 1) return `${c}x`;
    return `${c}x^${t.power}`;
  }).join(" + ").replace(/\+\s-\s/g, "- ");

  if (mode === "int") result += " + C";
  return result;
}
