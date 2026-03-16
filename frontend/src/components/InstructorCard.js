export default function InstructorCard({ instructor }) {
  return (
    <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center shrink-0">
          <span className="text-xl font-semibold text-[var(--color-primary)]">
            {instructor.name?.charAt(0) || 'I'}
          </span>
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-semibold text-[var(--color-text)]">{instructor.name}</h4>
          <p className="text-xs text-[var(--color-primary)] font-medium">{instructor.institution}</p>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{instructor.specialization}</p>
          <p className="text-xs text-[var(--color-text-light)] mt-2 line-clamp-3 leading-relaxed">
            {instructor.bio}
          </p>
        </div>
      </div>
    </div>
  );
}
