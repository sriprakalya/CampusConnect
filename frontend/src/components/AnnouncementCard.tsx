import Link from 'next/link';
import { Calendar, Paperclip, User, Eye, Clock } from 'lucide-react';
import { Announcement } from '@/types';
import { formatDate, getPriorityMeta, isAnnouncementExpired } from '@/lib/utils';
import PriorityBadge from './PriorityBadge';

interface AnnouncementCardProps {
  announcement: Announcement;
  href?: string;
  footerActions?: React.ReactNode;
  showStatus?: boolean;
}

export default function AnnouncementCard({
  announcement,
  href,
  footerActions,
  showStatus = false,
}: AnnouncementCardProps) {
  const meta = getPriorityMeta(announcement.priority);
  const expired = isAnnouncementExpired(announcement.validUntil);

  const statusStyles: Record<Announcement['status'], string> = {
    published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    draft: 'bg-slate-100 text-slate-700 border-slate-200',
    scheduled: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  return (
    <article
      className={`bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-sm transition-shadow p-5 ${meta.borderClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <PriorityBadge priority={announcement.priority} />
          <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-900 border border-blue-100">
            {announcement.department}
          </span>
          {showStatus && (
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium capitalize border ${statusStyles[announcement.status]}`}
            >
              {announcement.status}
            </span>
          )}
          {expired && (
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 border border-slate-200">
              Expired
            </span>
          )}
        </div>
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(announcement.publishDate)}
        </span>
      </div>

      {href ? (
        <Link href={href} className="group block">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-800 transition-colors mb-1.5">
            {announcement.title}
          </h3>
        </Link>
      ) : (
        <h3 className="text-base font-semibold text-slate-900 mb-1.5">
          {announcement.title}
        </h3>
      )}

      <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
        {announcement.summary}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-slate-400" />
            {announcement.authorName}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            Valid until {formatDate(announcement.validUntil)}
          </span>
          {announcement.attachments.length > 0 && (
            <span className="flex items-center gap-1 text-blue-800 font-medium">
              <Paperclip className="h-3.5 w-3.5" />
              {announcement.attachments.length} file
              {announcement.attachments.length > 1 ? 's' : ''}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5 text-slate-400" />
            {announcement.views}
          </span>
        </div>

        {footerActions ? (
          <div className="flex items-center gap-2">{footerActions}</div>
        ) : href ? (
          <Link
            href={href}
            className="text-xs font-semibold text-blue-800 hover:text-blue-950 transition-colors"
          >
            Read details &rarr;
          </Link>
        ) : null}
      </div>
    </article>
  );
}
