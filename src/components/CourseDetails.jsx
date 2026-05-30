import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiStar, HiUsers, HiClock, HiPlay, HiBookmark,
  HiCheckCircle, HiLockClosed, HiArrowLeft, HiAcademicCap,
  HiLightningBolt, HiChatAlt, HiQuestionMarkCircle,
} from 'react-icons/hi';
import { toast } from 'react-toastify';
import courses from './data/courses';
import quizzes from './data/quizzes';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { formatNumber, getLevelColor } from './helpers';
import ReviewCard from './ReviewCard';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isEnrolled, enrollInCourse, isBookmarked, toggleBookmark, isLessonComplete, getCourseReviews, addReview, likeReview } = useProgress();

  const course = courses.find((c) => c.id === id);
  if (!course) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Course Not Found</h2>
          <Link to="/courses" className="text-primary-400 hover:underline">Browse courses</Link>
        </div>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const bookmarked = isBookmarked(course.id);
  const courseQuizzes = quizzes.filter((q) => q.courseId === course.id);
  const courseReviews = getCourseReviews(course.id);

  const handleEnroll = () => {
    if (!user) { navigate('/login'); return; }
    enrollInCourse(course.id);
    toast.success('Successfully enrolled in the course!');
  };

  const handleBookmark = () => {
    toggleBookmark(course.id);
    toast.info(bookmarked ? 'Bookmark removed' : 'Course bookmarked');
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    const formData = new FormData(e.target);
    addReview({
      courseId: course.id,
      name: user.name,
      avatar: user.avatar,
      rating: parseInt(formData.get('rating')),
      text: formData.get('text'),
      date: new Date().toLocaleDateString(),
    });
    toast.success('Review submitted!');
    e.target.reset();
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <Link to="/courses" className="inline-flex items-center gap-2 text-surface-400 hover:text-white transition-colors mb-8">
          <HiArrowLeft className="w-4 h-4" /> Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${getLevelColor(course.level)}`}>{course.level}</span>
                    <span className="text-xs font-medium text-primary-300 bg-primary-400/10 px-2.5 py-1 rounded-lg">{course.category}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white">{course.title}</h1>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-3">About this course</h2>
                <p className="text-surface-400 leading-relaxed">{course.description}</p>
              </div>

              {/* Course Content */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Course Content</h2>
                <div className="space-y-2">
                  {course.lessons.map((lesson, index) => {
                    const completed = isLessonComplete(course.id, lesson.id);
                    const unlocked = index === 0 || isLessonComplete(course.id, course.lessons[index - 1]?.id);
                    return (
                      <div key={lesson.id} className={`flex items-center gap-3 p-4 rounded-xl transition-all ${unlocked ? 'glass-light hover:bg-white/5 cursor-pointer' : 'bg-surface-900/30 opacity-50'}`} onClick={() => { if (unlocked && enrolled) navigate(`/lesson/${lesson.id}?courseId=${course.id}`); else if (!enrolled) toast.info('Enroll to access lessons'); }}>
                        <div className="flex-shrink-0">
                          {completed ? <HiCheckCircle className="w-5 h-5 text-accent-400" /> : unlocked ? <div className="w-5 h-5 rounded-full border-2 border-surface-600 flex items-center justify-center"><HiPlay className="w-2.5 h-2.5 text-surface-400 ml-0.5" /></div> : <HiLockClosed className="w-5 h-5 text-surface-600" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${completed ? 'text-accent-300' : unlocked ? 'text-surface-200' : 'text-surface-500'}`}>{index + 1}. {lesson.title}</p>
                        </div>
                        <span className="text-xs text-surface-500">{lesson.duration}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quizzes */}
              {courseQuizzes.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><HiQuestionMarkCircle className="w-5 h-5 text-primary-400" /> Quizzes</h2>
                  <div className="space-y-3">
                    {courseQuizzes.map((quiz) => (
                      <Link key={quiz.id} to={`/quiz/${quiz.id}`} className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group">
                        <div>
                          <h3 className="text-white font-medium text-sm group-hover:text-primary-300 transition-colors">{quiz.title}</h3>
                          <p className="text-surface-500 text-xs mt-1">{quiz.questions.length} questions &middot; {quiz.difficulty} &middot; +{quiz.xpReward} XP</p>
                        </div>
                        <span className="text-primary-400 text-sm flex items-center gap-1">Start <HiArrowLeft className="w-3 h-3 rotate-180" /></span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white mb-4">Reviews</h2>
                {courseReviews.length > 0 ? (
                  <div className="space-y-3 mb-6">
                    {courseReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} onLike={likeReview} />
                    ))}
                  </div>
                ) : (
                  <p className="text-surface-500 text-sm mb-6">No reviews yet. Be the first to review!</p>
                )}

                {user && enrolled && (
                  <form onSubmit={handleReview} className="glass-light rounded-xl p-5 space-y-4">
                    <h3 className="text-white font-medium text-sm">Write a Review</h3>
                    <div>
                      <label className="text-surface-400 text-xs mb-1 block">Rating</label>
                      <select name="rating" className="input-field !py-2 text-sm" defaultValue="5">
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-surface-400 text-xs mb-1 block">Your Review</label>
                      <textarea name="text" rows={3} className="input-field text-sm resize-none" placeholder="Share your experience..." />
                    </div>
                    <button type="submit" className="btn-primary !py-2 text-sm">Submit Review</button>
                  </form>
                )}
              </div>

              {course.resources && course.resources.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-white mb-4">Resources</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {course.resources.map((res, i) => (
                      <div key={i} className="glass-light rounded-xl p-4 flex items-center gap-3"><HiAcademicCap className="w-5 h-5 text-primary-400" /><span className="text-sm text-surface-300">{res.title}</span></div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-light rounded-2xl p-6 sticky top-24">
              <div className="text-3xl font-bold text-white mb-1">${course.price}</div>
              <p className="text-surface-500 text-sm mb-6">One-time payment, lifetime access</p>

              {enrolled ? (
                <Link to={`/lesson/${course.lessons[0].id}?courseId=${course.id}`} className="btn-accent w-full flex items-center justify-center gap-2 mb-4"><HiPlay className="w-5 h-5" /> Continue Learning</Link>
              ) : (
                <button onClick={handleEnroll} className="btn-primary w-full flex items-center justify-center gap-2 mb-4"><HiPlay className="w-5 h-5" /> Enroll Now</button>
              )}

              <button onClick={handleBookmark} className={`btn-secondary w-full flex items-center justify-center gap-2 mb-6 ${bookmarked ? '!border-primary-500/30 !text-primary-400' : ''}`}>
                <HiBookmark className={`w-4 h-4 ${bookmarked ? 'fill-primary-400' : ''}`} />{bookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              <div className="space-y-4 pt-6 border-t border-surface-700/50">
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Rating</span><span className="flex items-center gap-1 text-white font-medium"><HiStar className="w-4 h-4 text-yellow-400" /> {course.rating} ({course.reviews})</span></div>
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Students</span><span className="text-white font-medium flex items-center gap-1"><HiUsers className="w-4 h-4" /> {formatNumber(course.students)}</span></div>
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Duration</span><span className="text-white font-medium flex items-center gap-1"><HiClock className="w-4 h-4" /> {course.duration}</span></div>
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Lessons</span><span className="text-white font-medium">{course.lessonsCount}</span></div>
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Level</span><span className="text-white font-medium">{course.level}</span></div>
                <div className="flex items-center justify-between text-sm"><span className="text-surface-400">Quizzes</span><span className="text-white font-medium">{courseQuizzes.length}</span></div>
              </div>

              <div className="mt-6 pt-6 border-t border-surface-700/50">
                <div className="flex items-center gap-3">
                  <img src={course.instructor.avatar} alt={course.instructor.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500/20" />
                  <div>
                    <p className="text-white font-medium text-sm">{course.instructor.name}</p>
                    <p className="text-surface-500 text-xs">{course.instructor.title}</p>
                  </div>
                </div>
                <p className="text-surface-400 text-sm mt-3">{course.instructor.bio}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
