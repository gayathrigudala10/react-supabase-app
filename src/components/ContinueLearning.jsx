import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiPlay, HiArrowRight, HiClock } from 'react-icons/hi';
import { useProgress } from '../context/ProgressContext';
import courses from './data/courses';
import ProgressBar from './ProgressBar';

export default function ContinueLearning() {
  const { enrolledCourses, getCourseProgress, getCompletedCount } = useProgress();
  const enrolled = courses.filter((c) => enrolledCourses.includes(c.id));
  const inProgress = enrolled.filter((c) => {
    const progress = getCourseProgress(c.id, c.lessonsCount);
    return progress > 0 && progress < 100;
  });

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Continue Learning</h1>
        <p className="text-surface-400">Pick up where you left off</p>
      </motion.div>

      {inProgress.length > 0 ? (
        <div className="space-y-4">
          {inProgress.map((course, i) => {
            const progress = getCourseProgress(course.id, course.lessonsCount);
            const completed = getCompletedCount(course.id);
            const lastLesson = course.lessons[completed] || course.lessons[0];

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-light rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 group hover:bg-white/5 transition-all"
              >
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full sm:w-24 h-32 sm:h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium mb-1 truncate">{course.title}</h3>
                  <p className="text-surface-500 text-sm mb-2 flex items-center gap-1">
                    <HiClock className="w-3.5 h-3.5" /> {course.duration} &middot; {completed}/{course.lessonsCount} lessons
                  </p>
                  <ProgressBar value={progress} size="sm" showLabel={false} />
                </div>
                <Link
                  to={`/lesson/${lastLesson.id}?courseId=${course.id}`}
                  className="btn-primary !py-2 !px-4 text-sm flex items-center gap-2 flex-shrink-0"
                >
                  <HiPlay className="w-4 h-4" /> Resume
                </Link>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="glass-light rounded-2xl p-12 text-center">
          <HiClock className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-white font-semibold text-lg mb-2">Nothing in progress</h3>
          <p className="text-surface-400 mb-6">Start a course to see your progress here</p>
          <Link to="/courses" className="btn-primary inline-flex items-center gap-2">
            Browse Courses <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
