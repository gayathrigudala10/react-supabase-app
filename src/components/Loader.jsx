export default function Loader() {
  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 border-2 border-primary-500/30 rounded-full" />
          <div className="w-12 h-12 border-2 border-transparent border-t-primary-500 rounded-full animate-spin absolute top-0 left-0" />
        </div>
        <p className="text-surface-400 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
