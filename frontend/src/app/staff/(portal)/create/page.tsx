'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useCampus } from '@/context/CampusContext';
import StaffAnnouncementForm from '@/components/StaffAnnouncementForm';

export default function StaffCreateAnnouncementPage() {
  const router = useRouter();
  const { createAnnouncement } = useCampus();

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
        <h1 className="text-2xl font-bold text-slate-900">
          Create Announcement
        </h1>
        <p className="text-sm text-slate-600 mt-0.5">
          Publish a new notice, save as draft, or schedule for future release
        </p>
      </div>

      <StaffAnnouncementForm
        mode="create"
        onSubmit={(data) => {
          createAnnouncement(data);
          router.push('/staff/dashboard');
        }}
      />
    </div>
  );
}
