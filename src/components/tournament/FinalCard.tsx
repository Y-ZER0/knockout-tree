import { motion } from "framer-motion";
import ieeeCupLogo from "@/assets/ieee-cup-logo.png";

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
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-90 mb-1 font-montserrat">
            Championship
          </div>
          <img 
            src={ieeeCupLogo} 
            alt="Trophy" 
            className="h-10 mx-auto mb-1 brightness-0 invert"
          />
          <div className="text-lg font-montserrat font-bold mb-1">
            FINAL
          </div>
          <div className="text-xs font-medium opacity-90 font-montserrat">
            Winner Takes All
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FinalCard;