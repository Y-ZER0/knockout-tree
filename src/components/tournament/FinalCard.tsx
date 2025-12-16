import { motion } from "framer-motion";
import ieeeCupLogo from "@/assets/ieee-cup-logo.png";

interface FinalCardProps {
  delay?: number;
  teams?: (string | null)[];
  winner?: string | null;
}

const FinalCard = ({
  delay = 0.5,
  teams = [],
  winner = null,
}: FinalCardProps) => {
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
            className="h-10 mx-auto mb-2 brightness-0 invert"
          />
          <div className="text-lg font-montserrat font-bold mb-2">FINAL</div>

          {/* Teams Display */}
          {teams.length > 0 && (
            <div className="space-y-2 mb-3">
              {teams.map((team, idx) =>
                team ? (
                  <div
                    key={idx}
                    className={`flex items-center justify-center p-2 rounded-lg transition-all ${
                      winner === team
                        ? "bg-secondary/30 border-2 border-secondary"
                        : "bg-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          winner === team ? "bg-secondary" : "bg-white/20"
                        }`}
                      >
                        <span
                          className={`text-[8px] font-bold ${
                            winner === team
                              ? "text-secondary-foreground"
                              : "text-primary-foreground"
                          }`}
                        >
                          {winner === team ? "👑" : team.charAt(0)}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-medium font-montserrat ${
                          winner === team
                            ? "text-secondary font-bold"
                            : "text-primary-foreground"
                        }`}
                      >
                        {team}
                      </span>
                    </div>
                    {winner === team && (
                      <span className="ml-2 text-xs font-bold text-secondary">
                        🏆 CHAMPION
                      </span>
                    )}
                  </div>
                ) : (
                  // Placeholder for an empty team slot
                  <div
                    key={idx}
                    className="flex items-center justify-center p-2 rounded-lg bg-white/5 animate-pulse"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-muted"></div>
                      <div className="h-4 w-24 bg-muted rounded"></div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}

          {!winner && (
            <div className="text-xs font-medium opacity-90 font-montserrat">
              Winner Takes it All
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FinalCard;
