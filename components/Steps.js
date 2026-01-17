import { toString } from "../utils/fraction";
import { motion } from "framer-motion";

export default function Steps({ steps }) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4 text-center">Step-by-Step Solution</h2>

      {steps.map((step, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card mb-4"
        >
          <p className="text-sm text-indigo-400 mb-2">
            Term: {step.term.coeff ? toString(step.term.coeff) : "0"}{step.term.power > 0 ? `x^${step.term.power}` : ""}
          </p>

          <p className="text-sm mb-3">
            <span className="text-gray-400">Rule Applied:</span>{" "}
            <span className="font-semibold">{step.rule}</span>
          </p>

          <ul className="list-disc ml-6 space-y-1 text-gray-200">
            {step.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
