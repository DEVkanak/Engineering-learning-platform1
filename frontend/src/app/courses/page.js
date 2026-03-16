'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import CourseCard from '@/components/CourseCard';
import { api } from '@/lib/api';

const branchOptions = ['All', 'Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering', 'Electrical Engineering', 'Electronics Engineering'];
const difficultyOptions = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="bg-[var(--color-surface)] min-h-screen flex items-center justify-center"><p className="text-[var(--color-text-secondary)]">Loading courses...</p></div>}>
      <CoursesContent />
    </Suspense>
  );
}

function CoursesContent() {
  const searchParams = useSearchParams();
  const initialBranch = searchParams.get('branch') || 'All';

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [branch, setBranch] = useState(initialBranch);
  const [difficulty, setDifficulty] = useState('All');
  const [search, setSearch] = useState('');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = {};
        if (branch !== 'All') params.branch = branch;
        if (difficulty !== 'All') params.difficulty = difficulty;
        if (search) params.search = search;
        params.limit = 24;

        const data = await api.getCourses(params);
        setCourses(data.courses || []);
        setTotal(data.total || 0);
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [branch, difficulty, search]);

  return (
    <div className="bg-[var(--color-surface)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">All Courses</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            {total} courses available across 6 engineering branches
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-5 sticky top-20">
              {/* Search */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-[var(--color-text)] mb-2 uppercase tracking-wide">Search</label>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full text-sm border border-[var(--color-border)] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
                />
              </div>

              {/* Branch Filter */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-[var(--color-text)] mb-2 uppercase tracking-wide">Branch</label>
                <div className="space-y-1.5">
                  {branchOptions.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBranch(b)}
                      className={`block w-full text-left text-sm px-3 py-1.5 rounded transition-colors ${
                        branch === b
                          ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)] font-medium'
                          : 'text-[var(--color-text-secondary)] hover:bg-gray-50'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label className="block text-xs font-semibold text-[var(--color-text)] mb-2 uppercase tracking-wide">Difficulty</label>
                <div className="flex flex-wrap gap-2">
                  {difficultyOptions.map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                        difficulty === d
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-gray-100 text-[var(--color-text-secondary)] hover:bg-gray-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Course Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white border border-[var(--color-border)] rounded-lg h-80 animate-pulse" />
                ))}
              </div>
            ) : courses.length === 0 ? (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-12 text-center">
                <p className="text-[var(--color-text-secondary)]">No courses found matching your filters.</p>
                <button onClick={() => { setBranch('All'); setDifficulty('All'); setSearch(''); }} className="text-sm text-[var(--color-primary)] font-medium mt-2 hover:underline">
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
