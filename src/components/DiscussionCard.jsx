import { HiChatAlt, HiThumbUp, HiArrowRight } from 'react-icons/hi';

export default function DiscussionCard({ discussion }) {
  return (
    <div className="glass-light rounded-xl p-5 card-hover">
      <div className="flex items-start gap-3 mb-3">
        <img src={discussion.avatar} alt={discussion.author} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-medium text-sm mb-1 line-clamp-2">{discussion.title}</h3>
          <p className="text-surface-500 text-xs">{discussion.author} &middot; {discussion.createdAt}</p>
        </div>
        {discussion.trending && (
          <span className="text-xs font-medium text-primary-400 bg-primary-400/10 px-2 py-0.5 rounded-md flex-shrink-0">
            Trending
          </span>
        )}
      </div>
      <p className="text-surface-400 text-sm mb-3 line-clamp-2">{discussion.content}</p>
      <div className="flex items-center gap-2 flex-wrap mb-3">
        {discussion.tags?.map((tag) => (
          <span key={tag} className="text-xs text-surface-500 bg-surface-800/50 px-2 py-0.5 rounded-md">{tag}</span>
        ))}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-surface-700/30">
        <div className="flex items-center gap-4 text-xs text-surface-400">
          <span className="flex items-center gap-1"><HiChatAlt className="w-3.5 h-3.5" /> {discussion.replies}</span>
          <span className="flex items-center gap-1"><HiThumbUp className="w-3.5 h-3.5" /> {discussion.likes}</span>
        </div>
        <span className="text-xs text-primary-400 flex items-center gap-1 cursor-pointer hover:text-primary-300">
          View <HiArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
