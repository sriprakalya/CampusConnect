'use client';

import React, { useMemo, useState } from 'react';
import { Archive, Filter, Search } from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import { DEPARTMENTS } from '@/data/sampleData';
import { Department } from '@/types';
import { isAnnouncementExpired } from '@/lib/utils';
import AnnouncementCard from '@/components/AnnouncementCard';

export default function StudentArchivePage() {
  const { announcements } = useCampus();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department>('All Departments');

  const expiredAnnouncements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return announcements
      .filter(
        (a) => a.status === 'published' && isAnnouncementExpired(a.validUntil)
      )
      .filter((a) => {
        if (selectedDept !== 'All Departments' && a.department !== selectedDept) {
          return false;
        }
        if (query) {
          return (
            a.title.toLowerCase().includes(query) ||
            a.summary.toLowerCase().includes(query) ||
            a.authorName.toLowerCase().includes(query)
          );
        }
        return true;
      })
      .sort((a, b) => b.validUntil.localeCompare(a.validUntil));
  }, [announcements, searchQuery, selectedDept]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Expired Announcements Archive
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Past college circulars and notices whose validity period has ended
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-7 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search archived announcements..."
            className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-5 relative">
          <Filter className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value as Department)}
            className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {expiredAnnouncements.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <Archive className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-base font-semibold text-slate-900">
            No archived announcements found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Expired announcements will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {expiredAnnouncements.map((item) => (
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
