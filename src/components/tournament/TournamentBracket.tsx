import { motion } from "framer-motion";
import TeamCard from "./TeamCard";
import MatchCard from "./MatchCard";
import FinalCard from "./FinalCard";
import ieeeCupLogo from "@/assets/ieee-cup-logo.png";

const teams = ["CS", "CIS", "CYS", "AI", "BIT", "DS"];

const TournamentBracket = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8 overflow-x-auto">
      {/* Background subtle pattern */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
            backgroundSize: "40px 40px"
          }}
        />
      </div>

      {/* Header with Logo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <motion.img 
          src={ieeeCupLogo} 
          alt="ITEEE CUP III Logo" 
          className="h-20 md:h-24 mx-auto mb-3"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />
        <h1 className="text-2xl md:text-3xl font-montserrat font-bold text-foreground mb-1">
          Tournament <span className="text-gradient">Bracket</span>
        </h1>
        <p className="text-muted-foreground text-sm font-medium tracking-wide">
          6 Teams • 3 Rounds • 1 Champion
        </p>
      </motion.div>

      {/* Bracket Container - Flexbox Layout */}
      <div className="mx-auto overflow-x-auto pb-8">
        <div className="flex items-start gap-4" style={{ minWidth: '880px', maxWidth: '960px', margin: '0 auto' }}>
          
          {/* Round 1 Column */}
          <div className="flex flex-col flex-shrink-0" style={{ width: '200px' }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="text-center mb-3"
            >
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-secondary">
                Round 1
              </span>
            </motion.div>
            
            {/* Match 1: CS vs CIS */}
            <div className="flex flex-col gap-1">
              <TeamCard label={teams[0]} index={0} />
              <TeamCard label={teams[1]} index={1} />
            </div>
            
            {/* Match 2: CYS vs AI */}
            <div className="flex flex-col gap-1 mt-3">
              <TeamCard label={teams[2]} index={2} />
              <TeamCard label={teams[3]} index={3} />
            </div>
            
            {/* Match 3: BIT vs DS */}
            <div className="flex flex-col gap-1 mt-10">
              <TeamCard label={teams[4]} index={4} />
              <TeamCard label={teams[5]} index={5} />
            </div>
          </div>

          {/* Connector Column 1 */}
          <div className="flex-shrink-0 relative" style={{ width: '70px', height: '380px' }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 70 380">
              <defs>
                <linearGradient id="og1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6D2E2E" />
                  <stop offset="100%" stopColor="#FAA41A" />
                </linearGradient>
              </defs>
              {/* Match 1 to Semi 1 */}
              <motion.path
                d="M 0 50 C 35 50 35 75 70 75"
                fill="none"
                stroke="url(#og1)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              />
              {/* Match 2 to Semi 1 */}
              <motion.path
                d="M 0 140 C 35 140 35 75 70 75"
                fill="none"
                stroke="url(#og1)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.35 }}
              />
              {/* Match 3 to Semi 2 */}
              <motion.path
                d="M 0 295 C 35 295 35 295 70 295"
                fill="none"
                stroke="url(#og1)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              />
            </svg>
          </div>

          {/* Semifinals Column */}
          <div className="flex flex-col flex-shrink-0" style={{ width: '220px' }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-center mb-3"
            >
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-secondary">
                Semifinals
              </span>
            </motion.div>
            
            <div className="mt-3">
              <MatchCard 
                teams={["CS / CIS", "CYS / AI"]} 
                roundIndex={1} 
                matchIndex={0} 
              />
            </div>
            
            <div className="mt-[100px]">
              <MatchCard 
                teams={["BIT / DS"]} 
                roundIndex={1} 
                matchIndex={1}
                isSingleTeam
              />
            </div>
          </div>

          {/* Connector Column 2 */}
          <div className="flex-shrink-0 relative" style={{ width: '70px', height: '380px' }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 70 380">
              <defs>
                <linearGradient id="og2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6D2E2E" />
                  <stop offset="100%" stopColor="#FAA41A" />
                </linearGradient>
              </defs>
              {/* Semi 1 to Final */}
              <motion.path
                d="M 0 75 C 35 75 35 180 70 180"
                fill="none"
                stroke="url(#og2)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              />
              {/* Semi 2 to Final */}
              <motion.path
                d="M 0 295 C 35 295 35 180 70 180"
                fill="none"
                stroke="url(#og2)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.55 }}
              />
            </svg>
          </div>

          {/* Final Column */}
          <div className="flex flex-col flex-shrink-0" style={{ width: '220px' }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-center mb-3"
            >
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-secondary">
                Final
              </span>
            </motion.div>
            
            <div className="mt-[115px]">
              <FinalCard delay={0.6} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <p className="text-xs text-muted-foreground font-montserrat">
          Hover over teams to interact
        </p>
      </motion.div>
    </div>
  );
};

export default TournamentBracket;