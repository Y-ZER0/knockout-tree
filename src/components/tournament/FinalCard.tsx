import { motion } from "framer-motion";

interface FinalCardProps {
  delay?: number;
}

const FinalCard = ({ delay = 0.5 }: FinalCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="final-card w-full p-5 cursor-pointer animate-pulse-glow"
    >
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.2, duration: 0.4 }}
        >
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 mb-1">
            Championship
          </div>
          <div className="text-xl font-poppins font-bold mb-1">
            🏆 FINAL
          </div>
          <div className="text-xs font-medium opacity-90">
            Winner Takes All
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FinalCard;
