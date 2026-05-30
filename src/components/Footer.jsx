import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiAcademicCap, HiMail, HiGlobe, HiHeart } from 'react-icons/hi';
import { toast } from 'react-toastify';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email');
      return;
    }
    toast.success('Subscribed successfully!');
    setEmail('');
  };

  return (
    <footer className="bg-surface-950 border-t border-surface-800/50">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <HiAcademicCap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">NexusLearn</span>
            </Link>
            <p className="text-surface-400 text-sm leading-relaxed max-w-xs">
              The future of online learning. Master in-demand skills with expert-led courses and hands-on projects.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2.5">
              <li><Link to="/courses" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Browse Courses</Link></li>
              <li><Link to="/community" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Community</Link></li>
              <li><Link to="/leaderboard" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Leaderboard</Link></li>
              <li><Link to="/live-classes" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Live Classes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2.5">
              <li><Link to="/courses" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Blog</Link></li>
              <li><Link to="/community" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Documentation</Link></li>
              <li><Link to="/community" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Community</Link></li>
              <li><Link to="/dashboard" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
            <p className="text-surface-400 text-sm mb-4">Get the latest courses and updates.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input-field !py-2 !text-sm flex-1"
              />
              <button type="submit" className="btn-primary !py-2 !px-4 text-sm whitespace-nowrap">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-surface-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-surface-500 text-sm">
            &copy; {new Date().getFullYear()} NexusLearn. All rights reserved.
          </p>
          <p className="text-surface-500 text-sm flex items-center gap-1">
            Made with <HiHeart className="w-4 h-4 text-red-400" /> for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
