'use client';
import { useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

const branchOptions = ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering', 'Electrical Engineering', 'Electronics Engineering'];
const levelOptions = ['Beginner', 'Intermediate', 'Advanced'];

export default function RoadmapPage() {
  const [formData, setFormData] = useState({
    branch: '',
    level: '',
    careerGoal: '',
    weeklyHours: 10,
  });
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.branch || !formData.level || !formData.careerGoal) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setError('');
    setRoadmap(null);

    try {
      const data = await api.generateRoadmap(formData);
      setRoadmap(data);
    } catch (err) {
      setError(err.message || 'Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[var(--color-surface)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">AI Roadmap Generator</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            Get a personalized learning roadmap tailored to your engineering branch, skill level, and career goals
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-6 sticky top-20">
              <h2 className="text-base font-semibold text-[var(--color-text)] mb-4">Your Profile</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Branch */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text)] mb-1.5 uppercase tracking-wide">
                    Engineering Branch
                  </label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full text-sm border border-[var(--color-border)] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent bg-white"
                  >
                    <option value="">Select branch</option>
                    {branchOptions.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                {/* Level */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text)] mb-1.5 uppercase tracking-wide">
                    Current Level
                  </label>
                  <div className="flex gap-2">
                    {levelOptions.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setFormData({ ...formData, level: l })}
                        className={`flex-1 text-xs font-medium px-3 py-2 rounded-lg transition-colors ${
                          formData.level === l
                            ? 'bg-[var(--color-primary)] text-white'
                            : 'bg-gray-100 text-[var(--color-text-secondary)] hover:bg-gray-200'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Career Goal */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text)] mb-1.5 uppercase tracking-wide">
                    Career Goal
                  </label>
                  <input
                    type="text"
                    value={formData.careerGoal}
                    onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                    placeholder="e.g., Machine Learning Engineer"
                    className="w-full text-sm border border-[var(--color-border)] rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
                  />
                </div>

                {/* Weekly Hours */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text)] mb-1.5 uppercase tracking-wide">
                    Weekly Study Hours: {formData.weeklyHours}h
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="40"
                    value={formData.weeklyHours}
                    onChange={(e) => setFormData({ ...formData, weeklyHours: parseInt(e.target.value) })}
                    className="w-full accent-[var(--color-primary)]"
                  />
                  <div className="flex justify-between text-xs text-[var(--color-text-light)]">
                    <span>2h</span>
                    <span>40h</span>
                  </div>
                </div>

                {error && (
                  <p className="text-xs text-[var(--color-danger)]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium text-sm py-3 rounded-lg transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Generating...
                    </span>
                  ) : 'Generate Roadmap'}
                </button>
              </form>
            </div>
          </div>

          {/* Roadmap Display */}
          <div className="lg:col-span-2">
            {!roadmap && !loading && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-12 text-center">
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">Your Learning Roadmap</h3>
                <p className="text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
                  Fill in your profile on the left and click &quot;Generate Roadmap&quot; to get a personalized learning path powered by AI.
                </p>
              </div>
            )}

            {loading && (
              <div className="bg-white border border-[var(--color-border)] rounded-lg p-12 text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-8 h-8 animate-spin text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">Generating Your Roadmap</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Our AI is analyzing your profile and matching courses...
                </p>
              </div>
            )}

            {roadmap && (
              <div className="space-y-6 animate-fade-in">
                {/* Roadmap Header */}
                <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                  <h2 className="text-xl font-bold text-[var(--color-text)]">{roadmap.roadmapTitle}</h2>
                  <div className="flex items-center gap-4 mt-2 text-sm text-[var(--color-text-secondary)]">
                    <span>{roadmap.steps?.length} steps</span>
                    <span>•</span>
                    <span>~{roadmap.totalEstimatedWeeks} weeks total</span>
                  </div>
                </div>

                {/* Steps */}
                {roadmap.steps?.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    {/* Timeline */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm font-semibold shrink-0">
                        {step.stepNumber}
                      </div>
                      {i < roadmap.steps.length - 1 && (
                        <div className="w-0.5 flex-1 bg-[var(--color-border)] my-1" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="bg-white border border-[var(--color-border)] rounded-lg p-5 flex-1 mb-2">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-[var(--color-text)]">{step.title}</h3>
                          <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">{step.description}</p>
                          <p className="text-xs text-[var(--color-text-light)] mt-2">
                            ⏱️ Estimated: {step.estimatedWeeks} weeks
                          </p>
                        </div>
                      </div>

                      {step.matchedCourse && (
                        <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-[var(--color-success)]">📚 Matched Course:</span>
                            <Link href="/courses" className="text-xs font-medium text-[var(--color-primary)] hover:underline">
                              {step.matchedCourse}
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Summary */}
                <div className="bg-[var(--color-primary-light)] border border-blue-200 rounded-lg p-5">
                  <h3 className="text-sm font-semibold text-[var(--color-primary)] mb-1">🎯 Summary</h3>
                  <p className="text-xs text-blue-700">
                    Follow this {roadmap.steps?.length}-step roadmap over approximately {roadmap.totalEstimatedWeeks} weeks studying {formData.weeklyHours} hours per week. Matched courses from our platform will accelerate your learning toward becoming a {formData.careerGoal}.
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
