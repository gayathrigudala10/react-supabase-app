import { motion } from 'framer-motion';
import { HiAcademicCap, HiFire, HiLightningBolt, HiStar } from 'react-icons/hi';
import LeaderboardCard from './LeaderboardCard';
import { leaderboardData, badges } from './data/leaderboard';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const { user } = useAuth();

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2"><span className="gradient-text">Leaderboard</span></h1>
          <p className="text-surface-400">Compete with fellow learners and earn your spot</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <HiAcademicCap className="w-6 h-6 text-yellow-400" />
              <h2 className="text-lg font-semibold text-white">Top Learners</h2>
            </div>
            <div className="space-y-3">
              {leaderboardData.map((entry, i) => (
                <motion.div key={entry.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <LeaderboardCard user={entry} rank={i + 1} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-light rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2"><HiStar className="w-4 h-4 text-primary-400" /> Your Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-surface-400">XP</span><span className="text-white font-bold">{user?.xp || 0}</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Streak</span><span className="text-white font-bold flex items-center gap-1"><HiFire className="w-3.5 h-3.5 text-red-400" /> {user?.streak || 0} days</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Rank</span><span className="text-primary-400 font-bold">#{leaderboardData.length + 1}</span></div>
              </div>
            </div>

            <div className="glass-light rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2"><HiLightningBolt className="w-4 h-4 text-accent-400" /> Badges</h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div key={badge.id} className={`p-3 rounded-lg text-center ${badge.earned ? 'bg-primary-500/5 border border-primary-500/10' : 'bg-surface-800/30 border border-surface-700/30 opacity-50'}`}>
                    <p className="text-xs font-medium text-white truncate">{badge.name}</p>
                    <p className="text-surface-500 text-[10px] mt-0.5 truncate">{badge.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
