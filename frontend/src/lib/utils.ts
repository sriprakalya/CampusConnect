import { Priority } from '@/types';

export function getTodayDateString(): string {
  return new Date().toISOString().split('T')[0];
}

export function isAnnouncementExpired(validUntil: string): boolean {
  const today = getTodayDateString();
  return validUntil < today;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getPriorityOrder(priority: Priority): number {
  switch (priority) {
    case 'very-important':
      return 0;
    case 'medium':
      return 1;
    case 'less-important':
      return 2;
  }
}

export function getPriorityMeta(priority: Priority): {
  label: string;
  badgeClass: string;
  dotClass: string;
  borderClass: string;
} {
  switch (priority) {
    case 'very-important':
      return {
        label: 'Very Important',
        badgeClass: 'bg-red-50 text-red-700 border border-red-200',
        dotClass: 'bg-red-600',
        borderClass: 'border-l-4 border-l-red-600',
      };
    case 'medium':
      return {
        label: 'Medium',
        badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200',
        dotClass: 'bg-amber-500',
        borderClass: 'border-l-4 border-l-amber-500',
      };
    case 'less-important':
      return {
        label: 'Less Important',
        badgeClass: 'bg-slate-100 text-slate-700 border border-slate-200',
        dotClass: 'bg-slate-500',
        borderClass: 'border-l-4 border-l-slate-400',
      };
  }
}
