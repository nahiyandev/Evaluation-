"use client";

import React, { useState } from "react";
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  TaskPriority,
  TaskStatus,
} from "@/types/task";

interface FloatingActionBarProps {
  selectedCount: number;
  onBulkStatus: (status: TaskStatus) => void;
  onBulkPriority: (priority: TaskPriority) => void;
  onBulkDelete: () => void;
  onClearSelection: () => void;
}

export function FloatingActionBar({
  selectedCount,
  onBulkStatus,
  onBulkPriority,
  onBulkDelete,
  onClearSelection,
}: FloatingActionBarProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  if (selectedCount === 0) return null;

  return (
    <div
      role="region"
      aria-label="Bulk task actions"
      className="fixed bottom-4 left-1/2 z-30 w-[calc(100vw-1.5rem)] max-w-2xl -translate-x-1/2 rounded-xl border border-zinc-200 bg-white/95 px-3 py-2.5 shadow-lg backdrop-blur-sm transition-all duration-150 sm:w-auto sm:px-4 dark:border-zinc-700 dark:bg-zinc-900/95"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-md bg-zinc-900 px-2 py-0.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
            {selectedCount} selected
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Bulk update status"
            value=""
            onChange={(e) => {
              if (e.target.value) {
                onBulkStatus(e.target.value as TaskStatus);
                setConfirmingDelete(false);
              }
            }}
            className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
          >
            <option value="" disabled>
              Set status...
            </option>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            aria-label="Bulk update priority"
            value=""
            onChange={(e) => {
              if (e.target.value) {
                onBulkPriority(e.target.value as TaskPriority);
                setConfirmingDelete(false);
              }
            }}
            className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
          >
            <option value="" disabled>
              Set priority...
            </option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>

          {confirmingDelete ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setConfirmingDelete(false);
                  onBulkDelete();
                }}
                className="h-8 rounded-lg bg-rose-600 px-2.5 text-xs font-medium text-white transition-colors hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
              >
                Confirm delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="h-8 rounded-lg border border-zinc-200 px-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              className="h-8 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 dark:border-rose-900/70 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-950"
            >
              Delete
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setConfirmingDelete(false);
              onClearSelection();
            }}
            className="h-8 rounded-lg px-2 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
