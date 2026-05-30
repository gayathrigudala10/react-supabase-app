import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiBookOpen, HiAcademicCap, HiPlay, HiArrowRight, HiTrendingUp,
  HiStar, HiLightningBolt, HiFire, HiShieldCheck, HiCheck,
} from 'react-icons/hi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { getAIRecommendations } from '../context/ai';
import courses from './data/courses';
import ProgressBar from './ProgressBar';
import RecommendationCard from './RecommendationCard';

const activityData = [
  { day: 'Mon', xp: 45 },
  { day: 'Tue', xp: 80 },
  { day: 'Wed', xp: 30 },
  { day: 'Thu', xp: 95 },
  { day: 'Fri', xp: 60 },
  { day: 'Sat', xp: 120 },
  { day: 'Sun', xp: 75 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { enrolledCourses, getCourseProgress, getCompletedCount, bookmarks } = useProgress();

  const enrolled = courses.filter((c) => enrolledCourses.includes(c.id));
  const totalCompleted = enrolled.reduce((sum, c) => sum + getCompletedCount(c.id), 0);
  const totalLessons = enrolled.reduce((sum, c) => sum + c.lessonsCount, 0);
  const overallProgress = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const completedCourses = enrolled.filter((c) => getCourseProgress(c.id, c.lessonsCount) === 100);
  const aiRecommendations = getAIRecommendations(enrolledCourses, [], []);

  // Dynamic badges based on user progress
  const dynamicBadges = [
    { id: 'b1', name: 'First Step', description: 'Enroll in first course', earned: enrolled.length >= 1 },
    { id: 'b2', name: 'Dedicated', description: 'Complete 5 lessons', earned: totalCompleted >= 5 },
    { id: 'b3', name: 'Streak Starter', description: '3 day streak', earned: (user?.streak || 0) >= 3 },
    { id: 'b4', name: 'XP Hunter', description: 'Earn 50 XP', earned: (user?.xp || 0) >= 50 },
    { id: 'b5', name: 'Course Finisher', description: 'Complete a course', earned: completedCourses.length >= 1 },
    { id: 'b6', name: 'Bookworm', description: 'Enroll in 3 courses', earned: enrolled.length >= 3 },
  ];

  const statCards = [
    { label: 'Enrolled Courses', value: enrolled.length, icon: HiBookOpen, color: 'primary' },
    { label: 'Completed Lessons', value: totalCompleted, icon: HiAcademicCap, color: 'accent' },
    { label: 'Completed Courses', value: completedCourses.length, icon: HiCheck, color: 'primary' },
    { label: 'Learning Streak', value: `${user?.streak || 0} days`, icon: HiFire, color: 'accent' },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <span className="flex items-center gap-1 text-xs font-semibold text-primary-400 bg-primary-400/10 px-2.5 py-1 rounded-lg">
            <HiLightningBolt className="w-3.5 h-3.5" /> {user?.xp || 0} XP
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-red-400 bg-red-400/10 px-2.5 py-1 rounded-lg">
            <HiFire className="w-3.5 h-3.5" /> {user?.streak || 0} day streak
          </span>
        </div>
        <p className="text-surface-400">Continue your learning journey</p>
        {enrolled.length > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-surface-400 mb-1">
              <span>Overall Progress</span>
              <span className="text-primary-400 font-semibold">{overallProgress}%</span>
            </div>
            <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }} className="glass-light rounded-xl p-5 hover-lift cursor-default">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color === 'primary' ? 'bg-primary-500/10' : 'bg-accent-500/10'}`}>
              <stat.icon className={`w-5 h-5 ${stat.color === 'primary' ? 'text-primary-400' : 'text-accent-400'}`} />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-surface-500 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Activity Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 glass-light rounded-xl p-6 hover-lift">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><HiTrendingUp className="w-5 h-5 text-primary-400" /> Weekly Activity</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="xpGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' }} />
                <Area type="monotone" dataKey="xp" stroke="#6366f1" fill="url(#xpGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-light rounded-xl p-6 hover-lift">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><HiShieldCheck className="w-5 h-5 text-accent-400" /> Badges</h2>
          <div className="grid grid-cols-2 gap-2">
            {dynamicBadges.map((badge) => (
              <div key={badge.id} className={`p-2.5 rounded-lg text-center ${badge.earned ? 'bg-primary-500/5 border border-primary-500/10' : 'bg-surface-800/30 border border-surface-700/30 opacity-40'}`}>
                <p className="text-xs font-medium text-white truncate">{badge.name}</p>
                <p className="text-surface-600 text-[10px] truncate">{badge.description}</p>
                {badge.earned && <HiCheck className="w-3 h-3 text-accent-400 mx-auto mt-1" />}
              </div>
            ))}
          </div>
          <Link to="/leaderboard" className="text-primary-400 text-xs mt-4 block hover:text-primary-300">View all badges</Link>
        </motion.div>
      </div>

      {/* Completed Courses */}
      {completedCourses.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <HiCheck className="w-5 h-5 text-accent-400" /> Completed Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedCourses.map((course) => (
              <div key={course.id} className="glass-light rounded-xl p-4 flex items-center gap-4">
                <img src={course.thumbnail} alt={course.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium text-sm truncate">{course.title}</h3>
                  <p className="text-accent-400 text-xs mt-1 flex items-center gap-1"><HiStar className="w-3 h-3" /> 100% Complete</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Continue Learning */}
      {enrolled.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Continue Learning</h2>
            <Link to="/my-courses" className="text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1">View all <HiArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrolled.slice(0, 3).map((course) => {
              const progress = getCourseProgress(course.id, course.lessonsCount);
              return (
                <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-light rounded-xl overflow-hidden group">
                  <div className="relative aspect-video">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 to-transparent" />
                    <Link to={`/lesson/${course.lessons[0].id}?courseId=${course.id}`} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-primary-500/90 flex items-center justify-center"><HiPlay className="w-5 h-5 text-white ml-0.5" /></div>
                    </Link>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-medium text-sm mb-2 truncate">{course.title}</h3>
                    <ProgressBar value={progress} size="sm" showLabel={false} />
                    <p className="text-surface-500 text-xs mt-2">{progress}% complete</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* AI Recommendations */}
      {aiRecommendations.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <HiLightningBolt className="w-5 h-5 text-primary-400" /> AI Recommended for You
          </h2>
          <div className="space-y-3">
            {aiRecommendations.slice(0, 3).map((course, i) => (
              <RecommendationCard
                key={course.id}
                course={course}
                reason={`Based on your interests in ${course.category}`}
                index={i}
              />
            ))}
          </div>
        </div>
      )}

      {enrolled.length === 0 && (
        <div className="glass-light rounded-2xl p-12 text-center">
          <HiBookOpen className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-white font-semibold text-lg mb-2">No courses yet</h3>
          <p className="text-surface-400 mb-6">Start your learning journey by enrolling in a course</p>
          <Link to="/courses" className="btn-primary inline-flex items-center gap-2">Browse Courses <HiArrowRight className="w-4 h-4" /></Link>
        </div>
      )}
    </div>
  );
}
