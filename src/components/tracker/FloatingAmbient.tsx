"use client";

import React from "react";

/**
 * Subtle, lightweight ambient floating shapes & soft glow accents
 * rendered strictly behind content (pointer-events-none, z-0).
 */
export function FloatingAmbient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle dot-grid texture */}
      <div className="absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_15%,#000_60%,transparent_100%)]" />

      {/* Soft top-left blue ambient glow */}
      <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-blue-500/[0.07] dark:bg-blue-500/[0.09] blur-3xl animate-pulse-soft" />

      {/* Soft top-right indigo ambient glow */}
      <div
        className="absolute top-20 -right-24 h-72 w-72 rounded-full bg-indigo-500/[0.06] dark:bg-indigo-500/[0.08] blur-3xl animate-pulse-soft"
        style={{ animationDelay: "2.5s" }}
      />

      {/* Subtle floating geometric accents */}
      <div className="hidden sm:block absolute top-28 right-[14%] h-3 w-3 rounded-full border border-blue-500/30 bg-blue-500/10 animate-float-slow" />
      <div
        className="hidden sm:block absolute top-64 left-[10%] h-2.5 w-2.5 rotate-45 rounded-[2px] border border-indigo-500/30 bg-indigo-500/10 animate-float-drift"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="hidden lg:block absolute bottom-36 right-[10%] h-4 w-4 rounded-md border border-emerald-500/25 bg-emerald-500/5 animate-float-drift"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="hidden lg:block absolute bottom-52 left-[16%] h-2 w-2 rounded-full bg-blue-500/30 animate-float-slow"
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}
