"use client";

import React from "react";
import { GraduationCap, Network } from "lucide-react";
import type { GoalId } from "@/types/syllabus";

interface GoalSidebarProps {
  activeGoal: GoalId;
  onSelectGoal: (goalId: GoalId) => void;
}

const GOAL_ITEMS: {
  id: GoalId;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "tcs-nqt",
    label: "TCS NQT",
    subtitle: "60 Days • 12 Sprints",
    icon: GraduationCap,
  },
  {
    id: "system-design",
    label: "System Design",
    subtitle: "40 Days • 8 Sprints",
    icon: Network,
  },
];

export function GoalSidebar({ activeGoal, onSelectGoal }: GoalSidebarProps) {
  return (
    <>
      {/* Mobile Goal Switcher: sticky below navbar, never covers content */}
      <nav
        aria-label="Mobile goal selector"
        className="md:hidden sticky top-16 z-30 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-center gap-5"
      >
        {GOAL_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeGoal === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGoal(item.id)}
              aria-label={item.label}
              aria-pressed={isActive}
              title={`${item.label} (${item.subtitle})`}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "bg-gradient-to-b from-blue-500 to-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/25 ring-2 ring-blue-500/30"
                    : "bg-zinc-100/90 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-400 border-zinc-200/90 dark:border-zinc-700/90 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className={`text-xs font-semibold ${
                  isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Left-Side Circular Goal Menu */}
      <aside
        aria-label="Goal selector"
        className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5 rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white/85 dark:bg-zinc-900/85 p-1.5 shadow-lg shadow-zinc-950/5 dark:shadow-black/40 backdrop-blur-xl"
      >
        {GOAL_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeGoal === item.id;

          return (
            <div key={item.id} className="relative group">
              <button
                type="button"
                onClick={() => onSelectGoal(item.id)}
                aria-label={item.label}
                aria-pressed={isActive}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 active:scale-95 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-b from-blue-500 to-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/25 ring-2 ring-blue-500/30 scale-105"
                    : "bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 border-zinc-200/90 dark:border-zinc-700/90 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-950 dark:hover:text-zinc-100"
                }`}
              >
                <Icon className="h-5 w-5" />
              </button>

              {/* Hover Tooltip */}
              <div className="pointer-events-none flex flex-col absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-800 px-3 py-1.5 text-xs text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <span className="font-semibold">{item.label}</span>
                <span className="text-[10px] text-zinc-300">{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </aside>
    </>
  );
}
