// src/components/AdvancementPopup.tsx
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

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
      const timer = setTimeout(() => {
        onClose();
      }, 4000); // Auto-close after 4 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Popup - Centered with Brand Colors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-gradient-to-br from-primary to-primary/80 border-2 border-secondary rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4"
          >
            {/* Trophy Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="text-center mb-4"
            >
              <div className="text-6xl">🏆</div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-center text-secondary mb-2 font-montserrat"
            >
              TEAM ADVANCED!
            </motion.h2>

            {/* Team Name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center mb-4"
            >
              <div className="text-3xl font-bold text-white mb-2 font-montserrat">
                {team}
              </div>
              <div className="text-sm text-muted-foreground">advances to</div>
              <div className="text-xl font-semibold text-accent mt-1 font-montserrat">
                {nextRound}
              </div>
            </motion.div>

            {/* Confetti Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center text-4xl mb-4"
            >
              🎉 🎊 ✨
            </motion.div>

            {/* Close Button with Brand Gradient */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-accent text-primary-foreground font-bold rounded-lg transition-all font-montserrat"
            >
              Continue
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AdvancementPopup;
