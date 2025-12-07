import { motion } from "framer-motion";

interface MatchCardProps {
  teams: string[];
  roundIndex: number;
  matchIndex: number;
  isSingleTeam?: boolean;
}

const MatchCard = ({ teams, roundIndex, matchIndex, isSingleTeam = false }: MatchCardProps) => {
  const delay = 0.3 + matchIndex * 0.1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      className="match-card w-full p-4 cursor-pointer hover-glow transition-all duration-300"
    >
      <div className="pl-3">
        <div className="text-[10px] font-bold text-secondary uppercase tracking-wider mb-2 font-montserrat">
          {isSingleTeam ? "Bye Round" : `Semifinal ${matchIndex + 1}`}
        </div>
        
        <div className="space-y-2">
          {teams.map((team, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                  <span className="text-[8px] font-bold text-primary">
                    W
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
      </div>
    </motion.div>
  );
};

export default MatchCard;