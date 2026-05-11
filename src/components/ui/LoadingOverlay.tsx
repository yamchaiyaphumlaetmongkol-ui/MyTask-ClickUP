import { useEffect, useState } from "react";

export function LoadingOverlay({
  isLoading,
  text = "กำลังโหลดข้อมูล...",
  progress,
  showProgress = true,
}: {
  isLoading: boolean;
  text?: string;
  progress?: number;
  showProgress?: boolean;
}) {
  const [simulatedProgress, setSimulatedProgress] = useState(0);

  useEffect(() => {
    if (isLoading && showProgress && progress === undefined) {
      setSimulatedProgress(0);
      const interval = setInterval(() => {
        setSimulatedProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + Math.random() * 8 + 2;
        });
      }, 400);
      return () => clearInterval(interval);
    }
  }, [isLoading, showProgress, progress]);

  if (!isLoading) return null;

  const currentProgress = progress !== undefined ? progress : simulatedProgress;
  const clampedProgress = Math.min(100, Math.max(0, currentProgress));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm transition-opacity">
      <div className="flex w-full max-w-sm flex-col items-center gap-5 rounded-2xl bg-white px-8 py-8 shadow-2xl ring-1 ring-slate-200">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-sky-600 border-t-transparent"></div>
        </div>
        <p className="text-center text-sm font-medium text-slate-700 animate-pulse">
          {text}
        </p>

        {showProgress && (
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              <span>ความคืบหน้า</span>
              <span>{Math.round(clampedProgress)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-sky-600 transition-all duration-300 ease-out"
                style={{ width: `${clampedProgress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
