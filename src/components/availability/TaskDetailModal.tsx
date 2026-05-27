import React from "react";
import type { MstTask } from "@prisma/client";

interface TaskDetailModalProps {
  task: MstTask & { space: { name: string } | null };
  onClose: () => void;
}

export function TaskDetailModal({ task, onClose }: TaskDetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div className="flex min-h-full items-center justify-center">
        <div
          className="flex w-full max-w-lg max-h-[min(90dvh,calc(100dvh-2rem))] flex-col overflow-hidden rounded-xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-detail-title"
        >
        <div className="flex shrink-0 items-start justify-between border-b border-neutral-100 p-6 pb-4">
          <div>
            <h2 id="task-detail-title" className="mb-1 text-xl font-bold text-neutral-900">
              {task.taskName}
            </h2>
            <div className="text-sm font-medium text-neutral-500  bg-neutral-100  px-2 py-1 rounded-md inline-block">
              {task.space?.name ?? "No Space"}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-700 :text-neutral-200 transition-colors bg-neutral-100 hover:bg-neutral-200  :bg-neutral-700 p-2 rounded-full"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Start Date</div>
              <div className="text-neutral-900 ">
                {task.startDate ? new Date(task.startDate).toLocaleDateString("th-TH") : "-"}
              </div>
            </div>
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Due Date</div>
              <div className="text-neutral-900 ">
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString("th-TH") : "-"}
              </div>
            </div>
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Estimate</div>
              <div className="text-neutral-900  font-mono">
                {task.estimatePoint}
              </div>
            </div>
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Actual</div>
              <div className="text-neutral-900  font-mono">
                {task.actualPoint}
              </div>
            </div>
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Status</div>
              <div className="text-neutral-900 ">
                <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800  ">
                  {task.status ?? "Unknown"}
                </span>
              </div>
            </div>
            <div className="bg-neutral-50  p-3 rounded-lg border border-neutral-100 ">
              <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">Priority</div>
              <div className="text-neutral-900 ">
                {task.priority ?? "-"}
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 justify-end border-t border-neutral-100 p-4">
          {task.url && (
            <a
              href={task.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700"
            >
              เปิดใน ClickUp
            </a>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
