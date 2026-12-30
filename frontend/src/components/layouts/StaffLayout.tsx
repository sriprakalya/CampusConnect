'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout, demoLogin } = useCampus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-ensure demo staff session if user navigates directly to a staff portal URL
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'staff') {
      demoLogin('staff');
    }
  }, [currentUser, demoLogin]);

  const navItems = [
    {
      label: 'Dashboard',
      href: '/staff/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Create Announcement',
      href: '/staff/create',
      icon: PlusCircle,
    },
    {
      label: 'Profile',
      href: '/staff/profile',
      icon: User,
    },
  ];

  const handleLogout = () => {
    logout();
    router.push('/staff/login');
  };

  const displayName =
    currentUser?.role === 'staff' ? currentUser.name : 'Dr. Priya Nair';
  const displayDept =
    currentUser?.role === 'staff' ? currentUser.department : 'Computer Science';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-slate-900 text-white border-r border-slate-800">
        <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-800">
          <div className="h-9 w-9 rounded-lg bg-blue-800 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm tracking-tight">CampusConnect</p>
            <p className="text-[11px] text-blue-300 uppercase tracking-wider">
              Staff Portal
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href === '/staff/dashboard' && pathname.startsWith('/staff/edit'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-blue-800 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="mb-3 px-2">
            <p className="text-sm font-medium text-white truncate">{displayName}</p>
            <p className="text-xs text-slate-400 truncate">{displayDept}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/staff/dashboard" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-blue-800 flex items-center justify-center">
              <ShieldCheck className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-semibold text-sm">CampusConnect</span>
              <span className="ml-2 text-[10px] bg-blue-800 px-1.5 py-0.5 rounded text-blue-100 uppercase">
                Staff
              </span>
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="px-3 pb-4 pt-2 border-t border-slate-800 space-y-1 bg-slate-900">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    active ? 'bg-blue-800 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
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
