import { motion } from "framer-motion";

interface TeamCardProps {
  label: string;
  index: number;
  isWinner?: boolean;
}

const TeamCard = ({ label, index, isWinner = false }: TeamCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      className={`team-card flex items-center h-14 w-full max-w-[260px] cursor-pointer ${
        isWinner ? "ring-2 ring-secondary" : ""
      }`}
    >
      {/* Team name section */}
      <div className="flex-1 px-4 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
          <span className="text-[10px] font-bold text-primary">
            {label.charAt(0)}
          </span>
        </div>
        <span className="font-semibold text-foreground tracking-wide uppercase text-xs font-montserrat">
          {label}
        </span>
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-border" />
      
      {/* Score/Badge section */}
      <div className="w-14 h-full gradient-primary flex items-center justify-center flex-shrink-0 rounded-r-[14px]">
        <span className="font-bold text-primary-foreground text-sm">—</span>
      </div>
    </motion.div>
  );
};

export default TeamCard;