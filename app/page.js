"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FunctionInput from "../components/FunctionInput";
import ModeSelector from "../components/ModeSelector";
import Steps from "../components/Steps";
import Graph from "../components/Graph";
import FinalAnswer from "../components/FinalAnswer";

import { combineTerms } from "../utils/combineResult";
import { parseFunction } from "../utils/parser";
import { detectRule } from "../utils/rules";
import { differentiate } from "../utils/differentiate";
import { integrate } from "../utils/integrate";

export default function Home() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("diff");
  const [steps, setSteps] = useState([]);
  const [resultTerms, setResultTerms] = useState([]);
  const [finalAnswer, setFinalAnswer] = useState("");

  const calculate = () => {
    const parsed = parseFunction(input);

    if (parsed.length === 0) {
      alert("Please enter a valid mathematical function.");
      return;
    }

    const processed = mode === "diff" ? differentiate(parsed) : integrate(parsed);

    const stepData = processed.map((termResult, i) => {
      return {
        term: termResult, // Use the processed term (power updated for integration)
        rule: termResult.power === 1 && parsed[i].power === 0 ? "Constant Rule" : detectRule(parsed[i], parsed.length),
        steps: termResult.steps
      };
    });
    

    setSteps(stepData);
    setResultTerms(processed);
    setFinalAnswer(combineTerms(processed, mode));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-3xl card">
        <h1 className="text-3xl font-bold text-center mb-8">
          Differentiation & Integration Tool
        </h1>

        <FunctionInput value={input} onChange={setInput} />
        <ModeSelector mode={mode} setMode={setMode} />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={calculate}
          className="w-full py-4 rounded-xl bg-emerald-600 text-white font-bold tracking-wide mb-8"
        >
          Calculate Solution
        </motion.button>

        {steps.length > 0 && <Steps steps={steps} />}
        {finalAnswer && <FinalAnswer result={finalAnswer} />}

        {resultTerms.length > 0 && (
          <div className="mt-10">
            <Graph originalFn={parseFunction(input)} resultFn={resultTerms} />
          </div>
        )}
      </div>
    </div>
  );
}
