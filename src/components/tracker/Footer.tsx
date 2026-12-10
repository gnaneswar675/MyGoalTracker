"use client";

import React from "react";
import Link from "next/link";
import { Target, AlertCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            <strong>Exam Pattern Notice:</strong> TCS NQT 2027&apos;s exact
            official pattern, sectional timings, and question counts may change.
            Use the <em>Customize Daily Plan &amp; Exam Pattern</em> controls in
            the tracker above to tailor sections and timings anytime.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-2 font-semibold text-zinc-800 dark:text-zinc-200">
            <Target className="h-4 w-4 text-blue-600" />
            Goal Tracker — TCS NQT &amp; System Design
          </div>
          <div className="flex items-center gap-5">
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
