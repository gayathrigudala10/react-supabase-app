import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiSun, HiMoon, HiAcademicCap, HiLogout, HiUser, HiBookOpen, HiChatAlt, HiStar, HiLightningBolt } from 'react-icons/hi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useProgress } from '../context/ProgressContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { enrolledCourses } = useProgress();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const handleLogout = async () => { await logout(); toast.info('Logged out successfully'); navigate('/login'); };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/courses', label: 'Courses' },
    { to: '/community', label: 'Community' },
    { to: '/leaderboard', label: 'Leaderboard' },
  ];

  const authLinks = user
    ? [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/my-courses', label: 'My Courses' },
      ]
    : [
        { to: '/login', label: 'Login' },
        { to: '/register', label: 'Sign Up' },
      ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-black/10' : 'bg-transparent'}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25 group-hover:shadow-primary-500/40 transition-shadow">
              <HiAcademicCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">NexusLearn</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.to) ? 'text-primary-400 bg-primary-400/10' : 'text-surface-300 hover:text-white hover:bg-white/5'}`}>
                {link.label}
              </Link>
            ))}
            {authLinks.map((link) => (
              <Link key={link.to} to={link.to} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive(link.to) ? 'text-primary-400 bg-primary-400/10' : 'text-surface-300 hover:text-white hover:bg-white/5'}`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <Link to="/dashboard" className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 text-xs font-semibold">
                <HiLightningBolt className="w-3.5 h-3.5" /> {user.xp || 0} XP
              </Link>
            )}
            <button onClick={toggleTheme} className="p-2 rounded-lg text-surface-400 hover:text-white hover:bg-white/5 transition-all" aria-label="Toggle theme">
              {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            </button>
            {user && (
              <Link to="/profile" className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all">
                <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-primary-500/30" />
                <span className="text-sm font-medium text-surface-200">{user.name}</span>
              </Link>
            )}
            {user && (
              <button onClick={handleLogout} className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-surface-400 hover:text-red-400 hover:bg-red-400/5 transition-all text-sm">
                <HiLogout className="w-4 h-4" />
              </button>
            )}
            {!user && (
              <Link to="/register" className="hidden lg:block btn-primary text-sm !py-2 !px-5">Get Started</Link>
            )}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg text-surface-300 hover:text-white hover:bg-white/5 transition-all">
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="lg:hidden glass border-t border-white/5 overflow-hidden">
            <div className="container-custom py-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive(link.to) ? 'text-primary-400 bg-primary-400/10' : 'text-surface-300 hover:text-white hover:bg-white/5'}`}>{link.label}</Link>
              ))}
              {authLinks.map((link) => (
                <Link key={link.to} to={link.to} className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive(link.to) ? 'text-primary-400 bg-primary-400/10' : 'text-surface-300 hover:text-white hover:bg-white/5'}`}>{link.label}</Link>
              ))}
              {user && (
                <>
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-3 rounded-lg text-surface-300 hover:text-white hover:bg-white/5 transition-all"><HiUser className="w-4 h-4" /> Profile</Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-400/5 transition-all w-full text-left text-sm"><HiLogout className="w-4 h-4" /> Logout</button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
