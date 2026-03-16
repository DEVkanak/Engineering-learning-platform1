import Link from 'next/link';

const branches = [
  'Computer Science', 'Mechanical Engineering', 'Civil Engineering',
  'Chemical Engineering', 'Electrical Engineering', 'Electronics Engineering',
];

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <span className="text-lg font-semibold text-white">EngLearn</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              India&apos;s leading engineering education platform. Learn from top IIT and NIT professors with structured, industry-relevant courses.
            </p>
          </div>

          {/* Branches */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Engineering Branches</h4>
            <ul className="space-y-2">
              {branches.map((branch) => (
                <li key={branch}>
                  <Link href={`/courses?branch=${encodeURIComponent(branch)}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {branch}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2">
              <li><Link href="/courses" className="text-sm text-gray-400 hover:text-white transition-colors">All Courses</Link></li>
              <li><Link href="/roadmap" className="text-sm text-gray-400 hover:text-white transition-colors">AI Roadmap Generator</Link></li>
              <li><Link href="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">Student Dashboard</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-gray-400">Help Center</span></li>
              <li><span className="text-sm text-gray-400">Terms of Service</span></li>
              <li><span className="text-sm text-gray-400">Privacy Policy</span></li>
              <li><span className="text-sm text-gray-400">Contact Us</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">&copy; 2026 EngLearn. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-sm text-gray-500">Built for engineering students across India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
