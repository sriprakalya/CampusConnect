'use client';

import React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import StaffAnnouncementForm from '@/components/StaffAnnouncementForm';

export default function StaffEditAnnouncementPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { announcements, currentUser, updateAnnouncement } = useCampus();

  const staffId = currentUser?.id ?? 'staff-1';
  const announcement = announcements.find((a) => a.id === params.id);

  if (!announcement) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
        <h1 className="text-lg font-semibold text-slate-900">
          Announcement not found
        </h1>
        <Link
          href="/staff/dashboard"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (announcement.authorId !== staffId) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
        <h1 className="text-lg font-semibold text-slate-900">
          Permission Denied
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          You can only edit announcements that you created.
        </p>
        <Link
          href="/staff/dashboard"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          href="/staff/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-900 mb-3"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Edit Announcement</h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Update details, priority, validity dates, or attachments
        </p>
      </div>

      <StaffAnnouncementForm
        mode="edit"
        initialData={announcement}
        onSubmit={(data) => {
          updateAnnouncement(announcement.id, data);
          router.push('/staff/dashboard');
        }}
      />
    </div>
  );
}
