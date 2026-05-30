import { HiStar, HiThumbUp } from 'react-icons/hi';

export default function ReviewCard({ review, onLike }) {
  return (
    <div className="glass-light rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover" />
        <div>
          <p className="text-white font-medium text-sm">{review.name}</p>
          <p className="text-surface-500 text-xs">{review.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-0.5 mb-2">
        {[...Array(5)].map((_, i) => (
          <HiStar key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-surface-700'}`} />
        ))}
      </div>
      <p className="text-surface-300 text-sm leading-relaxed mb-3">{review.text}</p>
      <button
        onClick={() => onLike?.(review.id)}
        className="flex items-center gap-1.5 text-xs text-surface-400 hover:text-primary-400 transition-colors"
      >
        <HiThumbUp className="w-3.5 h-3.5" /> {review.likes || 0} helpful
      </button>
    </div>
  );
}
