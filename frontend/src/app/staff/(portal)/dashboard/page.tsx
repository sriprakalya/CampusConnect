'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CalendarClock,
  CheckCircle2,
  Eye,
  FileEdit,
  FileText,
  Pencil,
  PlusCircle,
  Search,
  Send,
  Trash2,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import { AnnouncementStatus } from '@/types';
import AnnouncementCard from '@/components/AnnouncementCard';

type TabFilter = 'all' | AnnouncementStatus;

export default function StaffDashboardPage() {
  const { announcements, currentUser, updateAnnouncement, deleteAnnouncement } =
    useCampus();

  const [activeTab, setActiveTab] = useState<TabFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyMine, setOnlyMine] = useState(true);

  const staffId = currentUser?.id ?? 'staff-1';

  const scopedAnnouncements = useMemo(() => {
    return onlyMine
      ? announcements.filter((a) => a.authorId === staffId)
      : announcements;
  }, [announcements, onlyMine, staffId]);

  const counts = useMemo(() => {
    return {
      all: scopedAnnouncements.length,
      published: scopedAnnouncements.filter((a) => a.status === 'published')
        .length,
      draft: scopedAnnouncements.filter((a) => a.status === 'draft').length,
      scheduled: scopedAnnouncements.filter((a) => a.status === 'scheduled')
        .length,
      views: scopedAnnouncements.reduce((sum, a) => sum + a.views, 0),
    };
  }, [scopedAnnouncements]);

  const filteredList = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scopedAnnouncements
      .filter((a) => (activeTab === 'all' ? true : a.status === activeTab))
      .filter((a) => {
        if (!query) return true;
        return (
          a.title.toLowerCase().includes(query) ||
          a.summary.toLowerCase().includes(query) ||
          a.department.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [scopedAnnouncements, activeTab, searchQuery]);

  const handlePublishDraft = (id: string) => {
    updateAnnouncement(id, { status: 'published' });
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
      deleteAnnouncement(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Staff Dashboard</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage published notices, drafts, and scheduled campus announcements
          </p>
        </div>

        <Link
          href="/staff/create"
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          Create Announcement
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Published</p>
            <p className="text-xl font-bold text-slate-900">
              {counts.published}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <FileEdit className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Drafts</p>
            <p className="text-xl font-bold text-slate-900">{counts.draft}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center">
            <CalendarClock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Scheduled</p>
            <p className="text-xl font-bold text-slate-900">
              {counts.scheduled}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <Eye className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Total Views</p>
            <p className="text-xl font-bold text-slate-900">{counts.views}</p>
          </div>
        </div>
      </div>

      {/* Controls & Tabs */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements..."
              className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={onlyMine}
              onChange={(e) => setOnlyMine(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
            />
            Show only my announcements
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {(
            [
              { key: 'all', label: `All (${counts.all})` },
              { key: 'published', label: `Published (${counts.published})` },
              { key: 'draft', label: `Drafts (${counts.draft})` },
              { key: 'scheduled', label: `Scheduled (${counts.scheduled})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-blue-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List */}
      {filteredList.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <FileText className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-base font-semibold text-slate-900">
            No announcements in this category
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Create a new announcement or switch tabs to view other notices.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredList.map((item) => {
            const isOwn = item.authorId === staffId;
            return (
              <AnnouncementCard
                key={item.id}
                announcement={item}
                showStatus
                footerActions={
                  isOwn ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {item.status === 'draft' && (
                        <button
                          type="button"
                          onClick={() => handlePublishDraft(item.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Publish
                        </button>
                      )}
                      <Link
                        href={`/staff/edit/${item.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic">
                      Read-only (other faculty)
                    </span>
                  )
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
