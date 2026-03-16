import Link from 'next/link';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`w-4 h-4 ${star <= Math.round(rating) ? 'star-filled' : 'star-empty'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CourseCard({ course }) {
  const branchColors = {
    'Computer Science': 'bg-blue-50 text-blue-700',
    'Mechanical Engineering': 'bg-orange-50 text-orange-700',
    'Civil Engineering': 'bg-green-50 text-green-700',
    'Chemical Engineering': 'bg-purple-50 text-purple-700',
    'Electrical Engineering': 'bg-yellow-50 text-yellow-700',
    'Electronics Engineering': 'bg-red-50 text-red-700',
  };

  const difficultyColors = {
    'Beginner': 'bg-emerald-50 text-emerald-700',
    'Intermediate': 'bg-amber-50 text-amber-700',
    'Advanced': 'bg-rose-50 text-rose-700',
  };

  return (
    <Link href={`/courses/${course._id}`} className="block group">
      <div className="bg-white border border-[var(--color-border)] rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200">
        {/* Thumbnail placeholder */}
        <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl">
              {course.branch === 'Computer Science' && '💻'}
              {course.branch === 'Mechanical Engineering' && '⚙️'}
              {course.branch === 'Civil Engineering' && '🏗️'}
              {course.branch === 'Chemical Engineering' && '🧪'}
              {course.branch === 'Electrical Engineering' && '⚡'}
              {course.branch === 'Electronics Engineering' && '📡'}
            </span>
          </div>
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-medium px-2 py-1 rounded ${difficultyColors[course.difficulty] || 'bg-gray-100 text-gray-700'}`}>
              {course.difficulty}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${branchColors[course.branch] || 'bg-gray-100 text-gray-700'}`}>
              {course.branch}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-[var(--color-text)] mb-1 group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
            {course.title}
          </h3>
          <p className="text-xs text-[var(--color-text-secondary)] mb-3 line-clamp-2">
            {course.description}
          </p>

          {/* Instructor */}
          <p className="text-xs text-[var(--color-text-light)] mb-2">
            {course.instructor?.name || 'Instructor'} • {course.instructor?.institution || ''}
          </p>

          {/* Rating & Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-[var(--color-text)]">{course.rating?.toFixed(1)}</span>
              <StarRating rating={course.rating || 0} />
              <span className="text-xs text-[var(--color-text-light)]">({course.reviewCount || 0})</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--color-border)]">
            <span className="text-xs text-[var(--color-text-secondary)]">{course.duration}</span>
            <span className="text-sm font-semibold text-[var(--color-text)]">
              {course.price === 0 ? 'Free' : `₹${course.price?.toLocaleString()}`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
