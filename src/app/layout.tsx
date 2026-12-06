import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Overwork AI - Task & Issue Workspace",
  description:
    "Single-page Task & Issue Workspace for software teams with keyboard-first command palette, inline editing, and bulk actions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-150">
        {children}
      </body>
    </html>
  );
}
