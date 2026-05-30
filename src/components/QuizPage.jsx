import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowLeft, HiCheckCircle, HiLightningBolt, HiClock, HiStar, HiAcademicCap } from 'react-icons/hi';
import { toast } from 'react-toastify';
import QuizCard from './QuizCard';
import quizzes from './data/quizzes';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addXP } = useAuth();
  const { saveQuizResult, isEnrolled, enrollInCourse } = useProgress();

  const quiz = quizzes.find((q) => q.id === id);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(quiz?.timeLimit || 300);
  const [quizComplete, setQuizComplete] = useState(false);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (!quiz || quizComplete || showResult) return;
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, quiz, quizComplete, showResult]);

  if (!quiz) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Quiz Not Found</h2>
          <Link to="/courses" className="text-primary-400 hover:underline">Browse courses</Link>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQ];

  const handleSelect = (optionIndex) => {
    setSelected(optionIndex);
  };

  const handleNext = () => {
    setShowResult(true);
    const newAnswers = [...answers, { questionId: question.id, selected, correct: question.correct, isCorrect: selected === question.correct }];
    setAnswers(newAnswers);
    if (selected === question.correct) setScore((s) => s + 1);
  };

  const handleContinue = () => {
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizComplete(true);
    const finalScore = answers.reduce((sum, a) => sum + (a.isCorrect ? 1 : 0), 0) + (selected === question.correct && !showResult ? 1 : 0);
    const percentage = Math.round((finalScore / quiz.questions.length) * 100);
    const xpEarned = percentage >= 80 ? quiz.xpReward : Math.round(quiz.xpReward * (percentage / 100));

    if (user) addXP(xpEarned);
    saveQuizResult({ quizId: quiz.id, courseId: quiz.courseId, score: finalScore, total: quiz.questions.length, percentage, xpEarned });
    toast.success(`Quiz completed! +${xpEarned} XP`);
  };

  const percentage = quiz.questions.length > 0 ? Math.round((score / quiz.questions.length) * 100) : 0;

  return (
    <div className="section-padding">
      <div className="container-custom max-w-3xl">
        <Link to={`/course/${quiz.courseId}`} className="inline-flex items-center gap-2 text-surface-400 hover:text-white transition-colors mb-6">
          <HiArrowLeft className="w-4 h-4" /> Back to Course
        </Link>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <HiLightningBolt className="w-5 h-5 text-primary-400" />
            <h1 className="text-2xl font-bold text-white">{quiz.title}</h1>
          </div>
          <p className="text-surface-400 text-sm">{quiz.description}</p>
          <div className="flex items-center gap-4 mt-3 text-xs text-surface-500">
            <span className="flex items-center gap-1"><HiClock className="w-3.5 h-3.5" /> {quiz.questions.length} questions</span>
            <span className="flex items-center gap-1"><HiStar className="w-3.5 h-3.5 text-yellow-400" /> {quiz.xpReward} XP</span>
            <span className="text-primary-400 bg-primary-400/10 px-2 py-0.5 rounded-md">{quiz.difficulty}</span>
          </div>
        </div>

        {!quizComplete ? (
          <>
            <div className="flex items-center gap-2 mb-6">
              {quiz.questions.map((_, i) => (
                <div key={i} className={`h-1.5 flex-1 rounded-full ${i < currentQ ? 'bg-accent-500' : i === currentQ ? 'bg-primary-500' : 'bg-surface-700'}`} />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <QuizCard
                key={currentQ}
                question={question}
                index={currentQ}
                selected={selected}
                onSelect={handleSelect}
                showResult={showResult}
                timeLeft={timeLeft}
              />
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-surface-500 text-sm">Question {currentQ + 1} of {quiz.questions.length}</span>
              {!showResult ? (
                <button onClick={handleNext} disabled={selected === null} className="btn-primary !py-2 text-sm disabled:opacity-40">
                  Check Answer
                </button>
              ) : (
                <button onClick={handleContinue} className="btn-accent !py-2 text-sm">
                  {currentQ < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </button>
              )}
            </div>
          </>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-light rounded-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <HiAcademicCap className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
            <p className="text-surface-400 mb-6">{quiz.courseName}</p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="glass-light rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{score}/{quiz.questions.length}</p>
                <p className="text-surface-500 text-xs mt-1">Correct</p>
              </div>
              <div className="glass-light rounded-xl p-4">
                <p className="text-2xl font-bold text-primary-400">{percentage}%</p>
                <p className="text-surface-500 text-xs mt-1">Score</p>
              </div>
              <div className="glass-light rounded-xl p-4">
                <p className="text-2xl font-bold text-accent-400">+{Math.round(quiz.xpReward * (percentage / 100))}</p>
                <p className="text-surface-500 text-xs mt-1">XP Earned</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Link to={`/course/${quiz.courseId}`} className="btn-secondary !py-2 text-sm">Back to Course</Link>
              <button onClick={() => { setCurrentQ(0); setSelected(null); setShowResult(false); setScore(0); setAnswers([]); setQuizComplete(false); setTimeLeft(quiz.timeLimit); }} className="btn-primary !py-2 text-sm">Retry Quiz</button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
