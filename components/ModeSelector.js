import { motion } from "framer-motion";

export default function ModeSelector({ mode, setMode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex justify-center gap-4 mb-6"
    >
      {["diff", "int"].map((m) => (
        <motion.button
          key={m}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMode(m)}
          className={`px-6 py-3 rounded-xl text-sm font-semibold tracking-wide
            ${mode === m
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-gray-300"
            }`}
        >
          {m === "diff" ? "Differentiate" : "Integrate"}
        </motion.button>
      ))}
    </motion.div>
  );
}
