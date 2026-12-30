'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BellRing,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  User,
} from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import { formatDate, isAnnouncementExpired } from '@/lib/utils';
import PriorityBadge from '@/components/PriorityBadge';

export default function StudentAnnouncementDetailPage() {
  const params = useParams<{ id: string }>();
  const { announcements, incrementViews } = useCampus();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const viewedRef = useRef<string | null>(null);

  const announcement = announcements.find((a) => a.id === params.id);

  useEffect(() => {
    if (announcement && viewedRef.current !== announcement.id) {
      viewedRef.current = announcement.id;
      incrementViews(announcement.id);
    }
  }, [announcement, incrementViews]);

  if (!announcement) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
        <h1 className="text-lg font-semibold text-slate-900">
          Announcement not found
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          It may have been removed or the link is invalid.
        </p>
        <Link
          href="/student/dashboard"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const expired = isAnnouncementExpired(announcement.validUntil);

  const handleDownload = (attId: string) => {
    setDownloadedId(attId);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="space-y-5">
      <Link
        href={expired ? '/student/archive' : '/student/dashboard'}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-900"
      >
        <ArrowLeft className="h-4 w-4" />
        {expired ? 'Back to Expired Archive' : 'Back to Dashboard'}
      </Link>

      <article className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <PriorityBadge priority={announcement.priority} size="md" />
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900 border border-blue-100">
              {announcement.department}
            </span>
            {expired && (
              <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200">
                Archived (Expired)
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-4">
            {announcement.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4 text-slate-400" />
              <strong className="text-slate-700">{announcement.authorName}</strong>{' '}
              ({announcement.authorRole})
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              Published {formatDate(announcement.publishDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-400" />
              Valid until {formatDate(announcement.validUntil)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-slate-400" />
              {announcement.views} views
            </span>
          </div>
        </div>

        {/* Deadline Reminder Banner */}
        {announcement.deadlineReminder.enabled && !expired && (
          <div className="bg-amber-50/80 border-b border-amber-200 px-6 sm:px-8 py-3.5 flex items-start gap-3">
            <BellRing className="h-4 w-4 text-amber-700 mt-0.5 shrink-0" />
            <div className="text-xs text-amber-900">
              <span className="font-semibold">
                Deadline Reminder ({announcement.deadlineReminder.daysBefore} day
                {announcement.deadlineReminder.daysBefore > 1 ? 's' : ''} before{' '}
                {formatDate(announcement.validUntil)}):
              </span>{' '}
              {announcement.deadlineReminder.message ||
                'Students will receive a reminder notification prior to expiry.'}
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Summary
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              {announcement.summary}
            </p>
          </div>

          <div className="text-sm sm:text-base text-slate-800 whitespace-pre-line leading-relaxed">
            {announcement.content}
          </div>

          {/* Attachments */}
          {announcement.attachments.length > 0 && (
            <div className="pt-6 border-t border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                Attachments ({announcement.attachments.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {announcement.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {att.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {att.type} &middot; {att.size}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDownload(att.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
                    >
                      {downloadedId === att.id ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
