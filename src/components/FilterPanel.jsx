import { motion } from 'framer-motion';

export default function FilterPanel({ categories, activeCategory, onCategoryChange, levels, activeLevel, onLevelChange }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-surface-300 mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeCategory === cat.name
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {levels && (
        <div>
          <h3 className="text-sm font-semibold text-surface-300 mb-3">Level</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onLevelChange('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeLevel === 'all'
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'
              }`}
            >
              All Levels
            </button>
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => onLevelChange(level)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeLevel === level
                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                    : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
