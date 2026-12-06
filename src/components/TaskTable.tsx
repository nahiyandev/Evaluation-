"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  formatFullTimestamp,
  formatShortDate,
  PRIORITY_PILL_CLASSES,
  STATUS_PILL_CLASSES,
  TAG_PILL_CLASSES,
} from "@/lib/styles";
import {
  SortDirection,
  SortField,
  Task,
  TASK_PRIORITIES,
  TASK_STATUSES,
  TaskPriority,
  TaskStatus,
} from "@/types/task";

interface TaskTableProps {
  tasks: Task[];
  totalTaskCount: number;
  selectedIds: Set<string>;
  sortField: SortField;
  sortDirection: SortDirection;
  highlightedTaskId: string | null;
  onSort: (field: SortField) => void;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onUpdateTitle: (id: string, title: string) => void;
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  onUpdatePriority: (id: string, priority: TaskPriority) => void;
  onDeleteTask: (id: string) => void;
  onClearFilters: () => void;
  onOpenNewTask: () => void;
}

const COLUMNS: { field: SortField; label: string; className?: string }[] = [
  { field: "title", label: "Title", className: "min-w-[230px]" },
  { field: "status", label: "Status", className: "w-[140px]" },
  { field: "priority", label: "Priority", className: "w-[120px]" },
  { field: "tag", label: "Tag", className: "w-[110px]" },
  { field: "updatedAt", label: "Updated", className: "w-[125px]" },
];

export function TaskTable({
  tasks,
  totalTaskCount,
  selectedIds,
  sortField,
  sortDirection,
  highlightedTaskId,
  onSort,
  onToggleSelect,
  onToggleSelectAll,
  onUpdateTitle,
  onUpdateStatus,
  onUpdatePriority,
  onDeleteTask,
  onClearFilters,
  onOpenNewTask,
}: TaskTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const selectAllRef = useRef<HTMLInputElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);
  const rowRefs = useRef<Record<string, HTMLTableRowElement | null>>({});

  const visibleSelectedCount = tasks.filter((t) => selectedIds.has(t.id)).length;
  const allVisibleSelected =
    tasks.length > 0 && visibleSelectedCount === tasks.length;
  const isIndeterminate =
    visibleSelectedCount > 0 && visibleSelectedCount < tasks.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  useEffect(() => {
    if (highlightedTaskId && rowRefs.current[highlightedTaskId]) {
      rowRefs.current[highlightedTaskId]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [highlightedTaskId]);

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setDraftTitle(task.title);
  };

  const commitEdit = (id: string) => {
    const trimmed = draftTitle.trim();
    if (trimmed) {
      onUpdateTitle(id, trimmed);
    }
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraftTitle("");
  };

  if (totalTaskCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 rounded-full border border-zinc-200 bg-zinc-50 p-3 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          No tasks yet
        </h3>
        <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
          Your workspace is empty. Create a task to get started.
        </p>
        <button
          type="button"
          onClick={onOpenNewTask}
          className="mt-4 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus-visible:ring-zinc-100"
        >
          Create task
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-3 rounded-full border border-zinc-200 bg-zinc-50 p-3 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          No matching tasks
        </h3>
        <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
          Try adjusting your search query or status and priority filters.
        </p>
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-4 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:focus-visible:ring-zinc-100"
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
      <div className="max-h-[calc(100vh-245px)] min-h-[320px] overflow-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-50/95 backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/95">
            <tr>
              <th className="w-10 px-3 py-2.5">
                <input
                  ref={selectAllRef}
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={onToggleSelectAll}
                  aria-label="Select all visible tasks"
                  className="h-4 w-4 cursor-pointer rounded border-zinc-300 text-zinc-900 accent-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-600 dark:accent-zinc-100 dark:focus-visible:ring-zinc-100"
                />
              </th>
              {COLUMNS.map((col) => {
                const isSorted = sortField === col.field;
                return (
                  <th
                    key={col.field}
                    className={`px-3 py-2.5 text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400 ${col.className ?? ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSort(col.field)}
                      className="inline-flex items-center gap-1 rounded px-1 py-0.5 -ml-1 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:ring-zinc-100"
                    >
                      <span>{col.label}</span>
                      <span className="inline-flex flex-col text-zinc-400 dark:text-zinc-500">
                        {isSorted ? (
                          sortDirection === "asc" ? (
                            <svg
                              className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-label="Sorted ascending"
                            >
                              <path
                                fillRule="evenodd"
                                d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                          ) : (
                            <svg
                              className="h-3.5 w-3.5 text-zinc-900 dark:text-zinc-100"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-label="Sorted descending"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )
                        ) : (
                          <svg
                            className="h-3.5 w-3.5 opacity-40"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M7 7l3-3 3 3H7zm0 6l3 3 3-3H7z" />
                          </svg>
                        )}
                      </span>
                    </button>
                  </th>
                );
              })}
              <th className="w-28 px-3 py-2.5 text-right text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {tasks.map((task) => {
              const isSelected = selectedIds.has(task.id);
              const isEditing = editingId === task.id;
              const isHighlighted = highlightedTaskId === task.id;
              const isConfirmingDelete = confirmDeleteId === task.id;

              return (
                <tr
                  key={task.id}
                  ref={(el) => {
                    rowRefs.current[task.id] = el;
                  }}
                  className={`group transition-colors duration-150 ${
                    isHighlighted
                      ? "bg-amber-50/80 dark:bg-amber-950/30"
                      : isSelected
                        ? "bg-zinc-100/70 dark:bg-zinc-800/50"
                        : "hover:bg-zinc-50/90 dark:hover:bg-zinc-800/30"
                  }`}
                >
                  <td className="px-3 py-2.5 align-middle">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(task.id)}
                      aria-label={`Select task ${task.title}`}
                      className="h-4 w-4 cursor-pointer rounded border-zinc-300 text-zinc-900 accent-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-600 dark:accent-zinc-100 dark:focus-visible:ring-zinc-100"
                    />
                  </td>

                  <td className="px-3 py-2.5 align-middle">
                    <div className="flex items-center gap-2">
                      <span className="hidden shrink-0 font-mono text-[11px] text-zinc-400 sm:inline dark:text-zinc-500">
                        {task.id}
                      </span>
                      {isEditing ? (
                        <input
                          ref={editInputRef}
                          type="text"
                          value={draftTitle}
                          onChange={(e) => setDraftTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              commitEdit(task.id);
                            } else if (e.key === "Escape") {
                              e.preventDefault();
                              cancelEdit();
                            }
                          }}
                          onBlur={() => commitEdit(task.id)}
                          aria-label="Edit task title"
                          className="w-full min-w-[200px] rounded-md border border-zinc-400 bg-white px-2 py-1 text-sm text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-100 dark:focus-visible:ring-zinc-100"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => startEditing(task)}
                          title={task.title}
                          className="block max-w-[200px] truncate rounded px-1 py-0.5 -ml-1 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 sm:max-w-[320px] lg:max-w-[440px] dark:text-zinc-100 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                        >
                          {task.title}
                        </button>
                      )}
                    </div>
                  </td>

                  <td className="px-3 py-2.5 align-middle">
                    <select
                      aria-label={`Status for ${task.title}`}
                      value={task.status}
                      onChange={(e) =>
                        onUpdateStatus(task.id, e.target.value as TaskStatus)
                      }
                      className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 ${STATUS_PILL_CLASSES[task.status]}`}
                    >
                      {TASK_STATUSES.map((status) => (
                        <option
                          key={status}
                          value={status}
                          className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                        >
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-3 py-2.5 align-middle">
                    <select
                      aria-label={`Priority for ${task.title}`}
                      value={task.priority}
                      onChange={(e) =>
                        onUpdatePriority(task.id, e.target.value as TaskPriority)
                      }
                      className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100 ${PRIORITY_PILL_CLASSES[task.priority]}`}
                    >
                      {TASK_PRIORITIES.map((priority) => (
                        <option
                          key={priority}
                          value={priority}
                          className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
                        >
                          {priority}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-3 py-2.5 align-middle">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TAG_PILL_CLASSES[task.tag]}`}
                    >
                      {task.tag}
                    </span>
                  </td>

                  <td
                    className="whitespace-nowrap px-3 py-2.5 align-middle text-xs text-zinc-500 dark:text-zinc-400"
                    title={formatFullTimestamp(task.updatedAt)}
                  >
                    {formatShortDate(task.updatedAt)}
                  </td>

                  <td className="px-3 py-2.5 text-right align-middle">
                    {isConfirmingDelete ? (
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            onDeleteTask(task.id);
                          }}
                          className="rounded-md bg-rose-600 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md border border-zinc-200 px-2 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:focus-visible:ring-zinc-100"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(task.id)}
                        aria-label={`Delete task ${task.title}`}
                        className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:text-zinc-500 dark:hover:bg-rose-950/60 dark:hover:text-rose-400 dark:focus-visible:ring-zinc-100"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
