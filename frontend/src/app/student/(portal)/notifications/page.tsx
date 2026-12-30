'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCheck, Circle, MailOpen } from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import { formatDate } from '@/lib/utils';
import PriorityBadge from '@/components/PriorityBadge';

export default function StudentNotificationsPage() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markNotificationUnread,
    markAllNotificationsRead,
  } = useCampus();

  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-600 mt-0.5">
            You have{' '}
            <span className="font-semibold text-blue-900">{unreadCount}</span>{' '}
            unread notification{unreadCount === 1 ? '' : 's'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
          >
            <CheckCheck className="h-4 w-4" />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        {(
          [
            { key: 'all', label: `All (${notifications.length})` },
            { key: 'unread', label: `Unread (${unreadCount})` },
            {
              key: 'read',
              label: `Read (${notifications.length - unreadCount})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              filter === tab.key
                ? 'bg-blue-900 text-white'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notification List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <Bell className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-base font-semibold text-slate-900">
            No notifications in this view
          </p>
          <p className="text-sm text-slate-500 mt-1">
            You&apos;re all caught up with campus updates.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                item.read
                  ? 'bg-white border-slate-200'
                  : 'bg-blue-50/40 border-blue-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {!item.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-800" />
                    )}
                    <PriorityBadge priority={item.priority} />
                    <span className="text-xs font-medium text-slate-500">
                      {item.department}
                    </span>
                    <span className="text-xs text-slate-400">
                      &middot; {formatDate(item.createdAt)}
                    </span>
                  </div>

                  <Link
                    href={`/student/announcements/${item.announcementId}`}
                    onClick={() => markNotificationRead(item.id)}
                    className="block text-base font-semibold text-slate-900 hover:text-blue-800"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-slate-600">{item.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      item.read
                        ? markNotificationUnread(item.id)
                        : markNotificationRead(item.id)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {item.read ? (
                      <>
                        <Circle className="h-3.5 w-3.5 text-blue-800" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5 text-emerald-600" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <Link
                    href={`/student/announcements/${item.announcementId}`}
                    onClick={() => markNotificationRead(item.id)}
                    className="rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
