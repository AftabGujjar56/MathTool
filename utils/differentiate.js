import { multiply, simplify, toString } from "./fraction";

export function differentiate(terms) {
  return terms.map(term => {
    let steps = [];

    if (term.power === 0) {
      steps.push("Derivative of constant is 0");
      return { coeff: { num: 0, den: 1 }, power: 0, steps };
    }

    steps.push("Using Constant Multiple Rule with Power Rule:");
    steps.push("d/dx (a·xⁿ) = a·n·xⁿ⁻¹");
    steps.push(`Given term: ${toString(term?.coeff)}x^${term.power}`);

    const newCoeff = multiply(term.coeff, { num: term.power, den: 1 });
    steps.push(`Multiply coefficient by power: ${toString(term.coeff)} * ${term.power} = ${toString(newCoeff)}`);
    steps.push(`Subtract the power n-1: ${term.power - 1}`)
    steps.push(`Result: ${toString(newCoeff)}x^${term.power - 1}`);

    return { coeff: simplify(newCoeff), power: term.power - 1, steps };
  });
}
