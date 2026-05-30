import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiLightningBolt, HiArrowRight, HiStar } from 'react-icons/hi';

export default function RecommendationCard({ course, reason, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/course/${course.id}`} className="block group">
        <div className="glass-light rounded-xl p-4 card-hover relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-primary-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-start gap-4">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-20 h-14 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <HiLightningBolt className="w-3.5 h-3.5 text-primary-400" />
                <span className="text-xs text-primary-400 font-medium">AI Recommended</span>
              </div>
              <h3 className="text-white font-medium text-sm truncate group-hover:text-primary-300 transition-colors">
                {course.title}
              </h3>
              {reason && (
                <p className="text-surface-500 text-xs mt-1 line-clamp-1">{reason}</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <span className="flex items-center gap-1 text-xs text-surface-400">
                  <HiStar className="w-3 h-3 text-yellow-400" /> {course.rating}
                </span>
                <span className="text-xs text-surface-500">{course.level}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
