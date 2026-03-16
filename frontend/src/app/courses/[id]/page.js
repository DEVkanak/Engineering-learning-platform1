'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

function StarRating({ rating, size = 'w-4 h-4' }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`${size} ${star <= Math.round(rating) ? 'star-filled' : 'star-empty'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [openModule, setOpenModule] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getCourse(params.id);
        setCourse(data);
      } catch (err) {
        console.error('Failed to load course:', err);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) load();
  }, [params.id]);

  const handleEnroll = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setEnrolling(true);
    try {
      await api.enroll(course._id);
      alert('Successfully enrolled!');
      router.push('/dashboard');
    } catch (err) {
      alert(err.message || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-2/3" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-xl font-semibold text-[var(--color-text)]">Course not found</h2>
        <Link href="/courses" className="text-sm text-[var(--color-primary)] hover:underline mt-2 inline-block">Browse all courses</Link>
      </div>
    );
  }

  const totalLessons = course.modules?.reduce((sum, mod) => sum + (mod.lessons?.length || 0), 0) || 0;

  return (
    <div className="bg-[var(--color-surface)] min-h-screen">
      {/* Course Header */}
      <div className="bg-white border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <nav className="text-xs text-[var(--color-text-light)] mb-4">
                <Link href="/courses" className="hover:text-[var(--color-primary)]">Courses</Link>
                <span className="mx-2">›</span>
                <span>{course.branch}</span>
              </nav>
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-text)] mb-3">{course.title}</h1>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4 leading-relaxed max-w-2xl">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-[var(--color-text)]">{course.rating?.toFixed(1)}</span>
                  <StarRating rating={course.rating || 0} />
                  <span className="text-[var(--color-text-light)]">({course.reviewCount} reviews)</span>
                </div>
                <span className="text-[var(--color-text-light)]">{course.enrollmentCount?.toLocaleString()} students</span>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center">
                  <span className="text-sm font-semibold text-[var(--color-primary)]">{course.instructor?.name?.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{course.instructor?.name}</p>
                  <p className="text-xs text-[var(--color-text-light)]">{course.instructor?.institution}</p>
                </div>
              </div>
            </div>

            {/* Sidebar Card */}
            <div className="lg:w-80 shrink-0">
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-5 lg:sticky lg:top-20">
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-5xl">
                    {course.branch === 'Computer Science' && '💻'}
                    {course.branch === 'Mechanical Engineering' && '⚙️'}
                    {course.branch === 'Civil Engineering' && '🏗️'}
                    {course.branch === 'Chemical Engineering' && '🧪'}
                    {course.branch === 'Electrical Engineering' && '⚡'}
                    {course.branch === 'Electronics Engineering' && '📡'}
                  </span>
                </div>
                <div className="text-2xl font-bold text-[var(--color-text)] mb-4">
                  {course.price === 0 ? 'Free' : `₹${course.price?.toLocaleString()}`}
                </div>
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium text-sm py-3 rounded-lg transition-colors disabled:opacity-50"
                >
                  {enrolling ? 'Enrolling...' : 'Enroll Now'}
                </button>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Duration</span>
                    <span className="font-medium text-[var(--color-text)]">{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Difficulty</span>
                    <span className="font-medium text-[var(--color-text)]">{course.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Modules</span>
                    <span className="font-medium text-[var(--color-text)]">{course.modules?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Lessons</span>
                    <span className="font-medium text-[var(--color-text)]">{totalLessons}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Language</span>
                    <span className="font-medium text-[var(--color-text)]">{course.language || 'English'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-secondary)]">Certificate</span>
                    <span className="font-medium text-[var(--color-text)]">{course.certificate ? 'Yes' : 'No'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-8">
            {/* Learning Outcomes */}
            {course.learningOutcomes?.length > 0 && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">What You&apos;ll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.learningOutcomes.map((outcome, i) => (
                    <div key={i} className="flex gap-2">
                      <svg className="w-5 h-5 text-[var(--color-success)] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-[var(--color-text-secondary)]">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Curriculum */}
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
              <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
                Curriculum
                <span className="text-sm font-normal text-[var(--color-text-light)] ml-2">
                  {course.modules?.length} modules • {totalLessons} lessons
                </span>
              </h2>
              <div className="space-y-2">
                {course.modules?.map((mod, i) => (
                  <div key={i} className="border border-[var(--color-border)] rounded-lg overflow-hidden">
                    <button
                      onClick={() => setOpenModule(openModule === i ? -1 : i)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div>
                        <span className="text-sm font-medium text-[var(--color-text)]">
                          Module {i + 1}: {mod.title}
                        </span>
                        <span className="text-xs text-[var(--color-text-light)] ml-2">{mod.duration}</span>
                      </div>
                      <svg className={`w-5 h-5 text-[var(--color-text-light)] transition-transform ${openModule === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openModule === i && (
                      <div className="border-t border-[var(--color-border)] bg-gray-50">
                        {mod.lessons?.map((lesson, j) => (
                          <div key={j} className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)] last:border-b-0">
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-[var(--color-text-light)]">
                                {lesson.type === 'video' && '▶️'}
                                {lesson.type === 'reading' && '📖'}
                                {lesson.type === 'quiz' && '📝'}
                                {lesson.type === 'assignment' && '💼'}
                              </span>
                              <span className="text-sm text-[var(--color-text-secondary)]">{lesson.title}</span>
                            </div>
                            <span className="text-xs text-[var(--color-text-light)]">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            {course.prerequisites?.length > 0 && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">Prerequisites</h2>
                <ul className="space-y-2">
                  {course.prerequisites.map((req, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                      <span className="w-1.5 h-1.5 bg-[var(--color-text-light)] rounded-full" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Instructor */}
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
              <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">Instructor</h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center shrink-0">
                  <span className="text-2xl font-semibold text-[var(--color-primary)]">{course.instructor?.name?.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-text)]">{course.instructor?.name}</h3>
                  <p className="text-sm text-[var(--color-primary)]">{course.instructor?.institution}</p>
                  <p className="text-xs text-[var(--color-text-light)] mt-0.5">{course.instructor?.specialization}</p>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2 leading-relaxed">{course.instructor?.bio}</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            {course.reviews?.length > 0 && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
                  Student Reviews
                  <span className="text-sm font-normal text-[var(--color-text-light)] ml-2">({course.reviews.length})</span>
                </h2>
                <div className="space-y-4">
                  {course.reviews.map((review, i) => (
                    <div key={i} className="pb-4 border-b border-[var(--color-border)] last:border-b-0 last:pb-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--color-surface-alt)] flex items-center justify-center">
                          <span className="text-xs font-medium">{review.userName?.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--color-text)]">{review.userName}</p>
                          <StarRating rating={review.rating} size="w-3 h-3" />
                        </div>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certificate */}
            {course.certificate && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                <h2 className="text-lg font-semibold text-[var(--color-text)] mb-3">Certificate of Completion</h2>
                <div className="border-2 border-dashed border-[var(--color-border)] rounded-lg p-6 text-center">
                  <div className="text-4xl mb-3">🏆</div>
                  <p className="text-sm font-medium text-[var(--color-text)]">EngLearn Certificate</p>
                  <p className="text-xs text-[var(--color-text-light)] mt-1">
                    Earn a shareable certificate upon completing all modules in {course.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
