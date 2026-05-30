import { HiLockClosed, HiCheckCircle, HiPlay } from 'react-icons/hi';
import { useProgress } from '../context/ProgressContext';

export default function LessonSidebar({ course, currentLessonId, onLessonClick }) {
  const { isLessonComplete } = useProgress();

  const isUnlocked = (lesson, index) => {
    if (index === 0) return true;
    const prevLesson = course.lessons[index - 1];
    return isLessonComplete(course.id, prevLesson.id);
  };

  return (
    <div className="bg-surface-900/50 rounded-xl border border-surface-800/50 overflow-hidden">
      <div className="p-4 border-b border-surface-800/50">
        <h3 className="text-white font-semibold text-sm">Course Content</h3>
        <p className="text-surface-500 text-xs mt-1">{course.lessons.length} lessons</p>
      </div>
      <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
        {course.lessons.map((lesson, index) => {
          const completed = isLessonComplete(course.id, lesson.id);
          const unlocked = isUnlocked(lesson, index);
          const isCurrent = lesson.id === currentLessonId;

          return (
            <button
              key={lesson.id}
              onClick={() => unlocked && onLessonClick(lesson)}
              disabled={!unlocked}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all border-b border-surface-800/30 last:border-0 ${
                isCurrent ? 'bg-primary-500/10 border-l-2 border-l-primary-500' : unlocked ? 'hover:bg-white/5' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex-shrink-0">
                {completed ? (
                  <HiCheckCircle className="w-5 h-5 text-accent-400" />
                ) : unlocked ? (
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isCurrent ? 'border-primary-400 bg-primary-400/20' : 'border-surface-600'}`}>
                    {isCurrent && <HiPlay className="w-2.5 h-2.5 text-primary-400 ml-0.5" />}
                  </div>
                ) : (
                  <HiLockClosed className="w-5 h-5 text-surface-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${completed ? 'text-accent-300' : isCurrent ? 'text-primary-300' : unlocked ? 'text-surface-200' : 'text-surface-500'}`}>
                  {lesson.title}
                </p>
                <p className="text-xs text-surface-500 mt-0.5">{lesson.duration}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
