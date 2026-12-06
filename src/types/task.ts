export type TaskStatus =
  | "Backlog"
  | "Todo"
  | "In Progress"
  | "In Review"
  | "Done";

export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

export type TaskTag =
  | "Bug"
  | "Feature"
  | "Design"
  | "Docs"
  | "Refactor"
  | "Testing";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  tag: TaskTag;
  updatedAt: string;
}

export type SortField = "title" | "status" | "priority" | "tag" | "updatedAt";
export type SortDirection = "asc" | "desc";

export interface RecentCommand {
  id: string;
  label: string;
  section: "Tasks" | "Filters" | "Actions";
  actionType:
    | "jump-task"
    | "filter-status"
    | "filter-priority"
    | "clear-filters"
    | "new-task"
    | "toggle-theme"
    | "reset-demo";
  value?: string;
}

export const TASK_STATUSES: TaskStatus[] = [
  "Backlog",
  "Todo",
  "In Progress",
  "In Review",
  "Done",
];

export const TASK_PRIORITIES: TaskPriority[] = [
  "Low",
  "Medium",
  "High",
  "Urgent",
];

export const TASK_TAGS: TaskTag[] = [
  "Bug",
  "Feature",
  "Design",
  "Docs",
  "Refactor",
  "Testing",
];
