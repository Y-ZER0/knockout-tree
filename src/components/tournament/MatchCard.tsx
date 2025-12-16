// src/components/MatchCard.tsx
import { motion } from "framer-motion";

interface MatchCardProps {
  teams: (string | null)[];
  roundIndex: number;
  matchIndex: number;
  isSingleTeam?: boolean;
  winner?: string | null;
}

const MatchCard = ({
  teams,
  roundIndex,
  matchIndex,
  isSingleTeam = false,
  winner = null,
}: MatchCardProps) => {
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
          {isSingleTeam ? "Bye Round" : `Match ${matchIndex + 1}`}
        </div>

        <div className="space-y-2">
          {teams.map((team, idx) =>
            team ? (
              <div
                key={idx}
                className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                  winner === team
                    ? "bg-secondary/20 border-2 border-secondary"
                    : "bg-transparent"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      winner === team ? "bg-secondary" : "bg-accent"
                    }`}
                  >
                    <span
                      className={`text-[8px] font-bold ${
                        winner === team
                          ? "text-secondary-foreground"
                          : "text-primary"
                      }`}
                    >
                      {winner === team ? "✓" : team.charAt(0)}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-medium font-montserrat ${
                      winner === team
                        ? "text-secondary font-bold"
                        : "text-foreground"
                    }`}
                  >
                    {team}
                  </span>
                </div>
                {winner === team && (
                  <span className="text-xs font-bold text-secondary">WIN</span>
                )}
              </div>
            ) : (
              // Placeholder for an empty team slot
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg animate-pulse"
              >
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-muted"></div>
                  <div className="h-4 w-24 bg-muted rounded"></div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MatchCard;
