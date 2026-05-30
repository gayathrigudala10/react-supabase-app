import { motion } from 'framer-motion';
import { HiAcademicCap, HiDownload, HiStar } from 'react-icons/hi';
import { toast } from 'react-toastify';
import CertificatePreview from './CertificatePreview';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import courses from './data/courses';

export default function Certificates() {
  const { user } = useAuth();
  const { enrolledCourses, getCourseProgress, certificates, addCertificate } = useProgress();

  const enrolled = courses.filter((c) => enrolledCourses.includes(c.id));
  const completedCourses = enrolled.filter((c) => getCourseProgress(c.id, c.lessonsCount) === 100);

  const handleGenerate = async (course) => {
    await addCertificate({ courseId: course.id, courseName: course.title, studentName: user?.name });
    toast.success('Certificate generated!');
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">My <span className="gradient-text">Certificates</span></h1>
          <p className="text-surface-400">Earn certificates by completing courses</p>
        </motion.div>

        {certificates.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-white mb-6">Earned Certificates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <CertificatePreview key={cert.id} cert={cert} user={user} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-lg font-semibold text-white mb-6">Available Certificates</h2>
          {completedCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedCourses.map((course) => {
                const hasCert = certificates.some((c) => c.courseId === course.id);
                return (
                  <div key={course.id} className="glass-light rounded-xl p-5 flex items-center gap-4">
                    <img src={course.thumbnail} alt={course.title} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium text-sm truncate">{course.title}</h3>
                      <p className="text-accent-400 text-xs mt-1 flex items-center gap-1"><HiStar className="w-3 h-3" /> 100% Complete</p>
                    </div>
                    {hasCert ? (
                      <span className="text-xs text-surface-500">Generated</span>
                    ) : (
                      <button onClick={() => handleGenerate(course)} className="btn-primary !py-2 !px-4 text-xs flex items-center gap-1.5">
                        <HiAcademicCap className="w-3.5 h-3.5" /> Generate
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="glass-light rounded-2xl p-12 text-center">
              <HiAcademicCap className="w-12 h-12 text-surface-600 mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">No certificates available yet</h3>
              <p className="text-surface-400 mb-6">Complete a course to earn your first certificate</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
