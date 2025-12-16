import { motion } from "framer-motion";

interface ConnectorProps {
  d: string;
  show: boolean;
  delay?: number;
  gradientId: string;
}

const Connector = ({ d, show, delay = 0, gradientId }: ConnectorProps) => {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={`url(#${gradientId})`}
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: show ? 1 : 0,
        opacity: show ? 1 : 0,
      }}
      transition={{ duration: 0.5, delay }}
    />
  );
};

export default Connector;
