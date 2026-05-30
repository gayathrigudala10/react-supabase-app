import { motion } from 'framer-motion';
import { HiUpload, HiClock, HiCheckCircle, HiLightningBolt } from 'react-icons/hi';
import { toast } from 'react-toastify';
import assignments from './data/assignments';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { formatDate } from './helpers';

export default function Assignments() {
  const { user, addXP } = useAuth();
  const { submissions, submitAssignment } = useProgress();

  const handleSubmit = async (assignment) => {
    if (!user) { toast.error('Please login to submit assignments'); return; }
    const score = Math.floor(Math.random() * (assignment.maxScore - 60 + 1)) + 60;
    await submitAssignment({ assignmentId: assignment.id, score, maxScore: assignment.maxScore });
    addXP(assignment.xpReward);
    toast.success(`Assignment submitted! Score: ${score}/${assignment.maxScore} (+${assignment.xpReward} XP)`);
  };

  const getSubmission = (assignmentId) => submissions.find((s) => s.assignmentId === assignmentId);

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2"><span className="gradient-text">Assignments</span></h1>
          <p className="text-surface-400">Submit projects and track deadlines</p>
        </motion.div>

        <div className="space-y-4">
          {assignments.map((assignment, i) => {
            const submission = getSubmission(assignment.id);
            const isCompleted = assignment.status === 'completed' || !!submission;
            const isActive = assignment.status === 'active' && !submission;

            return (
              <motion.div key={assignment.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-light rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isCompleted ? 'bg-accent-500/10' : 'bg-primary-500/10'}`}>
                  {isCompleted ? <HiCheckCircle className="w-6 h-6 text-accent-400" /> : <HiUpload className="w-6 h-6 text-primary-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-medium text-sm">{assignment.title}</h3>
                    {isCompleted && <span className="text-xs text-accent-400 bg-accent-400/10 px-2 py-0.5 rounded-md">Submitted</span>}
                  </div>
                  <p className="text-surface-500 text-xs mb-2">{assignment.courseName}</p>
                  <p className="text-surface-400 text-sm line-clamp-1">{assignment.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-surface-500">
                    <span className="flex items-center gap-1"><HiClock className="w-3.5 h-3.5" /> Due: {formatDate(assignment.dueDate)}</span>
                    <span className="flex items-center gap-1"><HiLightningBolt className="w-3.5 h-3.5 text-primary-400" /> +{assignment.xpReward} XP</span>
                    {submission && <span className="text-accent-400">Score: {submission.score}/{submission.maxScore}</span>}
                  </div>
                </div>
                {isActive && (
                  <button onClick={() => handleSubmit(assignment)} className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5 flex-shrink-0">
                    <HiUpload className="w-4 h-4" /> Submit
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
