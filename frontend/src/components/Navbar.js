'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav className="bg-white border-b border-[var(--color-border)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-lg font-semibold text-[var(--color-text)]">EngLearn</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/courses" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              Courses
            </Link>
            <Link href="/roadmap" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
              AI Roadmap
            </Link>
            {user && (
              <Link href="/dashboard" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
                Dashboard
              </Link>
            )}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-[var(--color-text-secondary)]">Hi, {user.name.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] transition-colors">
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">
                  Log in
                </Link>
                <Link href="/register" className="text-sm font-medium text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] px-4 py-2 rounded-lg transition-colors">
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {menuOpen && (
          <div className="md:hidden border-t border-[var(--color-border)] py-4 space-y-3">
            <Link href="/courses" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]" onClick={() => setMenuOpen(false)}>Courses</Link>
            <Link href="/roadmap" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]" onClick={() => setMenuOpen(false)}>AI Roadmap</Link>
            {user && (
              <Link href="/dashboard" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]" onClick={() => setMenuOpen(false)}>Dashboard</Link>
            )}
            {!user && (
              <div className="flex gap-3 pt-2">
                <Link href="/login" className="text-sm font-medium text-[var(--color-primary)]" onClick={() => setMenuOpen(false)}>Log in</Link>
                <Link href="/register" className="text-sm font-medium text-white bg-[var(--color-primary)] px-4 py-2 rounded-lg" onClick={() => setMenuOpen(false)}>Sign up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
