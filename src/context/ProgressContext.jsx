import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from './supabase';
import { useAuth } from './AuthContext';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [completedLessons, setCompletedLessons] = useState({});
  const [bookmarks, setBookmarks] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load all user data from Supabase when user changes
  useEffect(() => {
    if (!user) {
      setCompletedLessons({});
      setBookmarks([]);
      setEnrolledCourses([]);
      setQuizResults([]);
      setReviews([]);
      setCertificates([]);
      setSubmissions([]);
      setDataLoaded(false);
      return;
    }

    const loadUserData = async () => {
      const userId = user.id;

      const [enrollRes, lessonsRes, bookmarksRes, quizRes, reviewsRes, certsRes, subsRes] = await Promise.all([
        supabase.from('enrollments').select('course_id').eq('user_id', userId),
        supabase.from('completed_lessons').select('course_id, lesson_id').eq('user_id', userId),
        supabase.from('bookmarks').select('course_id').eq('user_id', userId),
        supabase.from('quiz_results').select('*').eq('user_id', userId),
        supabase.from('reviews').select('*').eq('user_id', userId),
        supabase.from('certificates').select('*').eq('user_id', userId),
        supabase.from('submissions').select('*').eq('user_id', userId),
      ]);

      // Map enrollments
      setEnrolledCourses(enrollRes.data?.map((e) => e.course_id) || []);

      // Map completed lessons into { courseId: [lessonId, ...] }
      const lessonsMap = {};
      (lessonsRes.data || []).forEach((l) => {
        if (!lessonsMap[l.course_id]) lessonsMap[l.course_id] = [];
        if (!lessonsMap[l.course_id].includes(l.lesson_id)) lessonsMap[l.course_id].push(l.lesson_id);
      });
      setCompletedLessons(lessonsMap);

      setBookmarks(bookmarksRes.data?.map((b) => b.course_id) || []);

      // Map quiz results to camelCase
      setQuizResults((quizRes.data || []).map((q) => ({
        id: q.id, quizId: q.quiz_id, courseId: q.course_id,
        score: q.score, total: q.total, percentage: q.percentage,
        xpEarned: q.xp_earned, completedAt: q.completed_at,
      })));

      // Map reviews to camelCase
      setReviews((reviewsRes.data || []).map((r) => ({
        id: r.id, courseId: r.course_id, name: r.name,
        avatar: r.avatar, rating: r.rating, text: r.text,
        likes: r.likes, createdAt: r.created_at,
      })));

      // Map certificates to camelCase
      setCertificates((certsRes.data || []).map((c) => ({
        id: c.id, courseId: c.course_id, courseName: c.course_name,
        studentName: c.student_name, issuedAt: c.issued_at,
      })));

      // Map submissions to camelCase
      setSubmissions((subsRes.data || []).map((s) => ({
        id: s.id, assignmentId: s.assignment_id,
        score: s.score, maxScore: s.max_score, submittedAt: s.submitted_at,
      })));

      setDataLoaded(true);
    };

    loadUserData();
  }, [user]);

  const markLessonComplete = useCallback(async (courseId, lessonId) => {
    if (!user) return;
    setCompletedLessons((prev) => {
      const courseProgress = prev[courseId] || [];
      if (courseProgress.includes(lessonId)) return prev;
      return { ...prev, [courseId]: [...courseProgress, lessonId] };
    });
    await supabase.from('completed_lessons').upsert(
      { user_id: user.id, course_id: courseId, lesson_id: lessonId },
      { onConflict: 'user_id,lesson_id' }
    );
  }, [user]);

  const isLessonComplete = useCallback((courseId, lessonId) => {
    return (completedLessons[courseId] || []).includes(lessonId);
  }, [completedLessons]);

  const getCourseProgress = useCallback((courseId, totalLessons) => {
    const completed = (completedLessons[courseId] || []).length;
    if (totalLessons === 0) return 0;
    return Math.round((completed / totalLessons) * 100);
  }, [completedLessons]);

  const getCompletedCount = useCallback((courseId) => {
    return (completedLessons[courseId] || []).length;
  }, [completedLessons]);

  const enrollInCourse = useCallback(async (courseId) => {
    if (!user) return;
    setEnrolledCourses((prev) => {
      if (prev.includes(courseId)) return prev;
      return [...prev, courseId];
    });
    await supabase.from('enrollments').upsert(
      { user_id: user.id, course_id: courseId },
      { onConflict: 'user_id,course_id' }
    );
  }, [user]);

  const isEnrolled = useCallback((courseId) => {
    return enrolledCourses.includes(courseId);
  }, [enrolledCourses]);

  const toggleBookmark = useCallback(async (courseId) => {
    if (!user) return;
    const isCurrentlyBookmarked = bookmarks.includes(courseId);
    if (isCurrentlyBookmarked) {
      setBookmarks((prev) => prev.filter((id) => id !== courseId));
      await supabase.from('bookmarks').delete().eq('user_id', user.id).eq('course_id', courseId);
    } else {
      setBookmarks((prev) => [...prev, courseId]);
      await supabase.from('bookmarks').insert({ user_id: user.id, course_id: courseId });
    }
  }, [user, bookmarks]);

  const isBookmarked = useCallback((courseId) => {
    return bookmarks.includes(courseId);
  }, [bookmarks]);

  const saveQuizResult = useCallback(async (result) => {
    if (!user) return;
    const entry = { ...result, id: crypto.randomUUID(), user_id: user.id, completed_at: new Date().toISOString() };
    setQuizResults((prev) => [...prev, entry]);
    await supabase.from('quiz_results').insert({
      user_id: user.id,
      quiz_id: result.quizId,
      course_id: result.courseId || '',
      score: result.score,
      total: result.total,
      percentage: result.percentage,
      xp_earned: result.xpEarned,
    });
  }, [user]);

  const getQuizResults = useCallback((quizId) => {
    return quizResults.filter((r) => r.quizId === quizId);
  }, [quizResults]);

  const addReview = useCallback(async (review) => {
    if (!user) return;
    const entry = { ...review, id: crypto.randomUUID(), user_id: user.id, likes: 0, created_at: new Date().toISOString() };
    setReviews((prev) => [...prev, entry]);
    await supabase.from('reviews').insert({
      user_id: user.id,
      course_id: review.courseId,
      name: review.name,
      avatar: review.avatar || '',
      rating: review.rating,
      text: review.text,
    });
  }, [user]);

  const getCourseReviews = useCallback((courseId) => {
    return reviews.filter((r) => r.courseId === courseId);
  }, [reviews]);

  const likeReview = useCallback(async (reviewId) => {
    if (!user) return;
    setReviews((prev) => prev.map((r) => r.id === reviewId ? { ...r, likes: (r.likes || 0) + 1 } : r));
    const review = reviews.find((r) => r.id === reviewId);
    if (review) {
      await supabase.from('reviews').update({ likes: (review.likes || 0) + 1 }).eq('id', reviewId);
    }
  }, [user, reviews]);

  const addCertificate = useCallback(async (cert) => {
    if (!user) return;
    const entry = { ...cert, id: crypto.randomUUID(), user_id: user.id, issued_at: new Date().toISOString() };
    setCertificates((prev) => [...prev, entry]);
    await supabase.from('certificates').insert({
      user_id: user.id,
      course_id: cert.courseId,
      course_name: cert.courseName,
      student_name: cert.studentName,
    });
  }, [user]);

  const getCertificates = useCallback(() => certificates, [certificates]);

  const submitAssignment = useCallback(async (submission) => {
    if (!user) return;
    const entry = { ...submission, id: crypto.randomUUID(), user_id: user.id, submitted_at: new Date().toISOString() };
    setSubmissions((prev) => [...prev, entry]);
    await supabase.from('submissions').insert({
      user_id: user.id,
      assignment_id: submission.assignmentId,
      score: submission.score,
      max_score: submission.maxScore,
    });
  }, [user]);

  const getSubmissions = useCallback((assignmentId) => {
    return submissions.filter((s) => s.assignmentId === assignmentId);
  }, [submissions]);

  return (
    <ProgressContext.Provider
      value={{
        completedLessons, bookmarks, enrolledCourses, quizResults, reviews, certificates, submissions,
        markLessonComplete, isLessonComplete, getCourseProgress, getCompletedCount,
        enrollInCourse, isEnrolled, toggleBookmark, isBookmarked,
        saveQuizResult, getQuizResults, addReview, getCourseReviews, likeReview,
        addCertificate, getCertificates, submitAssignment, getSubmissions,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
}

export default ProgressContext;
