import { Suspense } from 'react';
import StudentLayout from '@/components/layouts/StudentLayout';

export default function StudentPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
          Loading Student Portal...
        </div>
      }
    >
      <StudentLayout>{children}</StudentLayout>
    </Suspense>
  );
}
