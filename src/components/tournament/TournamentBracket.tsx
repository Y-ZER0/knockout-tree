import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { collection, doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import TeamCard from "./TeamCard";
import MatchCard from "./MatchCard";
import FinalCard from "./FinalCard";
import ieeeCupLogo from "@/assets/ieee-cup-logo.png";

// --- 1. Helper Component for Square/Orthogonal Connectors ---
interface BracketConnectorProps {
  yTop: number; // Y center of Top Team
  yBottom: number; // Y center of Bottom Team
  yMerge: number; // Y center of the Match (where they meet)
  yTarget: number; // Y position of the destination (Next Round)
  winner: string | null;
  team1: string | null;
  team2: string | null;
  xStart?: number; // Leftmost X (card edge)
  xEnd?: number; // Rightmost X (next card edge)
  xMerge?: number; // X position where the bracket handles merge
  xTurn?: number; // X position where the output line turns vertically
}

const BracketConnector = ({
  yTop,
  yBottom,
  yMerge,
  yTarget,
  winner,
  team1,
  team2,
  xStart = 0,
  xEnd = 70,
  xMerge = 20,
  xTurn = 45,
}: BracketConnectorProps) => {
  // Determine active states based on winner
  const isTeam1Winner = winner && team1 && winner === team1;
  const isTeam2Winner = winner && team2 && winner === team2;
  const hasWinner = !!winner;

  // Design Constants
  const activeColor = "#FFD700"; // Gold/Yellow for winners
  const inactiveColor = "rgba(255, 255, 255, 0.2)"; // Low opacity gray for inactive
  const strokeWidth = 2;

  return (
    <g>
      {/* 1. Top Bracket Arm (Team 1 -> Merge V-Line) */}
      <path
        d={`M ${xStart} ${yTop} L ${xMerge} ${yTop} L ${xMerge} ${yMerge}`}
        fill="none"
        stroke={isTeam1Winner ? activeColor : inactiveColor}
        strokeWidth={strokeWidth}
        style={{ transition: "stroke 0.3s ease" }}
      />

      {/* 2. Bottom Bracket Arm (Team 2 -> Merge V-Line) */}
      <path
        d={`M ${xStart} ${yBottom} L ${xMerge} ${yBottom} L ${xMerge} ${yMerge}`}
        fill="none"
        stroke={isTeam2Winner ? activeColor : inactiveColor}
        strokeWidth={strokeWidth}
        style={{ transition: "stroke 0.3s ease" }}
      />

      {/* 3. Output Line (Merge Point -> Destination) 
          This is the "ONE line" that comes after each match. 
          It travels Horizontal -> Vertical -> Horizontal */}
      <path
        d={`M ${xMerge} ${yMerge} L ${xTurn} ${yMerge} L ${xTurn} ${yTarget} L ${xEnd} ${yTarget}`}
        fill="none"
        stroke={hasWinner ? activeColor : inactiveColor}
        strokeWidth={strokeWidth}
        style={{ transition: "stroke 0.3s ease" }}
      />

      {/* Optional: Winner Dot at Merge Point */}
      {hasWinner && (
        <circle cx={xMerge} cy={yMerge} r="2.5" fill={activeColor} />
      )}
    </g>
  );
};

// --- 2. Simple Line Connector for Rounds that are already Matches (Semi -> Final) ---
interface SimpleConnectorProps {
  yStart: number;
  yTarget: number;
  isActive: boolean;
  xStart?: number;
  xEnd?: number;
  xTurn?: number;
}

const SimpleConnector = ({
  yStart,
  yTarget,
  isActive,
  xStart = 0,
  xEnd = 70,
  xTurn = 35,
}: SimpleConnectorProps) => {
  const activeColor = "#FFD700";
  const inactiveColor = "rgba(255, 255, 255, 0.2)";

  return (
    <path
      d={`M ${xStart} ${yStart} L ${xTurn} ${yStart} L ${xTurn} ${yTarget} L ${xEnd} ${yTarget}`}
      fill="none"
      stroke={isActive ? activeColor : inactiveColor}
      strokeWidth="2"
      style={{ transition: "stroke 0.3s ease" }}
    />
  );
};

// --- 3. Main Logic ---

interface AdvancementPopupProps {
  team: string;
  nextRound: string;
  isVisible: boolean;
  onClose: () => void;
}

const AdvancementPopup = ({
  team,
  nextRound,
  isVisible,
  onClose,
}: AdvancementPopupProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            className="bg-card border border-border p-8 rounded-2xl shadow-2xl max-w-md w-full text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
            <div className="text-5xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold text-secondary mb-2">VICTORY!</h2>
            <p className="text-lg text-foreground">
              <span className="font-bold text-primary">{team}</span> advances to{" "}
              <span className="font-bold text-primary">{nextRound}</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface Match {
  team1: string | null;
  team2: string | null;
  winner: string | null;
}
interface RoundData {
  [matchId: string]: Match;
}
interface TournamentData {
  "round-1": RoundData;
  semifinals: RoundData;
  final: RoundData;
}

const TournamentBracket = () => {
  const [tournamentData, setTournamentData] = useState<TournamentData>({
    "round-1": {},
    semifinals: {},
    final: {},
  });

  const [popup, setPopup] = useState({
    isVisible: false,
    team: "",
    nextRound: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [previousWinners, setPreviousWinners] = useState<{
    [key: string]: string | null;
  }>({});

  useEffect(() => {
    // ... (Keep existing Firestore logic identical to your file) ...
    const checkForAdvancement = (
      roundData: RoundData,
      roundKey: string,
      nextRoundName: string
    ) => {
      Object.entries(roundData).forEach(([matchId, match]) => {
        const key = `${roundKey}-${matchId}`;
        if (match.winner && previousWinners[key] !== match.winner) {
          setPreviousWinners((prev) => ({ ...prev, [key]: match.winner }));
          setPopup({
            isVisible: true,
            team: match.winner,
            nextRound: nextRoundName,
          });
        }
      });
    };

    const roundsRef = collection(
      db,
      "tournament",
      "active-tournament",
      "rounds"
    );

    // Listeners
    const unsubR1 = onSnapshot(doc(roundsRef, "round-1"), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as RoundData;
        setTournamentData((prev) => ({ ...prev, "round-1": data }));
        setIsLoading(false);
        checkForAdvancement(data, "round-1", "Semifinals");
      } else setIsLoading(false);
    });
    const unsubSemi = onSnapshot(doc(roundsRef, "semifinals"), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as RoundData;
        setTournamentData((prev) => ({ ...prev, semifinals: data }));
        checkForAdvancement(data, "semifinals", "Final");
      }
    });
    const unsubFinal = onSnapshot(doc(roundsRef, "final"), (snap) => {
      if (snap.exists()) {
        const data = snap.data() as RoundData;
        setTournamentData((prev) => ({ ...prev, final: data }));
        checkForAdvancement(data, "final", "Champion");
      }
    });

    return () => {
      unsubR1();
      unsubSemi();
      unsubFinal();
    };
  }, [previousWinners, isLoading]);

  const getMatch = (round: keyof TournamentData, matchId: string) =>
    tournamentData[round]?.[matchId] || {
      team1: null,
      team2: null,
      winner: null,
    };

  const r1m1 = getMatch("round-1", "match-1");
  const r1m2 = getMatch("round-1", "match-2");
  const r1m3 = getMatch("round-1", "match-3");
  const semi1 = getMatch("semifinals", "match-1");
  const semi2 = getMatch("semifinals", "match-2");
  const final = getMatch("final", "match-1");

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center">
      <AdvancementPopup
        team={popup.team}
        nextRound={popup.nextRound}
        isVisible={popup.isVisible}
        onClose={() => setPopup({ ...popup, isVisible: false })}
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <img src={ieeeCupLogo} alt="Logo" className="h-20 mx-auto mb-4" />
        <h1 className="text-3xl font-bold font-montserrat text-foreground">
          Tournament{" "}
          <span className="bg-gradient-to-r from-[#FAA41A] to-[#FFD883] bg-clip-text text-transparent">
            Bracket
          </span>
        </h1>
        <p className="text-muted-foreground text-sm font-medium tracking-wide font-montserrat">
          6 Teams • 3 Rounds • 1 Champion
        </p>
      </motion.div>

      <div className="overflow-x-auto pb-12 w-full flex justify-center">
        <div
          className="flex items-start gap-0 relative"
          style={{ minWidth: "900px" }}
        >
          {/* --- COLUMN 1: ROUND 1 --- */}
          <div className="flex flex-col w-[240px]">
            {/* Header */}
            <div className="text-center text-xs font-bold text-secondary tracking-widest uppercase mb-6">
              Round 1
            </div>

            {/* Match 1 */}
            <div className="flex flex-col gap-1 mb-8 relative">
              <TeamCard
                label={r1m1.team1}
                index={0}
                isWinner={r1m1.winner === r1m1.team1}
              />
              <TeamCard
                label={r1m1.team2}
                index={1}
                isWinner={r1m1.winner === r1m1.team2}
              />
            </div>

            {/* Match 2 */}
            <div className="flex flex-col gap-1 mb-8 relative">
              <TeamCard
                label={r1m2.team1}
                index={2}
                isWinner={r1m2.winner === r1m2.team1}
              />
              <TeamCard
                label={r1m2.team2}
                index={3}
                isWinner={r1m2.winner === r1m2.team2}
              />
            </div>

            {/* Match 3 (Spacer to push it down visually to match logic) */}
            <div className="flex flex-col gap-1 mt-10 relative">
              <TeamCard
                label={r1m3.team1}
                index={4}
                isWinner={r1m3.winner === r1m3.team1}
              />
              <TeamCard
                label={r1m3.team2}
                index={5}
                isWinner={r1m3.winner === r1m3.team2}
              />
            </div>
          </div>

          {/* --- CONNECTOR COLUMN 1 (R1 -> SEMI) --- */}
          <div className="w-[70px] h-[450px] relative flex-shrink-0">
            <svg className="absolute inset-0 w-full h-full overflow-visible">
              {/* Connect R1 Match 1 to Semi 1 Top Slot */}
              <BracketConnector
                yTop={70}
                yBottom={130}
                yMerge={100}
                yTarget={100} // Target hits upper part of Semi card
                winner={r1m1.winner}
                team1={r1m1.team1}
                team2={r1m1.team2}
                xMerge={30}
                xTurn={30}
              />

              {/* Connect R1 Match 2 to Semi 1 Bottom Slot */}
              <BracketConnector
                yTop={220}
                yBottom={280}
                yMerge={250}
                yTarget={160} // Target hits lower part of Semi card
                winner={r1m2.winner}
                team1={r1m2.team1}
                team2={r1m2.team2}
                xMerge={30}
                xTurn={50}
              />

              {/* Connect R1 Match 3 to Semi 2 (Winner takes slot) */}
              <BracketConnector
                yTop={405}
                yBottom={465}
                yMerge={434}
                yTarget={434} // Target hits Semi 2 center
                winner={r1m3.winner}
                team1={r1m3.team1}
                team2={r1m3.team2}
                xMerge={30}
                xTurn={50}
              />
            </svg>
          </div>

          {/* --- COLUMN 2: SEMIFINALS --- */}
          <div className="flex flex-col w-[260px]">
            <div className="text-center text-xs font-bold text-secondary tracking-widest uppercase mb-6">
              Semifinals
            </div>

            {/* Semi Match 1 (Receives R1M1 & R1M2) */}
            <div className="mt-[15px] mb-[90px]">
              <MatchCard
                teams={[semi1.team1, semi1.team2]}
                roundIndex={1}
                matchIndex={0}
                winner={semi1.winner}
              />
            </div>

            {/* Semi Match 2 (Receives R1M3) */}
            <div className="mt-[45px]">
              <MatchCard
                teams={[semi2.team1, semi2.team2]}
                roundIndex={1}
                matchIndex={1}
                winner={semi2.winner}
              />
            </div>
          </div>

          {/* --- CONNECTOR COLUMN 2 (SEMI -> FINAL) --- */}
          <div className="w-[70px] h-[450px] relative flex-shrink-0">
            <svg className="absolute inset-0 w-full h-full overflow-visible">
              {/* Semi 1 (Top) -> Final Top Slot */}
              <SimpleConnector
                yStart={120} // Approx center of Semi 1
                yTarget={250} // Top slot of Final
                isActive={!!semi1.winner}
                xTurn={35}
              />

              {/* Semi 2 (Bottom) -> Final Bottom Slot */}
              {/* Shifted xTurn to 55 for "length design consistency" as requested */}
              <SimpleConnector
                yStart={400} // Approx center of Semi 2
                yTarget={250} // Bottom slot of Final
                isActive={!!semi2.winner}
                xTurn={35}
              />
            </svg>
          </div>

          {/* --- COLUMN 3: FINAL --- */}
          <div className="flex flex-col w-[260px]">
            <div className="text-center text-xs font-bold text-secondary tracking-widest uppercase mb-6">
              Final
            </div>

            <div className="mt-[100px]">
              <FinalCard
                teams={[final.team1, final.team2]}
                winner={final.winner}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentBracket;
