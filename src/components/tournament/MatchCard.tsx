import { motion } from "framer-motion";

interface MatchCardProps {
  teams: [string, string];
  roundIndex: number;
  matchIndex: number;
}

const MatchCard = ({ teams, matchIndex }: MatchCardProps) => {
  const delay = 0.3 + matchIndex * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="match-card w-full cursor-pointer hover-glow transition-all duration-300"
    >
      <div className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-2 font-montserrat px-3 pt-3">
        Semifinal {matchIndex + 1}
      </div>
      
      <div className="space-y-0">
        {teams.map((team, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-between px-3 py-2 ${
              idx === 0 ? 'border-b border-border/30' : ''
            } ${team === 'BYE' ? 'opacity-40' : ''}`}
          >
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                <span className="text-[8px] font-bold text-primary">
                  {team === 'BYE' ? '—' : 'W'}
                </span>
              </div>
              <span className="text-xs font-medium text-foreground font-montserrat">
                {team}
              </span>
            </div>
            <span className="text-xs font-bold text-muted-foreground">—</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default MatchCard;