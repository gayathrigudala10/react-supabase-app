import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiAcademicCap, HiArrowRight, HiPlay, HiStar, HiUsers,
  HiBookOpen, HiChartBar, HiCode, HiServer, HiCube,
  HiCloud, HiCog, HiColorSwatch, HiDeviceMobile, HiShieldCheck, HiLightningBolt, HiGlobe,
  HiChatAlt, HiQuestionMarkCircle,
} from 'react-icons/hi';
import CourseCard from './CourseCard';
import courses, { categories, testimonials, stats } from './data/courses';
import { formatNumber } from './helpers';

const categoryIcons = {
  HiCode: HiCode, HiServer: HiServer, HiCube: HiCube,
  HiChartBar: HiChartBar, HiCloud: HiCloud, HiCog: HiCog,
  HiColorSwatch: HiColorSwatch, HiDeviceMobile: HiDeviceMobile,
};

export default function Home() {
  const featuredCourses = courses.filter((c) => c.featured);
  const popularCourses = courses.filter((c) => c.popular).slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-surface-950">
          <div className="absolute inset-0 hero-radial-top" />
          <div className="absolute inset-0 hero-radial-bottom" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
              <HiLightningBolt className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-primary-300">AI-Powered Learning Platform</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Master the Future of{' '}<span className="gradient-text">Technology</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg sm:text-xl text-surface-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Learn from world-class instructors with AI-powered recommendations, smart quizzes, and a personal study assistant.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/courses" className="btn-primary flex items-center gap-2 text-base">Explore Courses <HiArrowRight className="w-5 h-5" /></Link>
              <Link to="/register" className="btn-secondary flex items-center gap-2 text-base"><HiPlay className="w-5 h-5" /> Start Free</Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-12 flex items-center justify-center gap-6 text-sm text-surface-500">
              <span className="flex items-center gap-1.5"><HiShieldCheck className="w-4 h-4 text-accent-400" /> 30-day guarantee</span>
              <span className="flex items-center gap-1.5"><HiGlobe className="w-4 h-4 text-accent-400" /> 50K+ students</span>
              <span className="flex items-center gap-1.5"><HiStar className="w-4 h-4 text-accent-400" /> 4.8 avg rating</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="section-padding bg-surface-900/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Powered by <span className="gradient-text">AI</span></h2>
            <p className="text-surface-400 max-w-xl mx-auto">Smart features that adapt to your learning style</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: HiLightningBolt, title: 'AI Recommendations', desc: 'Personalized course suggestions based on your progress and interests.', color: 'primary' },
              { icon: HiChatAlt, title: 'AI Study Assistant', desc: 'Ask questions, get explanations, and receive coding help 24/7.', color: 'accent' },
              { icon: HiQuestionMarkCircle, title: 'AI Quiz Generator', desc: 'Dynamic quizzes with instant feedback and XP rewards.', color: 'primary' },
            ].map((feat, i) => (
              <motion.div key={feat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-light rounded-2xl p-8 text-center card-hover hover-glow">
                <div className={`w-14 h-14 rounded-2xl ${feat.color === 'primary' ? 'bg-primary-500/10' : 'bg-accent-500/10'} flex items-center justify-center mx-auto mb-4`}>
                  <feat.icon className={`w-7 h-7 ${feat.color === 'primary' ? 'text-primary-400' : 'text-accent-400'}`} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feat.title}</h3>
                <p className="text-surface-400 text-sm">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div variants={{ animate: { transition: { staggerChildren: 0.1 } } }} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={{ initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } }} className="glass-light rounded-2xl p-6 text-center hover-lift">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mx-auto mb-3">
                  {stat.icon === 'HiUsers' && <HiUsers className="w-6 h-6 text-primary-400" />}
                  {stat.icon === 'HiAcademicCap' && <HiAcademicCap className="w-6 h-6 text-primary-400" />}
                  {stat.icon === 'HiBookOpen' && <HiBookOpen className="w-6 h-6 text-primary-400" />}
                  {stat.icon === 'HiChartBar' && <HiChartBar className="w-6 h-6 text-primary-400" />}
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-surface-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section-padding bg-surface-900/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured <span className="gradient-text">Courses</span></h2>
            <p className="text-surface-400 max-w-xl mx-auto">Hand-picked courses to accelerate your learning journey</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/courses" className="btn-secondary inline-flex items-center gap-2">View All Courses <HiArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Popular <span className="gradient-text-accent">Categories</span></h2>
            <p className="text-surface-400 max-w-xl mx-auto">Explore courses across a wide range of technology domains</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => {
              const Icon = categoryIcons[cat.icon] || HiBookOpen;
              return (
                <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <Link to="/courses" className="glass-light rounded-xl p-5 flex flex-col items-center text-center group hover:bg-primary-500/5 hover:border-primary-500/20 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-3 group-hover:bg-primary-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-white font-medium text-sm mb-1">{cat.name}</h3>
                    <p className="text-surface-500 text-xs">{cat.count} courses</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="section-padding bg-surface-900/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Most <span className="gradient-text">Popular</span></h2>
            <p className="text-surface-400 max-w-xl mx-auto">Join thousands of learners in our top-rated courses</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">What Our <span className="gradient-text">Students</span> Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-light rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (<HiStar key={j} className="w-4 h-4 text-yellow-400" />))}
                </div>
                <p className="text-surface-300 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-surface-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-surface-900/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700" />
            <div className="absolute inset-0 cta-radial" />
            <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Start Learning?</h2>
              <p className="text-primary-100 max-w-lg mx-auto mb-8 text-lg">Join 50,000+ learners and start building the skills of tomorrow, today.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-primary-50 transition-all shadow-lg text-base">Get Started Free</Link>
                <Link to="/courses" className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all text-base">Browse Courses</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
