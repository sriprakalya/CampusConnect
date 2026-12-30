import { Suspense } from 'react';
import StaffLayout from '@/components/layouts/StaffLayout';

export default function StaffPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm text-slate-500">
          Loading Staff Portal...
        </div>
      }
    >
      <StaffLayout>{children}</StaffLayout>
    </Suspense>
  );
}
