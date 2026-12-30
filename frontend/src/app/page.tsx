'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';

export default function HomePage() {
  const router = useRouter();
  const { demoLogin } = useCampus();

  const handleQuickDemo = (role: 'student' | 'staff') => {
    demoLogin(role);
    router.push(role === 'student' ? '/student/dashboard' : '/staff/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-sm">
              CC
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight">
              CampusConnect
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 hidden sm:inline">
            College Announcement &amp; Notice Platform
          </span>
        </div>
      </header>

      {/* Main Hero & Portal Cards */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-blue-900 mb-4">
            <Bell className="h-3.5 w-3.5" />
            Centralized Campus Communication
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Stay updated with every department notice
          </h1>
          <p className="text-slate-600 text-base">
            Select your portal below to view academic announcements, manage
            department circulars, and track upcoming deadlines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student Portal Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-blue-900 text-white flex items-center justify-center mb-5">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Student Portal
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Browse department announcements, filter by priority, track deadline
                reminders, and access expired notice archives.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-800" />
                  Priority-sorted department feeds
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-800" />
                  Real-time notification center
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-800" />
                  Expired announcements archive
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={() => handleQuickDemo('student')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                Enter Student Demo
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/student/login"
                  className="text-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Student Sign In
                </Link>
                <Link
                  href="/student/register"
                  className="text-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>

          {/* Staff Portal Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-5">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Staff &amp; Faculty Portal
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Publish announcements, manage drafts and scheduled notices, set
                validity dates, and attach official circulars.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  Create &amp; edit department notices
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  Published, Draft &amp; Scheduled views
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  Deadline reminder &amp; attachment tools
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={() => handleQuickDemo('staff')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Enter Staff Demo
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/staff/login"
                  className="text-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Staff Sign In
                </Link>
                <Link
                  href="/staff/register"
                  className="text-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
            Very Important
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            Medium Priority
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
            Less Important
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" />
            Automatic Expiry Archiving
          </span>
        </div>
      </main>
    </div>
  );
}
