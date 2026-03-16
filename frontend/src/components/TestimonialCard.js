export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
      <div className="flex items-center gap-0.5 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg key={star} className={`w-4 h-4 ${star <= testimonial.rating ? 'star-filled' : 'star-empty'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="text-sm text-[var(--color-text)] leading-relaxed mb-4">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[var(--color-surface-alt)] flex items-center justify-center">
          <span className="text-sm font-medium text-[var(--color-text-secondary)]">{testimonial.name?.charAt(0)}</span>
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--color-text)]">{testimonial.name}</p>
          <p className="text-xs text-[var(--color-text-light)]">{testimonial.course}</p>
        </div>
      </div>
    </div>
  );
}
