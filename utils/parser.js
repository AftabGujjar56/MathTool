// Parse function input into {coeff, power}
function normalizeInput(input) {
  return input
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁴/g, "^4")
    .replace(/⁵/g, "^5");
}

function parseFraction(value) {
  if (!value || value === "+") return { num: 1, den: 1 };
  if (value === "-") return { num: -1, den: 1 };
  if (value.includes("/")) {
    const [n, d] = value.split("/").map(Number);
    return { num: n, den: d };
  }
  return { num: Number(value), den: 1 };
}

export function parseFunction(input) {
  if (!input) return [];

  const cleaned = normalizeInput(input).replace(/\s+/g, "");
  const terms = cleaned.match(/[+-]?[^+-]+/g) || [];
  

  return terms.map(term => {
    if (term.includes("x")) {
      const [c, p] = term.split("x");
      return {
        coeff: parseFraction(c),
        
        power: p?.startsWith("^") ? Number(p.slice(1)) : 1
      };
    }
    return { coeff: parseFraction(term), power: 0 };
  });
}
