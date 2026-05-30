import { motion } from 'framer-motion';
import { HiCheckCircle, HiXCircle, HiClock, HiLightningBolt } from 'react-icons/hi';

export default function QuizCard({ question, index, selected, onSelect, showResult, timeLeft }) {
  const isCorrect = selected === question.correct;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="glass-light rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium text-primary-400 bg-primary-400/10 px-3 py-1 rounded-lg">
          Question {index + 1}
        </span>
        {timeLeft !== undefined && (
          <span className="flex items-center gap-1 text-xs text-surface-400">
            <HiClock className="w-3.5 h-3.5" /> {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
        )}
      </div>

      <h3 className="text-white font-semibold text-lg mb-6">{question.question}</h3>

      <div className="space-y-3">
        {question.options.map((option, i) => {
          let optionClass = 'bg-surface-800/50 border-surface-700/50 text-surface-200 hover:border-primary-500/30 hover:bg-primary-500/5';

          if (showResult) {
            if (i === question.correct) {
              optionClass = 'bg-accent-500/10 border-accent-500/30 text-accent-300';
            } else if (i === selected && i !== question.correct) {
              optionClass = 'bg-red-500/10 border-red-500/30 text-red-300';
            } else {
              optionClass = 'bg-surface-800/30 border-surface-700/30 text-surface-500';
            }
          } else if (selected === i) {
            optionClass = 'bg-primary-500/10 border-primary-500/30 text-primary-200';
          }

          return (
            <button
              key={i}
              onClick={() => !showResult && onSelect(i)}
              disabled={showResult}
              className={`w-full text-left px-5 py-3.5 rounded-xl border transition-all text-sm font-medium ${optionClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{option}</span>
                {showResult && i === question.correct && <HiCheckCircle className="w-5 h-5 text-accent-400 flex-shrink-0" />}
                {showResult && i === selected && i !== question.correct && <HiXCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
              </div>
            </button>
          );
        })}
      </div>

      {showResult && question.explanation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 p-4 rounded-xl bg-primary-500/5 border border-primary-500/10"
        >
          <p className="text-xs font-semibold text-primary-400 mb-1 flex items-center gap-1">
            <HiLightningBolt className="w-3.5 h-3.5" /> Explanation
          </p>
          <p className="text-sm text-surface-300">{question.explanation}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
