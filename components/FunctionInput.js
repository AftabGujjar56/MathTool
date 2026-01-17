import { motion } from "framer-motion";

export default function FunctionInput({ value, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <label className="block mb-2 text-sm text-gray-300">
        Enter Mathematical Function
      </label>

      <motion.input
        whileFocus={{ scale: 1.02 }}
        className="w-full p-4 rounded-lg bg-slate-900 border border-slate-700
                   text-white placeholder-gray-400 text-lg"
        placeholder="e.g. 3x^2 + 5x - 7"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </motion.div>
  );
}
