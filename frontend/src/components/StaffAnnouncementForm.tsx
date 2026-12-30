'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BellRing,
  Calendar,
  FileText,
  Paperclip,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  Announcement,
  AnnouncementStatus,
  Attachment,
  Department,
  Priority,
} from '@/types';
import { DEPARTMENTS, SAMPLE_ATTACHMENTS_CATALOG } from '@/data/sampleData';
import { getTodayDateString } from '@/lib/utils';

interface StaffAnnouncementFormProps {
  initialData?: Announcement;
  mode: 'create' | 'edit';
  onSubmit: (data: {
    title: string;
    summary: string;
    content: string;
    department: Department;
    priority: Priority;
    status: AnnouncementStatus;
    publishDate: string;
    validUntil: string;
    deadlineReminder: {
      enabled: boolean;
      daysBefore: number;
      message?: string;
    };
    attachments: Attachment[];
  }) => void;
}

export default function StaffAnnouncementForm({
  initialData,
  mode,
  onSubmit,
}: StaffAnnouncementFormProps) {
  const router = useRouter();
  const today = getTodayDateString();

  const [title, setTitle] = useState(initialData?.title ?? '');
  const [summary, setSummary] = useState(initialData?.summary ?? '');
  const [content, setContent] = useState(initialData?.content ?? '');
  const [department, setDepartment] = useState<Department>(
    initialData?.department ?? 'Computer Science'
  );
  const [priority, setPriority] = useState<Priority>(
    initialData?.priority ?? 'medium'
  );
  const [status, setStatus] = useState<AnnouncementStatus>(
    initialData?.status ?? 'published'
  );
  const [publishDate, setPublishDate] = useState(
    initialData?.publishDate ?? today
  );
  const [validUntil, setValidUntil] = useState(
    initialData?.validUntil ?? '2027-01-31'
  );
  const [reminderEnabled, setReminderEnabled] = useState(
    initialData?.deadlineReminder.enabled ?? true
  );
  const [daysBefore, setDaysBefore] = useState(
    initialData?.deadlineReminder.daysBefore ?? 2
  );
  const [reminderMessage, setReminderMessage] = useState(
    initialData?.deadlineReminder.message ?? ''
  );
  const [attachments, setAttachments] = useState<Attachment[]>(
    initialData?.attachments ?? []
  );
  const [error, setError] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: Attachment[] = Array.from(files).map((file, idx) => {
      const sizeKB = Math.max(1, Math.round(file.size / 1024));
      const formattedSize =
        sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
      const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
      return {
        id: `att-${Date.now()}-${idx}`,
        name: file.name,
        size: formattedSize,
        type: ext,
      };
    });

    setAttachments((prev) => [...prev, ...added]);
    e.target.value = '';
  };

  const handleAddSampleAttachment = (sample: Attachment) => {
    if (attachments.some((a) => a.name === sample.name)) return;
    setAttachments((prev) => [
      ...prev,
      { ...sample, id: `att-${Date.now()}-${sample.id}` },
    ]);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || title.trim().length < 5) {
      setError('Title must be at least 5 characters.');
      return;
    }
    if (!summary.trim()) {
      setError('Please provide a short summary.');
      return;
    }
    if (!content.trim()) {
      setError('Announcement details cannot be empty.');
      return;
    }
    if (!publishDate || !validUntil) {
      setError('Please select both publish date and valid until date.');
      return;
    }
    if (validUntil < publishDate) {
      setError('Valid Until date must be on or after the Publish Date.');
      return;
    }

    onSubmit({
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      department,
      priority,
      status,
      publishDate,
      validUntil,
      deadlineReminder: {
        enabled: reminderEnabled,
        daysBefore,
        message: reminderMessage.trim() || undefined,
      },
      attachments,
    });
  };

  const priorityOptions: {
    value: Priority;
    label: string;
    desc: string;
    activeClass: string;
  }[] = [
    {
      value: 'very-important',
      label: 'Very Important',
      desc: 'Urgent exams, deadlines & critical notices',
      activeClass: 'border-red-600 bg-red-50/70 text-red-900',
    },
    {
      value: 'medium',
      label: 'Medium',
      desc: 'Events, lab schedules & department updates',
      activeClass: 'border-amber-500 bg-amber-50/70 text-amber-900',
    },
    {
      value: 'less-important',
      label: 'Less Important',
      desc: 'General circulars & optional activities',
      activeClass: 'border-slate-500 bg-slate-100 text-slate-900',
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Basic Details */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <h2 className="text-base font-semibold text-slate-900">
          Announcement Details
        </h2>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., End-Semester Examination Timetable Release"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Target Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value as Department)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Publication Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as AnnouncementStatus)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            >
              <option value="published">Published (Visible immediately)</option>
              <option value="draft">Draft (Save for later)</option>
              <option value="scheduled">Scheduled (Future publish date)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Short Summary *
          </label>
          <input
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="One or two sentences shown on the announcement feed card"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Full Content *
          </label>
          <textarea
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write complete instructions, dates, venue, or guidelines..."
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
          />
        </div>
      </div>

      {/* Priority & Validity Dates */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-blue-800" />
          <h2 className="text-base font-semibold text-slate-900">
            Priority &amp; Validity Dates
          </h2>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Priority Level
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {priorityOptions.map((opt) => {
              const selected = priority === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriority(opt.value)}
                  className={`text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                    selected
                      ? opt.activeClass
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <p className="text-sm font-semibold">{opt.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Publish Date
            </label>
            <input
              type="date"
              value={publishDate}
              onChange={(e) => setPublishDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Valid Until (Expiry Date)
            </label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
            />
          </div>
        </div>
      </div>

      {/* Deadline Reminders */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BellRing className="h-4 w-4 text-blue-800" />
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Deadline Reminder
              </h2>
              <p className="text-xs text-slate-500">
                Automatically notify students before the announcement expires
              </p>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
            />
            <span className="text-sm font-medium text-slate-700">Enabled</span>
          </label>
        </div>

        {reminderEnabled && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Remind Before
              </label>
              <select
                value={daysBefore}
                onChange={(e) => setDaysBefore(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none"
              >
                <option value={1}>1 day before expiry</option>
                <option value={2}>2 days before expiry</option>
                <option value={3}>3 days before expiry</option>
                <option value={5}>5 days before expiry</option>
                <option value={7}>7 days before expiry</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Custom Reminder Note (Optional)
              </label>
              <input
                type="text"
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
                placeholder="e.g., Remember to submit your signed form before 5 PM"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Attachments */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Paperclip className="h-4 w-4 text-blue-800" />
          <h2 className="text-base font-semibold text-slate-900">Attachments</h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="inline-flex items-center justify-center gap-2 rounded-lg border border-dashed border-blue-300 bg-blue-50/50 px-4 py-2.5 text-sm font-medium text-blue-900 hover:bg-blue-50 cursor-pointer transition-colors">
            <Upload className="h-4 w-4" />
            Select Files from Device
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <span className="text-xs text-slate-500">
            PDF, DOCX, XLSX, or PNG (stored locally in session state)
          </span>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-2">
            Or quick-attach a sample campus document:
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_ATTACHMENTS_CATALOG.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleAddSampleAttachment(sample)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-blue-800" />
                {sample.name}
              </button>
            ))}
          </div>
        </div>

        {attachments.length > 0 && (
          <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {attachments.map((att) => (
              <li
                key={att.id}
                className="flex items-center justify-between px-4 py-2.5 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 text-blue-800 shrink-0" />
                  <span className="font-medium text-slate-800 truncate">
                    {att.name}
                  </span>
                  <span className="text-xs text-slate-500 shrink-0">
                    ({att.size})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveAttachment(att.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-md cursor-pointer"
                  aria-label={`Remove ${att.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Form Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push('/staff/dashboard')}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
        >
          {mode === 'create' ? 'Save Announcement' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
