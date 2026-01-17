import { divide, simplify, toString } from "./fraction";

export function integrate(terms) {
  return terms.map(term => {
    let steps = [];

    if (term.power === 0) {
      steps.push("Using Constant Rule:");
      steps.push("∫ a dx = a·x");
      steps.push(`Given term: ${toString(term.coeff)}`);
      steps.push(`Result: ${toString(term.coeff)}x`);
      return { coeff: { ...term.coeff }, power: 1, steps };
    }

    steps.push("Using Constant Multiple Rule with Power Rule:");
    steps.push("∫ a·xⁿ dx = a · (xⁿ⁺¹ / (n + 1))");
    steps.push(`Given term: ${toString(term.coeff)}x^${term.power}`);

    const newPower = term.power + 1;
    steps.push(`Increase power: ${term.power} + 1 = ${newPower}`);

    const newCoeff = divide(term.coeff, { num: newPower, den: 1 });
    const simplifiedCoeff = simplify(newCoeff);

    steps.push(`Divide coefficient by new power: ${toString(term.coeff)} ÷ ${newPower} = ${toString(simplifiedCoeff)}`);
    steps.push(`Result: ${toString(simplifiedCoeff)}x^${newPower}`);

    return { coeff: simplifiedCoeff, power: newPower, steps };
  });
}
