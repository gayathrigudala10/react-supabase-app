import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiChatAlt, HiStar, HiPaperAirplane, HiCheckCircle } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../context/supabase';

const categories = [
  { id: 'bug', label: 'Bug Report' },
  { id: 'feature', label: 'Feature Request' },
  { id: 'general', label: 'General Feedback' },
  { id: 'content', label: 'Course Content' },
];

export default function Feedback() {
  const { user } = useAuth();
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) { toast.error('Please write a message'); return; }
    if (rating === 0) { toast.error('Please select a rating'); return; }

    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const res = await fetch(`${supabaseUrl}/functions/v1/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || supabaseAnonKey}`,
          'Apikey': supabaseAnonKey,
        },
        body: JSON.stringify({ category, message: message.trim(), rating }),
      });

      if (!res.ok) throw new Error('Failed to submit');
      toast.success('Thank you for your feedback!');
      setSubmitted(true);
      setMessage('');
      setRating(0);
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      toast.error('Failed to submit feedback. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="glass-light rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center">
              <HiChatAlt className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-lg">Send Feedback</h2>
              <p className="text-surface-500 text-sm">Help us improve NexusLearn</p>
            </div>
          </div>

          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
              <HiCheckCircle className="w-12 h-12 text-accent-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Thank you!</h3>
              <p className="text-surface-400 text-sm">Your feedback has been submitted successfully.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        category === cat.id
                          ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                          : 'bg-surface-800/50 text-surface-400 border border-surface-700/50 hover:border-surface-600'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">Rating</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <HiStar
                        className={`w-7 h-7 transition-colors ${
                          star <= (hoverRating || rating) ? 'text-yellow-400' : 'text-surface-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-surface-500 text-sm ml-2">
                    {rating > 0 ? `${rating}/5` : 'Select rating'}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">Your Feedback</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Tell us what you think..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <HiPaperAirplane className="w-4 h-4 rotate-90" /> Submit Feedback
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
