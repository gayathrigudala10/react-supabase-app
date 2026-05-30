import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMail, HiCalendar, HiBookOpen, HiAcademicCap, HiPencil, HiCheck, HiLogout, HiLightningBolt, HiFire, HiArrowRight, HiChatAlt } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import courses from './data/courses';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { enrolledCourses, getCourseProgress, getCompletedCount, certificates } = useProgress();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');

  const enrolled = courses.filter((c) => enrolledCourses.includes(c.id));
  const totalCompleted = enrolled.reduce((sum, c) => sum + getCompletedCount(c.id), 0);
  const completedCourses = enrolled.filter((c) => getCourseProgress(c.id, c.lessonsCount) === 100);

  const handleSave = () => {
    if (!name.trim()) { toast.error('Name cannot be empty'); return; }
    updateProfile({ name, bio });
    setEditing(false);
    toast.success('Profile updated!');
  };

  const handleLogout = async () => {
    await logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="glass-light rounded-2xl p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <img src={user?.avatar} alt={user?.name} className="w-20 h-20 rounded-2xl object-cover ring-2 ring-primary-500/30" />
            <div className="flex-1">
              {editing ? (
                <div className="space-y-3">
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your name" />
                  <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="input-field resize-none" rows={2} placeholder="Tell us about yourself" />
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="btn-primary !py-2 text-sm flex items-center gap-1"><HiCheck className="w-4 h-4" /> Save</button>
                    <button onClick={() => { setEditing(false); setName(user?.name || ''); setBio(user?.bio || ''); }} className="btn-secondary !py-2 text-sm">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-white mb-1">{user?.name}</h1>
                  <p className="text-surface-400 text-sm flex items-center gap-2 mb-1"><HiMail className="w-4 h-4" /> {user?.email}</p>
                  <p className="text-surface-500 text-sm flex items-center gap-2 mb-1"><HiCalendar className="w-4 h-4" /> Joined {user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString() : 'N/A'}</p>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="flex items-center gap-1 text-xs text-primary-400"><HiLightningBolt className="w-3.5 h-3.5" /> {user?.xp || 0} XP</span>
                    <span className="flex items-center gap-1 text-xs text-red-400"><HiFire className="w-3.5 h-3.5" /> {user?.streak || 0} day streak</span>
                  </div>
                  {user?.bio && <p className="text-surface-300 text-sm">{user.bio}</p>}
                  <button onClick={() => setEditing(true)} className="mt-3 text-primary-400 text-sm hover:text-primary-300 flex items-center gap-1 transition-colors"><HiPencil className="w-3.5 h-3.5" /> Edit Profile</button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-light rounded-xl p-5 text-center hover-lift">
            <HiBookOpen className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{enrolled.length}</p>
            <p className="text-surface-500 text-xs">Enrolled</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="glass-light rounded-xl p-5 text-center hover-lift">
            <HiAcademicCap className="w-6 h-6 text-accent-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{completedCourses.length}</p>
            <p className="text-surface-500 text-xs">Completed</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass-light rounded-xl p-5 text-center hover-lift">
            <HiCheck className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{totalCompleted}</p>
            <p className="text-surface-500 text-xs">Lessons Done</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 }} className="glass-light rounded-xl p-5 text-center hover-lift">
            <HiAcademicCap className="w-6 h-6 text-accent-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{certificates?.length || 0}</p>
            <p className="text-surface-500 text-xs">Certificates</p>
          </motion.div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <Link to="/my-courses" className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group hover-lift">
              <div className="flex items-center gap-3">
                <HiBookOpen className="w-5 h-5 text-primary-400" />
                <span className="text-white font-medium text-sm">My Courses</span>
              </div>
              <HiArrowRight className="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
            <Link to="/certificates" className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group hover-lift">
              <div className="flex items-center gap-3">
                <HiAcademicCap className="w-5 h-5 text-accent-400" />
                <span className="text-white font-medium text-sm">Certificates</span>
              </div>
              <HiArrowRight className="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Link to="/leaderboard" className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group hover-lift">
              <div className="flex items-center gap-3">
                <HiLightningBolt className="w-5 h-5 text-primary-400" />
                <span className="text-white font-medium text-sm">Leaderboard</span>
              </div>
              <HiArrowRight className="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }}>
            <Link to="/assignments" className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group hover-lift">
              <div className="flex items-center gap-3">
                <HiCheck className="w-5 h-5 text-accent-400" />
                <span className="text-white font-medium text-sm">Assignments</span>
              </div>
              <HiArrowRight className="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
            <Link to="/feedback" className="glass-light rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-all group hover-lift">
              <div className="flex items-center gap-3">
                <HiChatAlt className="w-5 h-5 text-primary-400" />
                <span className="text-white font-medium text-sm">Send Feedback</span>
              </div>
              <HiArrowRight className="w-4 h-4 text-surface-500 group-hover:text-primary-400 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
        </div>

        <button onClick={handleLogout} className="btn-secondary flex items-center gap-2 text-red-400 border-red-400/20 hover:bg-red-400/5 active:scale-95 transition-all">
          <HiLogout className="w-4 h-4" /> Logout
        </button>
      </motion.div>
    </div>
  );
}
