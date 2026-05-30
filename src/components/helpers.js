export function formatDuration(duration) {
  return duration;
}

export function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export function getLevelColor(level) {
  switch (level.toLowerCase()) {
    case 'beginner':
      return 'text-accent-400 bg-accent-400/10 border-accent-400/20';
    case 'intermediate':
      return 'text-primary-400 bg-primary-400/10 border-primary-400/20';
    case 'advanced':
      return 'text-red-400 bg-red-400/10 border-red-400/20';
    default:
      return 'text-surface-400 bg-surface-400/10 border-surface-400/20';
  }
}

export function getCategoryIcon(category) {
  const map = {
    'Frontend': 'HiCode',
    'Backend': 'HiServer',
    'Full-Stack': 'HiCube',
    'Data Science': 'HiChartBar',
    'Cloud': 'HiCloud',
    'DevOps': 'HiCog',
    'Design': 'HiColorSwatch',
    'Mobile': 'HiDeviceMobile',
  };
  return map[category] || 'HiBookOpen';
}

export function generateId() {
  return crypto.randomUUID();
}

export function truncate(str, length = 100) {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function getTimeRemaining(targetDate) {
  const total = new Date(targetDate) - new Date();
  if (total <= 0) return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { total, days, hours, minutes, seconds };
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
}

export function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit',
  });
}

export function getXPForLevel(level) {
  return level * 500;
}

export function getLevelFromXP(xp) {
  return Math.floor(xp / 500) + 1;
}
