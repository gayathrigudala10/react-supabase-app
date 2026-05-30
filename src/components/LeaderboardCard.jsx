import { HiAcademicCap, HiFire, HiStar } from 'react-icons/hi';

export default function LeaderboardCard({ user, rank }) {
  const medals = ['text-yellow-400', 'text-surface-300', 'text-amber-600'];
  const medalBg = ['bg-yellow-400/10 border-yellow-400/20', 'bg-surface-300/10 border-surface-300/20', 'bg-amber-600/10 border-amber-600/20'];

  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl transition-all hover-lift ${
      rank <= 3 ? `glass-light border ${medalBg[rank - 1]}` : 'glass-light'
    }`}>
      <div className="flex-shrink-0 w-8 text-center">
        {rank <= 3 ? (
          <HiAcademicCap className={`w-6 h-6 mx-auto ${medals[rank - 1]}`} />
        ) : (
          <span className="text-surface-500 font-bold text-sm">{rank}</span>
        )}
      </div>
      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-700" />
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium text-sm truncate">{user.name}</p>
        <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
          <span className="flex items-center gap-1"><HiStar className="w-3 h-3 text-primary-400" /> {user.xp} XP</span>
          <span className="flex items-center gap-1"><HiFire className="w-3 h-3 text-red-400" /> {user.streak} days</span>
          <span className="flex items-center gap-1"><HiAcademicCap className="w-3 h-3 text-accent-400" /> {user.coursesCompleted}</span>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-primary-400 font-bold text-sm">{user.xp}</p>
        <p className="text-surface-500 text-xs">XP</p>
      </div>
    </div>
  );
}
