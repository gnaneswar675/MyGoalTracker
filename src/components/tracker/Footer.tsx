"use client";

import React from "react";
import Link from "next/link";
import { Target } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2 font-semibold text-zinc-800 dark:text-zinc-200">
            <Target className="h-4 w-4 text-blue-600" />
            Goal Tracker — TCS NQT &amp; System Design
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a href="#roadmap" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Tracker
            </a>
            <a href="#syllabus" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Syllabus
            </a>
            <a href="#features" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Analytics
            </a>
            <Link href="/sign-in" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Sign In
            </Link>
            <Link href="/sign-up" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
