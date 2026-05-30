import { motion, AnimatePresence } from 'framer-motion';
import { HiLightningBolt } from 'react-icons/hi';

export default function AchievementPopup({ achievement, onClose }) {
  if (!achievement) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.8 }}
        className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] w-80"
      >
        <div className="glass rounded-2xl p-5 text-center shadow-2xl shadow-primary-500/20">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-3 shadow-lg">
            <HiLightningBolt className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-white font-bold text-lg mb-1">{achievement.title}</h3>
          <p className="text-surface-400 text-sm mb-2">{achievement.description}</p>
          <p className="text-primary-400 font-bold text-lg">+{achievement.xp} XP</p>
          <button
            onClick={onClose}
            className="mt-3 text-xs text-surface-500 hover:text-white transition-colors"
          >
            Dismiss
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
