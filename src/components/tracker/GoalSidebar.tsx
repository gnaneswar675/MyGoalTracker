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
    <aside
      aria-label="Goal selector"
      className="fixed left-3 bottom-4 md:bottom-auto md:left-4 md:top-1/2 md:-translate-y-1/2 z-40 flex flex-row md:flex-col items-center gap-2.5 rounded-full md:rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white/90 dark:bg-zinc-900/90 p-1.5 shadow-lg backdrop-blur-md"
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
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white border-blue-500 shadow-md ring-2 ring-blue-500/30 scale-105"
                  : "bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-950 dark:hover:text-zinc-100"
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>

            {/* Hover Tooltip */}
            <div className="pointer-events-none hidden md:flex flex-col absolute left-14 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-800 px-3 py-1.5 text-xs text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <span className="font-semibold">{item.label}</span>
              <span className="text-[10px] text-zinc-300">{item.subtitle}</span>
            </div>
          </div>
        );
      })}
    </aside>
  );
}
