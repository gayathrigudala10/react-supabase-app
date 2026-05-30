import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiVideoCamera, HiClock, HiUsers, HiPlay, HiCheckCircle, HiArrowRight } from 'react-icons/hi';
import { toast } from 'react-toastify';
import liveClasses from './data/liveClasses';
import { getTimeRemaining, formatDate, formatTime } from './helpers';

export default function LiveClasses() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const [reminders, setReminders] = useState([]);

  const handleJoin = (cls) => {
    toast.info(`Joining "${cls.title}"...`);
  };

  const handleReminder = (cls) => {
    if (reminders.includes(cls.id)) {
      setReminders((prev) => prev.filter((id) => id !== cls.id));
      toast.info(`Reminder removed for "${cls.title}"`);
    } else {
      setReminders((prev) => [...prev, cls.id]);
      toast.success(`Reminder set for "${cls.title}"!`);
    }
  };

  const handleRecording = (cls) => {
    toast.info(`Loading recording for "${cls.title}"...`);
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Live <span className="gradient-text">Classes</span></h1>
          <p className="text-surface-400">Join live sessions with instructors and fellow learners</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveClasses.map((cls, i) => {
            const timeRemaining = getTimeRemaining(cls.date);
            const isLive = cls.status === 'live';
            const isUpcoming = cls.status === 'upcoming';
            const isCompleted = cls.status === 'completed';

            return (
              <motion.div key={cls.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-light rounded-2xl overflow-hidden card-hover">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {isLive && <span className="flex items-center gap-1.5 text-xs font-semibold text-red-400 bg-red-400/10 px-2.5 py-1 rounded-lg"><span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> LIVE</span>}
                      {isUpcoming && <span className="text-xs font-semibold text-primary-400 bg-primary-400/10 px-2.5 py-1 rounded-lg">Upcoming</span>}
                      {isCompleted && <span className="flex items-center gap-1 text-xs font-semibold text-accent-400 bg-accent-400/10 px-2.5 py-1 rounded-lg"><HiCheckCircle className="w-3.5 h-3.5" /> Completed</span>}
                    </div>
                    <span className="text-xs text-surface-500">{cls.duration}</span>
                  </div>

                  <h3 className="text-white font-semibold text-lg mb-2">{cls.title}</h3>
                  <p className="text-surface-400 text-sm mb-4">{cls.description}</p>

                  <div className="flex items-center gap-3 mb-4">
                    <img src={cls.instructorAvatar} alt={cls.instructor} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-white text-sm font-medium">{cls.instructor}</p>
                      <p className="text-surface-500 text-xs">{cls.courseName}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-surface-400 flex items-center gap-1.5"><HiClock className="w-4 h-4" /> {formatDate(cls.date)} at {formatTime(cls.date)}</span>
                    <span className="text-surface-400 flex items-center gap-1.5"><HiUsers className="w-4 h-4" /> {cls.attendees}/{cls.maxAttendees}</span>
                  </div>

                  {isUpcoming && timeRemaining.total > 0 && (
                    <div className="flex items-center gap-3 mb-4">
                      {[
                        { label: 'D', value: timeRemaining.days },
                        { label: 'H', value: timeRemaining.hours },
                        { label: 'M', value: timeRemaining.minutes },
                        { label: 'S', value: timeRemaining.seconds },
                      ].map((unit) => (
                        <div key={unit.label} className="text-center">
                          <div className="w-12 h-12 rounded-lg bg-surface-800/50 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">{String(unit.value).padStart(2, '0')}</span>
                          </div>
                          <span className="text-surface-500 text-xs">{unit.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {isLive && (
                    <button onClick={() => handleJoin(cls)} className="btn-primary w-full text-sm flex items-center justify-center gap-2 !from-red-600 !to-red-500 shadow-red-600/25">
                      <HiVideoCamera className="w-4 h-4" /> Join Now
                    </button>
                  )}
                  {isUpcoming && (
                    <button onClick={() => handleReminder(cls)} className={`btn-primary w-full text-sm flex items-center justify-center gap-2 ${reminders.includes(cls.id) ? '!from-accent-600 !to-accent-500 shadow-accent-600/25' : ''}`}>
                      <HiClock className="w-4 h-4" /> {reminders.includes(cls.id) ? 'Reminder Set' : 'Set Reminder'}
                    </button>
                  )}
                  {isCompleted && cls.recordingUrl && (
                    <button onClick={() => handleRecording(cls)} className="btn-secondary w-full text-sm flex items-center justify-center gap-2">
                      <HiPlay className="w-4 h-4" /> Watch Recording
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
