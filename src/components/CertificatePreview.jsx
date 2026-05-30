import { HiAcademicCap, HiDownload, HiStar } from 'react-icons/hi';
import { toast } from 'react-toastify';

export default function CertificatePreview({ cert, user }) {
  const handleDownload = () => {
    const certText = [
      '========================================',
      '       CERTIFICATE OF COMPLETION        ',
      '           NexusLearn                   ',
      '========================================',
      '',
      `This certifies that`,
      '',
      `  ${cert.studentName || user?.name || 'Student'}`,
      '',
      'has successfully completed the course',
      '',
      `  ${cert.courseName}`,
      '',
      `Issued on: ${cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}`,
      '',
      '========================================',
    ].join('\n');

    const blob = new Blob([certText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${cert.courseName.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Certificate downloaded!');
  };

  return (
    <div className="relative glass-light rounded-2xl overflow-hidden">
      <div className="absolute inset-0 cert-radial" />
      <div className="relative p-8 sm:p-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/20">
          <HiAcademicCap className="w-8 h-8 text-white" />
        </div>
        <p className="text-surface-500 text-sm font-medium tracking-widest uppercase mb-2">Certificate of Completion</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">NexusLearn</h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto my-4" />
        <p className="text-surface-400 text-sm mb-1">This certifies that</p>
        <h3 className="text-xl sm:text-2xl font-bold gradient-text mb-1">{cert.studentName || user?.name || 'Student'}</h3>
        <p className="text-surface-400 text-sm mb-4">has successfully completed</p>
        <h4 className="text-lg font-semibold text-white mb-1">{cert.courseName}</h4>
        <p className="text-surface-500 text-sm mb-6">Issued on {cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}</p>
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <HiStar key={i} className="w-4 h-4 text-primary-400" />
          ))}
        </div>
        <button onClick={handleDownload} className="btn-primary inline-flex items-center gap-2 text-sm">
          <HiDownload className="w-4 h-4" /> Download PDF
        </button>
      </div>
    </div>
  );
}
