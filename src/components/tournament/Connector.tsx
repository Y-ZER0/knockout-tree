import { motion } from "framer-motion";

interface ConnectorProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay?: number;
}

const Connector = ({ startX, startY, endX, endY, delay = 0.5 }: ConnectorProps) => {
  const midX = startX + (endX - startX) / 2;
  
  const pathD = `M ${startX} ${startY} 
                 C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;

  return (
    <motion.path
      d={pathD}
      fill="none"
      stroke="url(#orangeGradient)"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ 
        pathLength: { duration: 0.8, delay, ease: "easeInOut" },
        opacity: { duration: 0.3, delay }
      }}
    />
  );
};

export default Connector;
