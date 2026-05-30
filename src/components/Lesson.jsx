import { useState } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiCheckCircle, HiChevronLeft, HiChevronRight, HiDocumentText, HiLockClosed, HiLightningBolt, HiThumbUp } from 'react-icons/hi';
import { toast } from 'react-toastify';
import VideoPlayer from './VideoPlayer';
import LessonSidebar from './LessonSidebar';
import ProgressBar from './ProgressBar';
import courses from './data/courses';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

export default function Lesson() {
  const { id: lessonId } = useParams();
  const [searchParams] = useSearchParams();
  const courseId = searchParams.get('courseId');
  const navigate = useNavigate();
  const { user, addXP } = useAuth();
  const { isLessonComplete, markLessonComplete, getCourseProgress, isEnrolled } = useProgress();

  const [currentLessonId, setCurrentLessonId] = useState(lessonId);
  const [likedLessons, setLikedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lms_liked_lessons') || '{}');
    } catch { return {}; }
  });

  const course = courses.find((c) => c.id === courseId);
  if (!course) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Lesson Not Found</h2>
          <Link to="/courses" className="text-primary-400 hover:underline">Browse courses</Link>
        </div>
      </div>
    );
  }

  const currentLesson = course.lessons.find((l) => l.id === currentLessonId);
  const currentIndex = course.lessons.findIndex((l) => l.id === currentLessonId);
  const completed = isLessonComplete(course.id, currentLessonId);
  const progress = getCourseProgress(course.id, course.lessons.length);

  const isUnlocked = (index) => {
    if (index === 0) return true;
    const prevLesson = course.lessons[index - 1];
    return isLessonComplete(course.id, prevLesson.id);
  };

  const handleLessonClick = (lesson) => {
    setCurrentLessonId(lesson.id);
    navigate(`/lesson/${lesson.id}?courseId=${course.id}`, { replace: true });
  };

  const handleMarkComplete = async () => {
    await markLessonComplete(course.id, currentLessonId);
    addXP(10);
    toast.success('Lesson completed! +10 XP');
  };

  const handleLike = () => {
    const key = currentLessonId;
    const isLiked = likedLessons[key];
    const updated = { ...likedLessons, [key]: !isLiked };
    setLikedLessons(updated);
    localStorage.setItem('lms_liked_lessons', JSON.stringify(updated));
    toast.success(isLiked ? 'Like removed' : 'Liked this lesson!');
  };

  const goToNext = () => {
    if (currentIndex < course.lessons.length - 1) {
      const next = course.lessons[currentIndex + 1];
      if (isUnlocked(currentIndex + 1)) handleLessonClick(next);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) handleLessonClick(course.lessons[currentIndex - 1]);
  };

  if (!currentLesson) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Lesson Not Found</h2>
          <Link to={`/course/${course.id}`} className="text-primary-400 hover:underline">Back to course</Link>
        </div>
      </div>
    );
  }

  const unlocked = isUnlocked(currentIndex);
  const isLiked = likedLessons[currentLessonId];

  return (
    <div className="min-h-screen bg-surface-950 pt-4 pb-12">
      <div className="container-custom">
        <div className="flex items-center gap-4 mb-6">
          <Link to={`/course/${course.id}`} className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-white/5 transition-all">
            <HiArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-surface-500 mb-0.5">{course.title}</p>
            <h1 className="text-white font-semibold text-sm sm:text-base truncate">{currentLesson.title}</h1>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <HiLightningBolt className="w-4 h-4 text-primary-400" />
            <span className="text-xs text-primary-400 font-medium">+10 XP</span>
          </div>
          <div className="hidden sm:block w-48">
            <ProgressBar value={progress} size="sm" showLabel={false} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <motion.div key={currentLessonId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              {unlocked ? (
                <VideoPlayer url={currentLesson.videoUrl} title={currentLesson.title} index={currentIndex} />
              ) : (
                <div className="aspect-video rounded-xl bg-surface-900/50 border border-surface-800 flex items-center justify-center">
                  <div className="text-center">
                    <HiLockClosed className="w-12 h-12 text-surface-600 mx-auto mb-3" />
                    <p className="text-surface-400 font-medium">This lesson is locked</p>
                    <p className="text-surface-500 text-sm mt-1">Complete the previous lesson to unlock</p>
                  </div>
                </div>
              )}

              {/* Like button near video */}
              {unlocked && (
                <div className="mt-4 flex items-center gap-4">
                  <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isLiked
                        ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                        : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:text-primary-400 hover:border-primary-500/30'
                    }`}
                  >
                    {isLiked ? <HiThumbUp className="w-4 h-4" /> : <HiThumbUp className="w-4 h-4 opacity-50" />}
                    {isLiked ? 'Liked' : 'Like this lesson'}
                  </button>
                  {completed && (
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-500/10 text-accent-400 text-sm font-medium border border-accent-500/20">
                      <HiCheckCircle className="w-4 h-4" /> Completed
                    </span>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-white font-semibold text-lg">Lesson {currentIndex + 1}: {currentLesson.title}</h2>
                  <p className="text-surface-500 text-sm mt-1">Duration: {currentLesson.duration}</p>
                </div>
                <div className="flex items-center gap-3">
                  {!completed && unlocked && (
                    <button onClick={handleMarkComplete} className="btn-accent !py-2 text-sm flex items-center gap-1.5">
                      <HiCheckCircle className="w-4 h-4" /> Mark Complete
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button onClick={goToPrev} disabled={currentIndex === 0} className={`btn-secondary !py-2 text-sm flex items-center gap-2 ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <HiChevronLeft className="w-4 h-4" /> Previous
                </button>
                <span className="text-surface-500 text-sm">{currentIndex + 1} / {course.lessons.length}</span>
                <button onClick={goToNext} disabled={currentIndex === course.lessons.length - 1 || !isUnlocked(currentIndex + 1)} className={`btn-secondary !py-2 text-sm flex items-center gap-2 ${(currentIndex === course.lessons.length - 1 || !isUnlocked(currentIndex + 1)) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  Next <HiChevronRight className="w-4 h-4" />
                </button>
              </div>

              {course.resources && course.resources.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2"><HiDocumentText className="w-5 h-5 text-primary-400" /> Resources</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {course.resources.map((res, i) => (
                      <div key={i} className="glass-light rounded-xl p-4 flex items-center gap-3 hover:bg-white/5 transition-all cursor-pointer">
                        <HiDocumentText className="w-5 h-5 text-primary-400" />
                        <span className="text-sm text-surface-300">{res.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <LessonSidebar course={course} currentLessonId={currentLessonId} onLessonClick={handleLessonClick} />
          </div>
        </div>
      </div>
    </div>
  );
}
