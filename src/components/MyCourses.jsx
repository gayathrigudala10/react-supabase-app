import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiPlay, HiArrowRight, HiBookOpen } from 'react-icons/hi';
import { useProgress } from '../context/ProgressContext';
import courses from './data/courses';
import ProgressBar from './ProgressBar';

export default function MyCourses() {
  const { enrolledCourses, getCourseProgress } = useProgress();
  const enrolled = courses.filter((c) => enrolledCourses.includes(c.id));

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">My Courses</h1>
        <p className="text-surface-400">Track your enrolled courses and progress</p>
      </motion.div>

      {enrolled.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolled.map((course, i) => {
            const progress = getCourseProgress(course.id, course.lessonsCount);
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-light rounded-2xl overflow-hidden group"
              >
                <div className="relative aspect-video">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 to-transparent" />
                  <Link
                    to={`/lesson/${course.lessons[0].id}?courseId=${course.id}`}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary-500/90 flex items-center justify-center shadow-lg">
                      <HiPlay className="w-6 h-6 text-white ml-1" />
                    </div>
                  </Link>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-semibold mb-1">{course.title}</h3>
                  <p className="text-surface-500 text-sm mb-4">{course.instructor.name}</p>
                  <ProgressBar value={progress} size="md" />
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-surface-500">{progress}% complete</span>
                    <Link
                      to={`/lesson/${course.lessons[0].id}?courseId=${course.id}`}
                      className="text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1"
                    >
                      Continue <HiArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="glass-light rounded-2xl p-12 text-center">
          <HiBookOpen className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-white font-semibold text-lg mb-2">No enrolled courses</h3>
          <p className="text-surface-400 mb-6">Start learning by enrolling in a course</p>
          <Link to="/courses" className="btn-primary inline-flex items-center gap-2">
            Browse Courses <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}
