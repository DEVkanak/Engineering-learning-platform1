'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProgressBar from '@/components/ProgressBar';
import { api } from '@/lib/api';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));

    async function load() {
      try {
        const data = await api.getMyEnrollments();
        setEnrollments(data);
      } catch (err) {
        console.error('Failed to load enrollments:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [router]);

  const activeCount = enrollments.filter(e => e.status === 'active').length;
  const completedCount = enrollments.filter(e => e.status === 'completed').length;

  if (!user) return null;

  return (
    <div className="bg-[var(--color-surface)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Dashboard</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">Welcome back, {user.name}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
            <p className="text-xs font-semibold text-[var(--color-text-light)] uppercase tracking-wide">Enrolled</p>
            <p className="text-2xl font-bold text-[var(--color-text)] mt-1">{enrollments.length}</p>
          </div>
          <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
            <p className="text-xs font-semibold text-[var(--color-text-light)] uppercase tracking-wide">In Progress</p>
            <p className="text-2xl font-bold text-[var(--color-primary)] mt-1">{activeCount}</p>
          </div>
          <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
            <p className="text-xs font-semibold text-[var(--color-text-light)] uppercase tracking-wide">Completed</p>
            <p className="text-2xl font-bold text-[var(--color-success)] mt-1">{completedCount}</p>
          </div>
          <div className="bg-white border border-[var(--color-border)] rounded-lg p-5">
            <p className="text-xs font-semibold text-[var(--color-text-light)] uppercase tracking-wide">Certificates</p>
            <p className="text-2xl font-bold text-[var(--color-accent)] mt-1">{completedCount}</p>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="bg-white border border-[var(--color-border)] rounded-lg">
          <div className="p-5 border-b border-[var(--color-border)]">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">My Courses</h2>
          </div>

          {loading ? (
            <div className="p-5 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-20 bg-gray-100 rounded animate-pulse" />
              ))}
            </div>
          ) : enrollments.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-3">📚</div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-4">You haven&apos;t enrolled in any courses yet.</p>
              <Link href="/courses" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
                Browse courses →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border)]">
              {enrollments.map((enrollment) => (
                <div key={enrollment._id} className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <Link href={`/courses/${enrollment.course?._id}`} className="text-sm font-semibold text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors">
                        {enrollment.course?.title}
                      </Link>
                      <div className="flex items-center gap-3 mt-1 text-xs text-[var(--color-text-light)]">
                        <span>{enrollment.course?.branch}</span>
                        <span>•</span>
                        <span>{enrollment.course?.instructor?.name}</span>
                        <span>•</span>
                        <span>{enrollment.course?.duration}</span>
                      </div>
                    </div>
                    <div className="sm:w-48">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-[var(--color-text-secondary)]">Progress</span>
                        <span className="text-xs font-medium text-[var(--color-text)]">{enrollment.progress}%</span>
                      </div>
                      <ProgressBar progress={enrollment.progress} />
                    </div>
                    <div className="shrink-0">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        enrollment.status === 'completed' ? 'bg-emerald-50 text-emerald-700' :
                        enrollment.status === 'paused' ? 'bg-amber-50 text-amber-700' :
                        'bg-blue-50 text-blue-700'
                      }`}>
                        {enrollment.status === 'completed' ? 'Completed' : enrollment.status === 'paused' ? 'Paused' : 'Active'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <Link href="/roadmap" className="bg-white border border-[var(--color-border)] rounded-lg p-5 hover:border-[var(--color-primary)] transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[var(--color-primary-light)] rounded-lg flex items-center justify-center">
                <span className="text-lg">🗺️</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">AI Roadmap Generator</h3>
                <p className="text-xs text-[var(--color-text-light)]">Get a personalized learning path for your career goals</p>
              </div>
            </div>
          </Link>
          <Link href="/courses" className="bg-white border border-[var(--color-border)] rounded-lg p-5 hover:border-[var(--color-primary)] transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[var(--color-primary-light)] rounded-lg flex items-center justify-center">
                <span className="text-lg">📚</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">Browse Courses</h3>
                <p className="text-xs text-[var(--color-text-light)]">Explore courses across 6 engineering branches</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
