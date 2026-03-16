export default function ProgressBar({ progress, className = '' }) {
  return (
    <div className={`w-full bg-gray-100 rounded-full h-2 ${className}`}>
      <div
        className="h-2 rounded-full transition-all duration-500 ease-out"
        style={{
          width: `${Math.min(100, Math.max(0, progress))}%`,
          backgroundColor: progress >= 100 ? 'var(--color-success)' : 'var(--color-primary)',
        }}
      />
    </div>
  );
}
