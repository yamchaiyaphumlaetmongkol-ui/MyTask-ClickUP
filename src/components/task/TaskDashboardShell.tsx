import type { ReactNode } from "react";

type TaskDashboardShellProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
};

export function TaskDashboardShell({
  children,
  title,
  subtitle,
}: TaskDashboardShellProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30 text-slate-800">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        {(title ?? subtitle) && (
          <div className="mb-8">
            {title && (
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </main>
  );
}
