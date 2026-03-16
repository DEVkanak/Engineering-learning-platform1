'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import CourseCard from '@/components/CourseCard';
import InstructorCard from '@/components/InstructorCard';
import TestimonialCard from '@/components/TestimonialCard';
import { api } from '@/lib/api';

const branches = [
  { name: 'Computer Science', icon: '💻', desc: 'Software, AI, Data Science' },
  { name: 'Mechanical Engineering', icon: '⚙️', desc: 'Thermodynamics, Design, Manufacturing' },
  { name: 'Civil Engineering', icon: '🏗️', desc: 'Structures, Geotechnical, Transport' },
  { name: 'Chemical Engineering', icon: '🧪', desc: 'Process, Reaction, Heat Transfer' },
  { name: 'Electrical Engineering', icon: '⚡', desc: 'Power Systems, Control, Circuits' },
  { name: 'Electronics Engineering', icon: '📡', desc: 'VLSI, Embedded, Communication' },
];

const testimonials = [
  { name: 'Rahul Mehta', quote: 'EngLearn helped me crack my placement at Google. The DSA course is genuinely the best I have taken — clear explanations, great problems, and structured progression.', rating: 5, course: 'Data Structures and Algorithms' },
  { name: 'Ananya Gupta', quote: 'As a mechanical engineering student, finding quality online courses was tough. EngLearn changed that completely. The thermodynamics course by Dr. Sharma is brilliant.', rating: 5, course: 'Engineering Thermodynamics' },
  { name: 'Karthik Rajan', quote: 'The AI Roadmap Generator gave me a clear path from beginner to embedded systems engineer. I am now 4 months into the roadmap and progressing steadily.', rating: 4, course: 'Embedded Systems and IoT' },
  { name: 'Priyanka Reddy', quote: 'The course quality rivals what I experienced at NIT. Instructors from IITs bring real research experience into the lectures. Highly recommended for GATE prep.', rating: 5, course: 'Control Systems' },
];

export default function Home() {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getCourses({ limit: 6 });
        setFeaturedCourses(data.courses || []);
        // Extract unique instructors
        const uniqueInstructors = [];
        const seen = new Set();
        for (const course of data.courses || []) {
          if (course.instructor && !seen.has(course.instructor._id)) {
            seen.add(course.instructor._id);
            uniqueInstructors.push(course.instructor);
          }
        }
        setInstructors(uniqueInstructors.slice(0, 4));
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#f8fafc] border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-block bg-[var(--color-primary-light)] text-[var(--color-primary)] text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Trusted by 50,000+ engineering students
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-text)] leading-tight mb-4">
              Master Engineering with India&apos;s Top Professors
            </h1>
            <p className="text-base md:text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed max-w-2xl">
              Structured courses from IIT and NIT faculty across 6 engineering branches. Get a personalized learning roadmap powered by AI and earn certificates that matter.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/courses" className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium text-sm px-6 py-3 rounded-lg transition-colors">
                Explore Courses
              </Link>
              <Link href="/roadmap" className="bg-white hover:bg-gray-50 text-[var(--color-text)] font-medium text-sm px-6 py-3 rounded-lg border border-[var(--color-border)] transition-colors">
                Try AI Roadmap Generator
              </Link>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-10 pt-8 border-t border-[var(--color-border)]">
              <div>
                <p className="text-2xl font-bold text-[var(--color-text)]">24+</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Courses</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--color-text)]">8</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Expert Instructors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--color-text)]">50K+</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Students</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--color-text)]">6</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Branches</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Branches */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-text)]">Engineering Branches</h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">Choose your specialization and start learning</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {branches.map((branch) => (
              <Link
                key={branch.name}
                href={`/courses?branch=${encodeURIComponent(branch.name)}`}
                className="bg-white border border-[var(--color-border)] rounded-lg p-4 text-center hover:border-[var(--color-primary)] hover:shadow-sm transition-all group"
              >
                <div className="text-3xl mb-2">{branch.icon}</div>
                <h3 className="text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">{branch.name.replace(' Engineering', '')}</h3>
                <p className="text-xs text-[var(--color-text-light)] mt-1">{branch.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text)]">Featured Courses</h2>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Top-rated courses from expert instructors</p>
            </div>
            <Link href="/courses" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
              View all →
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border border-[var(--color-border)] rounded-lg h-80 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Instructors */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-text)]">Learn from the Best</h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">Our instructors are faculty at India&apos;s premier engineering institutions</p>
          </div>
          {instructors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {instructors.map((inst) => (
                <InstructorCard key={inst._id} instructor={inst} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Dr. Rajesh Kumar', institution: 'IIT Delhi', specialization: 'Computer Science', bio: 'Professor with 15+ years of experience in algorithms and machine learning.' },
                { name: 'Dr. Priya Sharma', institution: 'IIT Bombay', specialization: 'Mechanical Engineering', bio: 'Associate Professor specializing in thermodynamics and fluid mechanics.' },
                { name: 'Dr. Arun Patel', institution: 'NIT Karnataka', specialization: 'Civil Engineering', bio: 'Head of department with expertise in structural analysis and earthquake engineering.' },
                { name: 'Dr. Sneha Iyer', institution: 'IIT Madras', specialization: 'Chemical Engineering', bio: 'Professor with focus on process optimization and green chemistry.' },
              ].map((inst, i) => (
                <InstructorCard key={i} instructor={inst} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-text)]">What Students Say</h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">Hear from students who transformed their engineering careers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--color-primary)] rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Start Your Engineering Journey?</h2>
            <p className="text-sm text-blue-100 mb-6 max-w-xl mx-auto">
              Get a personalized learning roadmap generated by AI, tailored to your branch, skill level, and career goals.
            </p>
            <Link href="/roadmap" className="inline-block bg-white text-[var(--color-primary)] font-medium text-sm px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors">
              Generate Your Roadmap
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
