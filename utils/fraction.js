// Fraction utilities
export function simplify({ num, den }) {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(Math.abs(num), Math.abs(den));
  return { num: num / g, den: den / g };
}

export function multiply(a, b) {
  return simplify({ num: a.num * b.num, den: a.den * b.den });
}

export function divide(a, b) {
  return simplify({ num: a.num * b.den, den: a.den * b.num });
}

export function toString(frac) {
  if (!frac) return "0";
  if (typeof frac === "number") return frac.toString();
  const { num, den } = frac;
  if (den === 1) return `${num}`;
  return `${num}/${den}`;
}
