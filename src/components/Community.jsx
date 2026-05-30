import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChatAlt, HiSearch, HiPlus, HiThumbUp, HiX, HiPaperAirplane } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import discussionsData from './data/community';

export default function Community() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [discussions, setDiscussions] = useState(discussionsData);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = discussions.filter((d) => {
    const matchesSearch = d.title.toLowerCase().includes(search.toLowerCase()) || d.content.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'trending' && d.trending);
    return matchesSearch && matchesFilter;
  });

  const handleNewDiscussion = (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to start a discussion'); return; }
    if (!newTitle.trim() || !newContent.trim()) { toast.error('Title and content are required'); return; }

    const newDiscussion = {
      id: `d-${Date.now()}`,
      title: newTitle.trim(),
      content: newContent.trim(),
      author: user.name,
      avatar: user.avatar,
      courseId: '1',
      courseName: 'General',
      replies: 0,
      likes: 0,
      trending: false,
      createdAt: 'Just now',
      tags: newTags.split(',').map((t) => t.trim()).filter(Boolean),
      replyList: [],
    };

    setDiscussions((prev) => [newDiscussion, ...prev]);
    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setShowNewForm(false);
    toast.success('Discussion created!');
  };

  const handleLike = (id) => {
    setDiscussions((prev) =>
      prev.map((d) => d.id === id ? { ...d, likes: (d.likes || 0) + 1 } : d)
    );
    toast.success('Liked!');
  };

  const handleReply = (discussionId) => {
    if (!user) { toast.error('Please login to reply'); return; }
    if (!replyText.trim()) { toast.error('Reply cannot be empty'); return; }

    const reply = {
      id: `r-${Date.now()}`,
      author: user.name,
      avatar: user.avatar,
      text: replyText.trim(),
      createdAt: 'Just now',
      likes: 0,
    };

    setDiscussions((prev) =>
      prev.map((d) => {
        if (d.id === discussionId) {
          return {
            ...d,
            replies: (d.replies || 0) + 1,
            replyList: [...(d.replyList || []), reply],
          };
        }
        return d;
      })
    );
    setReplyText('');
    setReplyingTo(null);
    toast.success('Reply posted!');
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Community <span className="gradient-text">Forum</span></h1>
          <p className="text-surface-400">Ask questions, share knowledge, and connect with fellow learners</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <div className="relative flex-1 w-full">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search discussions..." className="input-field !pl-12" />
          </div>
          <div className="flex items-center gap-2">
            {['all', 'trending'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'}`}>
                {f === 'all' ? 'All' : 'Trending'}
              </button>
            ))}
            <button onClick={() => { if (!user) { toast.error('Please login first'); return; } setShowNewForm(!showNewForm); }} className="btn-primary !py-2 text-sm flex items-center gap-1.5">
              <HiPlus className="w-4 h-4" /> New
            </button>
          </div>
        </div>

        {/* New Discussion Form */}
        <AnimatePresence>
          {showNewForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleNewDiscussion}
              className="glass-light rounded-xl p-6 mb-6 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold">Start a New Discussion</h3>
                <button type="button" onClick={() => setShowNewForm(false)} className="p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-white/5 transition-all">
                  <HiX className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Discussion title" className="input-field" />
                <textarea value={newContent} onChange={(e) => setNewContent(e.target.value)} placeholder="Share your question or knowledge..." rows={4} className="input-field resize-none" />
                <input type="text" value={newTags} onChange={(e) => setNewTags(e.target.value)} placeholder="Tags (comma separated, e.g. React, TypeScript)" className="input-field" />
                <button type="submit" className="btn-primary !py-2 text-sm">Post Discussion</button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filtered.length > 0 ? filtered.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-light rounded-xl p-5 card-hover"
              >
                <div className="flex items-start gap-3 mb-3">
                  <img src={d.avatar} alt={d.author} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {d.trending && <span className="text-xs font-semibold text-primary-400 bg-primary-400/10 px-2 py-0.5 rounded-md">Trending</span>}
                    </div>
                    <h3
                      className="text-white font-medium text-sm mb-1 cursor-pointer hover:text-primary-300 transition-colors"
                      onClick={() => setExpandedId(expandedId === d.id ? null : d.id)}
                    >
                      {d.title}
                    </h3>
                    <p className="text-surface-500 text-xs">{d.author} &middot; {d.createdAt}</p>
                  </div>
                </div>

                <p className="text-surface-400 text-sm mb-3">{d.content}</p>

                <div className="flex items-center gap-2 flex-wrap mb-3">
                  {d.tags?.map((tag) => (
                    <span key={tag} className="text-xs text-surface-500 bg-surface-800/50 px-2 py-0.5 rounded-md">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-surface-700/30">
                  <div className="flex items-center gap-4 text-xs text-surface-400">
                    <button onClick={() => handleLike(d.id)} className="flex items-center gap-1 hover:text-primary-400 transition-colors">
                      <HiThumbUp className="w-3.5 h-3.5" /> {d.likes}
                    </button>
                    <button onClick={() => setReplyingTo(replyingTo === d.id ? null : d.id)} className="flex items-center gap-1 hover:text-primary-400 transition-colors">
                      <HiChatAlt className="w-3.5 h-3.5" /> {d.replies}
                    </button>
                  </div>
                  <button
                    onClick={() => setExpandedId(expandedId === d.id ? null : d.id)}
                    className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    {expandedId === d.id ? 'Hide replies' : `View ${d.replies} replies`}
                  </button>
                </div>

                {/* Replies */}
                <AnimatePresence>
                  {expandedId === d.id && (d.replyList || []).length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 space-y-3 overflow-hidden"
                    >
                      {(d.replyList || []).map((reply) => (
                        <div key={reply.id} className="flex items-start gap-3 p-3 rounded-lg bg-surface-800/20">
                          <img src={reply.avatar} alt={reply.author} className="w-7 h-7 rounded-full object-cover" />
                          <div>
                            <p className="text-white text-xs font-medium">{reply.author} <span className="text-surface-500 font-normal">&middot; {reply.createdAt}</span></p>
                            <p className="text-surface-300 text-sm mt-1">{reply.text}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Reply form */}
                <AnimatePresence>
                  {replyingTo === d.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleReply(d.id)}
                          placeholder="Write a reply..."
                          className="input-field !py-2 text-sm"
                        />
                        <button onClick={() => handleReply(d.id)} className="p-2.5 rounded-xl bg-primary-500 text-white hover:bg-primary-400 transition-all">
                          <HiPaperAirplane className="w-4 h-4 rotate-90" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )) : (
              <div className="text-center py-12">
                <p className="text-surface-400">No discussions found</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="glass-light rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-3">Trending Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Python', 'Docker', 'AWS', 'Figma', 'Rust', 'Hooks'].map((tag) => (
                  <button key={tag} onClick={() => setSearch(tag)} className="text-xs text-surface-400 bg-surface-800/50 px-2.5 py-1 rounded-md cursor-pointer hover:text-primary-400 hover:bg-primary-400/5 transition-all">{tag}</button>
                ))}
              </div>
            </div>

            <div className="glass-light rounded-xl p-5">
              <h3 className="text-white font-semibold text-sm mb-3">Community Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-surface-400">Discussions</span><span className="text-white font-medium">{discussions.length}</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Total Replies</span><span className="text-white font-medium">{discussions.reduce((s, d) => s + d.replies, 0)}</span></div>
                <div className="flex justify-between"><span className="text-surface-400">Total Likes</span><span className="text-white font-medium">{discussions.reduce((s, d) => s + d.likes, 0)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
