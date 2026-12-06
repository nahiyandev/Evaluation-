"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  RecentCommand,
  Task,
  TASK_PRIORITIES,
  TASK_STATUSES,
  TaskPriority,
  TaskStatus,
} from "@/types/task";

export interface PaletteItem {
  id: string;
  label: string;
  subtitle?: string;
  section: "Recent" | "Tasks" | "Filters" | "Actions";
  actionType: RecentCommand["actionType"];
  value?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  tasks: Task[];
  recentCommands: RecentCommand[];
  theme: "light" | "dark";
  onClose: () => void;
  onSelectTask: (taskId: string) => void;
  onFilterStatus: (status: TaskStatus | "All") => void;
  onFilterPriority: (priority: TaskPriority | "All") => void;
  onClearFilters: () => void;
  onOpenNewTask: () => void;
  onToggleTheme: () => void;
  onResetDemo: () => void;
  onRecordRecent: (command: RecentCommand) => void;
}

export function CommandPalette({
  isOpen,
  tasks,
  recentCommands,
  theme,
  onClose,
  onSelectTask,
  onFilterStatus,
  onFilterPriority,
  onClearFilters,
  onOpenNewTask,
  onToggleTheme,
  onResetDemo,
  onRecordRecent,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  const allItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    const recentItems: PaletteItem[] = recentCommands
      .filter((cmd) => !q || cmd.label.toLowerCase().includes(q))
      .map((cmd) => ({
        id: `recent-${cmd.id}`,
        label: cmd.label,
        subtitle: cmd.section,
        section: "Recent",
        actionType: cmd.actionType,
        value: cmd.value,
      }));

    const taskItems: PaletteItem[] = tasks
      .filter(
        (t) =>
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q)
      )
      .slice(0, q ? 12 : 6)
      .map((t) => ({
        id: `task-${t.id}`,
        label: t.title,
        subtitle: `${t.id} - ${t.status} - ${t.priority}`,
        section: "Tasks",
        actionType: "jump-task",
        value: t.id,
      }));

    const filterItems: PaletteItem[] = (
      [
        {
          id: "filter-clear",
          label: "Clear all filters",
          subtitle: "Show all tasks",
          section: "Filters",
          actionType: "clear-filters",
        },
        ...TASK_STATUSES.map(
          (status): PaletteItem => ({
            id: `filter-status-${status}`,
            label: `Filter by status: ${status}`,
            section: "Filters",
            actionType: "filter-status",
            value: status,
          })
        ),
        ...TASK_PRIORITIES.map(
          (priority): PaletteItem => ({
            id: `filter-priority-${priority}`,
            label: `Filter by priority: ${priority}`,
            section: "Filters",
            actionType: "filter-priority",
            value: priority,
          })
        ),
      ] satisfies PaletteItem[]
    ).filter((item) => !q || item.label.toLowerCase().includes(q));

    const actionItems: PaletteItem[] = (
      [
        {
          id: "action-new-task",
          label: "Create new task",
          subtitle: "Open task creation form",
          section: "Actions",
          actionType: "new-task",
        },
        {
          id: "action-toggle-theme",
          label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
          subtitle: "Toggle appearance theme",
          section: "Actions",
          actionType: "toggle-theme",
        },
        {
          id: "action-reset-demo",
          label: "Reset demo data",
          subtitle: "Restore original 40 seed tasks",
          section: "Actions",
          actionType: "reset-demo",
        },
      ] satisfies PaletteItem[]
    ).filter(
      (item) =>
        !q ||
        item.label.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    );

    return [...recentItems, ...taskItems, ...filterItems, ...actionItems];
  }, [query, recentCommands, tasks, theme]);

  const safeActiveIndex =
    allItems.length === 0 ? 0 : Math.min(activeIndex, allItems.length - 1);

  useEffect(() => {
    if (!isOpen) return;
    const el = itemRefs.current[safeActiveIndex];
    if (el) {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [isOpen, safeActiveIndex]);

  if (!isOpen) return null;

  const executeItem = (item: PaletteItem) => {
    const normalizedId = item.id.startsWith("recent-")
      ? item.id.slice("recent-".length)
      : item.id;
    const recentEntry: RecentCommand = {
      id: normalizedId,
      label: item.label,
      section:
        item.section === "Recent"
          ? ((item.subtitle as RecentCommand["section"]) || "Actions")
          : item.section,
      actionType: item.actionType,
      value: item.value,
    };
    onRecordRecent(recentEntry);

    setQuery("");
    setActiveIndex(0);
    onClose();

    switch (item.actionType) {
      case "jump-task":
        if (item.value) onSelectTask(item.value);
        break;
      case "filter-status":
        if (item.value) onFilterStatus(item.value as TaskStatus | "All");
        break;
      case "filter-priority":
        if (item.value) onFilterPriority(item.value as TaskPriority | "All");
        break;
      case "clear-filters":
        onClearFilters();
        break;
      case "new-task":
        requestAnimationFrame(() => onOpenNewTask());
        break;
      case "toggle-theme":
        onToggleTheme();
        break;
      case "reset-demo":
        onResetDemo();
        break;
    }
  };

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (allItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % allItems.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (allItems.length > 0) {
        setActiveIndex((prev) => (prev - 1 + allItems.length) % allItems.length);
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const target = allItems[safeActiveIndex];
      if (target) executeItem(target);
    }
  };

  const sections: PaletteItem["section"][] = [
    "Recent",
    "Tasks",
    "Filters",
    "Actions",
  ];

  let flatCounter = -1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-3 pt-16 backdrop-blur-[1px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="flex items-center gap-2 border-b border-zinc-200 px-3.5 py-2.5 dark:border-zinc-800">
          <svg
            className="h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search tasks, filters, or commands..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <kbd className="hidden shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-1.5">
          {allItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
              No matching commands or tasks.
            </div>
          ) : (
            sections.map((section) => {
              const sectionItems = allItems.filter(
                (item) => item.section === section
              );
              if (sectionItems.length === 0) {
                if (section === "Recent" && !query.trim()) {
                  return (
                    <div key={section} className="mb-1.5">
                      <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                        {section}
                      </div>
                      <div className="px-2.5 py-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                        No recent commands yet
                      </div>
                    </div>
                  );
                }
                return null;
              }

              return (
                <div key={section} className="mb-1.5 last:mb-0">
                  <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                    {section}
                  </div>
                  {sectionItems.map((item) => {
                    flatCounter += 1;
                    const itemIndex = flatCounter;
                    const isActive = itemIndex === safeActiveIndex;

                    return (
                      <button
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[itemIndex] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onClick={() => executeItem(item)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors focus-visible:outline-none ${
                          isActive
                            ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                            : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
                        }`}
                      >
                        <span className="truncate font-medium">
                          {item.label}
                        </span>
                        {item.subtitle && (
                          <span className="shrink-0 text-[11px] text-zinc-400 dark:text-zinc-500">
                            {item.subtitle}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-3 py-1.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <div className="flex items-center gap-3">
            <span>Up/Down to navigate</span>
            <span>Enter to select</span>
          </div>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
