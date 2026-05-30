import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiUsers, HiClock, HiBookmark, HiPlay } from 'react-icons/hi';
import { useProgress } from '../context/ProgressContext';
import { formatNumber, getLevelColor } from './helpers';

export default function CourseCard({ course, index = 0 }) {
  const { isEnrolled, getCourseProgress, isBookmarked, toggleBookmark } = useProgress();
  const enrolled = isEnrolled(course.id);
  const progress = enrolled ? getCourseProgress(course.id, course.lessonsCount) : 0;
  const bookmarked = isBookmarked(course.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={`/course/${course.id}`} className="block">
        <div className="glass-light rounded-2xl overflow-hidden card-hover">
          <div className="relative aspect-video overflow-hidden">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent" />

            <div className="absolute top-3 left-3 flex gap-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${getLevelColor(course.level)}`}>
                {course.level}
              </span>
              {course.featured && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-primary-500/20 text-primary-300 border border-primary-500/30">
                  Featured
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleBookmark(course.id);
              }}
              className="absolute top-3 right-3 p-2 rounded-lg bg-surface-900/60 backdrop-blur-sm text-surface-300 hover:text-primary-400 transition-all"
            >
              <HiBookmark className={`w-4 h-4 ${bookmarked ? 'fill-primary-400 text-primary-400' : ''}`} />
            </button>

            {enrolled && (
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center justify-between text-xs text-surface-300 mb-1">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-14 h-14 rounded-full bg-primary-500/90 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-primary-500/30">
                <HiPlay className="w-6 h-6 text-white ml-1" />
              </div>
            </div>
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-primary-400 bg-primary-400/10 px-2 py-0.5 rounded-md">
                {course.category}
              </span>
            </div>

            <h3 className="text-white font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary-300 transition-colors">
              {course.title}
            </h3>

            <p className="text-surface-400 text-sm mb-4 line-clamp-2">
              {course.shortDesc}
            </p>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="text-surface-300 text-sm">{course.instructor.name}</span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-surface-700/50">
              <div className="flex items-center gap-4 text-xs text-surface-400">
                <span className="flex items-center gap-1">
                  <HiStar className="w-4 h-4 text-yellow-400" />
                  {course.rating}
                </span>
                <span className="flex items-center gap-1">
                  <HiUsers className="w-4 h-4" />
                  {formatNumber(course.students)}
                </span>
                <span className="flex items-center gap-1">
                  <HiClock className="w-4 h-4" />
                  {course.duration}
                </span>
              </div>
              <span className="text-primary-400 font-bold text-sm">${course.price}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
