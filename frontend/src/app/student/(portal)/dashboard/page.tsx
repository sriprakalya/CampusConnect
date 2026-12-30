'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Bell,
  FileText,
  Filter,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import { DEPARTMENTS } from '@/data/sampleData';
import { Department, Priority } from '@/types';
import { getPriorityOrder, isAnnouncementExpired } from '@/lib/utils';
import AnnouncementCard from '@/components/AnnouncementCard';

type SortOption = 'priority' | 'newest' | 'expiring';

export default function StudentDashboardPage() {
  const { announcements, currentUser, unreadCount } = useCampus();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'My Department'>(
    'My Department'
  );
  const [selectedPriority, setSelectedPriority] = useState<Priority | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('priority');

  const userDepartment = currentUser?.department ?? 'Computer Science';

  const activeAnnouncements = useMemo(() => {
    return announcements.filter(
      (a) => a.status === 'published' && !isAnnouncementExpired(a.validUntil)
    );
  }, [announcements]);

  const filteredAnnouncements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = activeAnnouncements.filter((item) => {
      if (selectedDept === 'My Department') {
        if (
          item.department !== userDepartment &&
          item.department !== 'All Departments'
        ) {
          return false;
        }
      } else if (selectedDept !== 'All Departments') {
        if (item.department !== selectedDept) return false;
      }

      if (selectedPriority !== 'all' && item.priority !== selectedPriority) {
        return false;
      }

      if (query) {
        const matches =
          item.title.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query) ||
          item.authorName.toLowerCase().includes(query) ||
          item.department.toLowerCase().includes(query);
        if (!matches) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        const diff = getPriorityOrder(a.priority) - getPriorityOrder(b.priority);
        if (diff !== 0) return diff;
        return b.publishDate.localeCompare(a.publishDate);
      }
      if (sortBy === 'newest') {
        return b.publishDate.localeCompare(a.publishDate);
      }
      return a.validUntil.localeCompare(b.validUntil);
    });
  }, [
    activeAnnouncements,
    searchQuery,
    selectedDept,
    selectedPriority,
    sortBy,
    userDepartment,
  ]);

  const veryImportantCount = activeAnnouncements.filter(
    (a) => a.priority === 'very-important'
  ).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Student Announcements
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Showing notices for{' '}
            <span className="font-semibold text-blue-900">{userDepartment}</span>{' '}
            and campus-wide updates
          </p>
        </div>

        <Link
          href="/student/notifications"
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-2xs"
        >
          <Bell className="h-4 w-4 text-blue-800" />
          Notifications
          {unreadCount > 0 && (
            <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
              {unreadCount}
            </span>
          )}
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-900 flex items-center justify-center">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Active Notices</p>
            <p className="text-xl font-bold text-slate-900">
              {activeAnnouncements.length}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Very Important</p>
            <p className="text-xl font-bold text-slate-900">
              {veryImportantCount}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Unread Alerts</p>
            <p className="text-xl font-bold text-slate-900">{unreadCount}</p>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements by title, keyword, or faculty..."
              className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            />
          </div>

          <div className="md:col-span-4 relative">
            <Filter className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={selectedDept}
              onChange={(e) =>
                setSelectedDept(e.target.value as Department | 'My Department')
              }
              className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none"
            >
              <option value="My Department">
                My Department ({userDepartment}) + Campus
              </option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 relative">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none"
            >
              <option value="priority">Sort: Priority (High &rarr; Low)</option>
              <option value="newest">Sort: Newest First</option>
              <option value="expiring">Sort: Expiring Soon</option>
            </select>
          </div>
        </div>

        {/* Priority Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-medium text-slate-500 mr-1">
            Priority:
          </span>
          {(
            [
              { value: 'all', label: 'All Priorities' },
              { value: 'very-important', label: 'Very Important' },
              { value: 'medium', label: 'Medium' },
              { value: 'less-important', label: 'Less Important' },
            ] as const
          ).map((pill) => (
            <button
              key={pill.value}
              type="button"
              onClick={() => setSelectedPriority(pill.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                selectedPriority === pill.value
                  ? 'bg-blue-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      {filteredAnnouncements.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            No matching announcements found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or switching the department filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedDept('All Departments');
              setSelectedPriority('all');
            }}
            className="mt-4 rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAnnouncements.map((item) => (
            <AnnouncementCard
              key={item.id}
              announcement={item}
              href={`/student/announcements/${item.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
