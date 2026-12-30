'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Archive,
  Bell,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  User,
  X,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, unreadCount, demoLogin } = useCampus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-ensure demo student session if user navigates directly to a student portal URL
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      demoLogin('student');
    }
  }, [currentUser, demoLogin]);

  const navItems = [
    {
      label: 'Dashboard',
      href: '/student/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Notifications',
      href: '/student/notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    {
      label: 'Expired Archive',
      href: '/student/archive',
      icon: Archive,
    },
    {
      label: 'Profile',
      href: '/student/profile',
      icon: User,
    },
  ];

  const handleLogout = () => {
    logout();
    router.push('/student/login');
  };

  const displayName =
    currentUser?.role === 'student' ? currentUser.name : 'Aarav Sharma';
  const displayDept =
    currentUser?.role === 'student' ? currentUser.department : 'Computer Science';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-blue-950 text-white border-r border-blue-900">
        <div className="flex items-center gap-3 px-6 h-16 border-b border-blue-900">
          <div className="h-9 w-9 rounded-lg bg-blue-700 flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm tracking-tight">CampusConnect</p>
            <p className="text-[11px] text-blue-200 uppercase tracking-wider">
              Student Portal
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href === '/student/dashboard' &&
                pathname.startsWith('/student/announcements'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-900/70 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="inline-flex items-center justify-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-900">
          <div className="mb-3 px-2">
            <p className="text-sm font-medium text-white truncate">{displayName}</p>
            <p className="text-xs text-blue-200 truncate">{displayDept}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-blue-100 hover:bg-blue-900 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-blue-950 text-white border-b border-blue-900">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/student/dashboard" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-blue-700 flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-semibold text-sm">CampusConnect</span>
              <span className="ml-2 text-[10px] bg-blue-800 px-1.5 py-0.5 rounded text-blue-100 uppercase">
                Student
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/student/notifications"
              className="relative p-2 rounded-lg hover:bg-blue-900"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg hover:bg-blue-900 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="px-3 pb-4 pt-2 border-t border-blue-900 space-y-1 bg-blue-950">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active ? 'bg-blue-800 text-white' : 'text-blue-100 hover:bg-blue-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-blue-100 hover:bg-blue-900 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
