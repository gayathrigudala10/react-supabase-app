import { motion } from 'framer-motion';

export default function ProgressBar({ value, size = 'md', showLabel = true, className = '' }) {
  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-surface-400">Progress</span>
          <span className="text-xs font-semibold text-primary-400">{value}%</span>
        </div>
      )}
      <div className={`w-full ${sizes[size]} bg-surface-800 rounded-full overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
        />
      </div>
    </div>
  );
}
