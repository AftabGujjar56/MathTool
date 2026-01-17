import { motion } from "framer-motion";

export default function FinalAnswer({ result }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="card mt-8 border border-emerald-500"
    >
      <h2 className="text-center text-lg font-semibold mb-2 text-emerald-400">
        Final Answer
      </h2>

      <p className="text-center text-2xl font-bold tracking-wide">
        {result}
      </p>
    </motion.div>
  );
}
