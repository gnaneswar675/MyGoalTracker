"use client";

import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Search,
} from "lucide-react";
import { SUBJECT_META } from "@/data/syllabus";
import { formatMinutes } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card, Progress } from "@/components/ui/primitives";
import { TopicDetailPanel } from "./TopicDetailPanel";
import type {
  GoalDefinition,
  SubjectKey,
  SyllabusTopic,
  TopicProgressRecord,
  TopicStatus,
} from "@/types/syllabus";

interface RoadmapSectionProps {
  goal: GoalDefinition;
  isSignedIn: boolean;
  progressMap: Record<string, TopicProgressRecord>;
  activeSprint: number | "ALL";
  onSelectSprint: (s: number | "ALL") => void;
  selectedSubject: SubjectKey | "ALL";
  onSelectSubject: (s: SubjectKey | "ALL") => void;
  expandedSprints: Record<number, boolean>;
  setExpandedSprints: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  expandedDays: Record<number, boolean>;
  setExpandedDays: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  expandedTopics: Record<string, boolean>;
  setExpandedTopics: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  nextIncompleteTopic: SyllabusTopic | null;
  onJumpToTopic: (topic: SyllabusTopic) => void;
  onSaveProgress: (payload: {
    topicId: string;
    status: TopicStatus;
    studyMinutes?: number;
    difficultyRating?: number | null;
    personalNotes?: string;
    revisionScheduledFor?: string | null;
  }) => Promise<void>;
  onLogSession: (payload: {
    topicId: string;
    subject: string;
    durationMinutes: number;
  }) => Promise<void>;
  onSubmitMcq: (payload: {
    topicId: string;
    score: number;
    totalQuestions: number;
    answers: number[];
  }) => Promise<void>;
  onSubmitCoding: (payload: {
    topicId: string;
    problemTitle: string;
    status: "attempted" | "solved" | "needs_review";
    solutionCode?: string;
  }) => Promise<void>;
  onScheduleRevision: (payload: {
    topicId: string;
    scheduledDate: string;
    priority: "low" | "medium" | "high";
  }) => Promise<void>;
}

export function RoadmapSection({
  goal,
  isSignedIn,
  progressMap,
  activeSprint,
  onSelectSprint,
  selectedSubject,
  onSelectSubject,
  expandedDays,
  setExpandedDays,
  expandedTopics,
  setExpandedTopics,
  onSaveProgress,
  onLogSession,
  onSubmitMcq,
  onSubmitCoding,
  onScheduleRevision,
}: RoadmapSectionProps) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<TopicStatus | "ALL">("ALL");

  const goalSprints = goal.sprints;
  const goalTopics = goalSprints.flatMap((s) => s.days.flatMap((d) => d.topics));
  const goalCompleted = goalTopics.filter(
    (t) => progressMap[t.id]?.status === "completed"
  ).length;
  const goalPercent =
    goalTopics.length > 0
      ? Math.round((goalCompleted / goalTopics.length) * 100)
      : 0;

  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - goalPercent / 100);

  const renderStatusIcon = (status: TopicStatus) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />;
      case "in_progress":
        return <Clock className="h-4 w-4 text-blue-500 shrink-0" />;
      case "needs_revision":
        return <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />;
      default:
        return <Circle className="h-4 w-4 text-zinc-300 dark:text-zinc-600 shrink-0" />;
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const sprintsToShow =
    activeSprint === "ALL"
      ? goalSprints
      : goalSprints.filter((s) => s.number === activeSprint);

  return (
    <section
      id="roadmap"
      className="py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                {goal.name} — {goal.totalDays}-Day Roadmap
              </h1>
              <Badge className="border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                {goal.totalSprints} Sprints • {goalCompleted}/{goalTopics.length} ({goalPercent}%)
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              {goal.description}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
            <div
              className="relative flex h-20 w-20 items-center justify-center"
              role="progressbar"
              aria-valuenow={goalPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${goal.name} overall progress: ${goalPercent}%`}
            >
              <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  className="stroke-zinc-200 dark:stroke-zinc-800"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className={`transition-all duration-500 ease-out ${
                    goalPercent === 100
                      ? "stroke-emerald-500"
                      : "stroke-blue-600 dark:stroke-blue-500"
                  }`}
                />
              </svg>
              <span className="absolute text-sm font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
                {goalPercent}%
              </span>
            </div>
          </div>
        </div>

        {/* Single-row Sprint Pills with hidden scrollbar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => onSelectSprint("ALL")}
            className={`shrink-0 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium transition-colors border cursor-pointer ${activeSprint === "ALL"
              ? "bg-blue-600 text-white border-blue-600 shadow-sm"
              : "bg-transparent text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
          >
            All {goal.totalSprints} Sprints
          </button>
          {goalSprints.map((sprint) => {
            const isActive = activeSprint === sprint.number;
            const sTopics = sprint.days.flatMap((d) => d.topics);
            const sDone = sTopics.filter(
              (t) => progressMap[t.id]?.status === "completed"
            ).length;
            const sPct =
              sTopics.length > 0 ? Math.round((sDone / sTopics.length) * 100) : 0;

            return (
              <button
                key={sprint.number}
                type="button"
                onClick={() => onSelectSprint(sprint.number)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors border cursor-pointer flex flex-col gap-1.5 min-w-[92px] ${isActive
                  ? "bg-zinc-900 text-white border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:border-zinc-700 shadow-sm"
                  : "bg-transparent text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span>Sprint {sprint.number}</span>
                  <span
                    className={`text-[10px] font-semibold ${isActive ? "text-zinc-300" : "text-zinc-400 dark:text-zinc-500"
                      }`}
                  >
                    {sPct}%
                  </span>
                </div>
                <Progress
                  value={sPct}
                  className={`h-1 ${isActive ? "bg-zinc-700" : "bg-zinc-200 dark:bg-zinc-800"
                    }`}
                  indicatorClassName={
                    sPct === 100 ? "bg-emerald-500" : "bg-blue-500"
                  }
                />
              </button>
            );
          })}
        </div>

        {/* Compact Search & Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && activeSprint !== "ALL") {
                  onSelectSprint("ALL");
                }
              }}
              placeholder="Search topics, subtopics, or formulas..."
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 pl-9 pr-3 py-2 text-xs sm:text-sm"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => {
              const val = e.target.value as SubjectKey | "ALL";
              onSelectSubject(val);
              if (val !== "ALL") onSelectSprint("ALL");
            }}
            className="md:col-span-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 px-3 py-2 text-xs sm:text-sm"
          >
            <option value="ALL">All {goal.subjects.length} Subjects</option>
            {goal.subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              const val = e.target.value as TopicStatus | "ALL";
              setStatusFilter(val);
              if (val !== "ALL") onSelectSprint("ALL");
            }}
            className="md:col-span-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 px-3 py-2 text-xs sm:text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="not_started">Not Started</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="needs_revision">Needs Revision</option>
          </select>
        </div>

        {/* Sleek Day Rows (matching screenshot) */}
        <div className="space-y-4">
          {sprintsToShow.map((sprint) => {
            const filteredDays = sprint.days
              .map((day) => {
                const matchingTopics = day.topics.filter((t) => {
                  const st = progressMap[t.id]?.status ?? "not_started";
                  const matchesSubject =
                    selectedSubject === "ALL" || t.subject === selectedSubject;
                  const matchesStatus =
                    statusFilter === "ALL" || st === statusFilter;
                  const matchesQuery =
                    !q ||
                    t.title.toLowerCase().includes(q) ||
                    t.explanation.toLowerCase().includes(q) ||
                    t.subtopics.some((sub) => sub.toLowerCase().includes(q)) ||
                    day.title.toLowerCase().includes(q);
                  return matchesSubject && matchesStatus && matchesQuery;
                });
                return { ...day, matchingTopics };
              })
              .filter((d) => d.matchingTopics.length > 0);

            if (filteredDays.length === 0) return null;

            const sprintTopics = sprint.days.flatMap((d) => d.topics);
            const sprintDone = sprintTopics.filter(
              (t) => progressMap[t.id]?.status === "completed"
            ).length;
            const sprintPct =
              sprintTopics.length > 0
                ? Math.round((sprintDone / sprintTopics.length) * 100)
                : 0;

            return (
              <div key={sprint.number} className="space-y-3">
                <div className="rounded-xl border border-blue-500/15 dark:border-blue-500/20 bg-gradient-to-r from-blue-500/[0.04] via-zinc-50/70 to-indigo-500/[0.04] dark:from-blue-500/[0.06] dark:via-zinc-900/50 dark:to-indigo-500/[0.06] p-3.5 sm:p-4 space-y-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {sprint.title}
                      </span>{" "}
                      — {sprint.focusSummary}
                    </p>
                    <span className="text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300 shrink-0">
                      {sprintDone}/{sprintTopics.length} completed ({sprintPct}%)
                    </span>
                  </div>
                  <Progress
                    value={sprintPct}
                    className="h-1.5"
                    indicatorClassName={
                      sprintPct === 100 ? "bg-gradient-to-r from-emerald-500 to-teal-500" : undefined
                    }
                  />
                </div>

                <div className="space-y-2.5">
                  {filteredDays.map((day) => {
                    const isDayOpen = Boolean(expandedDays[day.dayNumber]);
                    const totalEstMinutes = day.matchingTopics.reduce(
                      (acc, t) => acc + t.estimatedMinutes,
                      0
                    );
                    const dayDone = day.matchingTopics.filter(
                      (t) => progressMap[t.id]?.status === "completed"
                    ).length;
                    const dayPct =
                      day.matchingTopics.length > 0
                        ? Math.round(
                          (dayDone / day.matchingTopics.length) * 100
                        )
                        : 0;

                    return (
                      <Card
                        key={day.dayNumber}
                        className="overflow-hidden border-zinc-200/90 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white/95 dark:bg-zinc-900/75"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedDays((prev) => ({
                              ...prev,
                              [day.dayNumber]: !prev[day.dayNumber],
                            }))
                          }
                          className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                            <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 shrink-0 w-12 pt-0.5 sm:pt-0">
                              Day {day.dayNumber}
                            </span>
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 whitespace-normal sm:truncate">
                              {day.title}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                            <div className="hidden sm:flex items-center gap-2 w-28">
                              <Progress
                                value={dayPct}
                                className="h-1.5"
                                indicatorClassName={
                                  dayPct === 100
                                    ? "bg-emerald-500"
                                    : "bg-blue-500"
                                }
                              />
                              <span className="text-[11px] font-semibold w-8 text-right">
                                {dayPct}%
                              </span>
                            </div>
                            <span className="sm:hidden text-[11px] font-semibold">
                              {dayDone}/{day.matchingTopics.length}
                            </span>
                            <span>Est. {formatMinutes(totalEstMinutes)}</span>
                            {isDayOpen ? (
                              <ChevronDown className="h-4 w-4 text-zinc-400" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-zinc-400" />
                            )}
                          </div>
                        </button>

                        {isDayOpen && (
                          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-950/40 p-3 sm:p-4 space-y-3">
                            {Array.from(
                              new Set(day.matchingTopics.map((t) => t.subject))
                            ).map((subjectName) => {
                              const subjectTopics = day.matchingTopics.filter(
                                (t) => t.subject === subjectName
                              );
                              const meta = SUBJECT_META[subjectName];

                              return (
                                <div
                                  key={subjectName}
                                  className="rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 overflow-hidden"
                                >
                                  <div className="flex items-center justify-between px-3.5 py-2 bg-zinc-100/70 dark:bg-zinc-800/40 border-b border-zinc-200/70 dark:border-zinc-800/70">
                                    <div className="flex items-center gap-2">
                                      <Badge className={meta.bgBadge}>
                                        {subjectName}
                                      </Badge>
                                    </div>
                                    <span className="text-[11px] font-medium text-zinc-500">
                                      {
                                        subjectTopics.filter(
                                          (t) =>
                                            progressMap[t.id]?.status ===
                                            "completed"
                                        ).length
                                      }
                                      /{subjectTopics.length} completed
                                    </span>
                                  </div>

                                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                                    {subjectTopics.map((topic) => {
                                      const prog = progressMap[topic.id];
                                      const st = prog?.status ?? "not_started";
                                      const isDone = st === "completed";
                                      const isTopicOpen = Boolean(
                                        expandedTopics[topic.id]
                                      );
                                      const lastStudied = prog?.lastStudiedAt
                                        ? new Date(
                                          prog.lastStudiedAt
                                        ).toLocaleDateString()
                                        : null;

                                      return (
                                        <div
                                          key={topic.id}
                                          id={`topic-${topic.id}`}
                                          className="p-3.5 sm:px-4 sm:py-3.5"
                                        >
                                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                            <div className="flex items-start sm:items-center gap-3">
                                              <input
                                                type="checkbox"
                                                checked={isDone}
                                                onChange={(e) =>
                                                  onSaveProgress({
                                                    topicId: topic.id,
                                                    status: e.target.checked
                                                      ? "completed"
                                                      : "not_started",
                                                  })
                                                }
                                                aria-label={`Mark ${topic.title} as completed`}
                                                className="mt-0.5 sm:mt-0 h-5 w-5 sm:h-4 sm:w-4 rounded border-zinc-300 dark:border-zinc-700 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0"
                                              />

                                              <button
                                                type="button"
                                                onClick={() =>
                                                  setExpandedTopics((prev) => ({
                                                    ...prev,
                                                    [topic.id]: !prev[topic.id],
                                                  }))
                                                }
                                                className="flex items-start sm:items-center gap-2 text-left cursor-pointer group min-w-0 flex-1"
                                              >
                                                {renderStatusIcon(st)}
                                                <div className="min-w-0">
                                                  <span
                                                    className={`text-sm font-semibold break-words group-hover:text-blue-600 dark:group-hover:text-blue-400 ${isDone
                                                      ? "line-through text-zinc-400 dark:text-zinc-500"
                                                      : "text-zinc-900 dark:text-zinc-100"
                                                      }`}
                                                  >
                                                    {topic.title}
                                                  </span>
                                                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-zinc-500">
                                                    <span>
                                                      {topic.difficulty}
                                                    </span>
                                                    <span>•</span>
                                                    <span>
                                                      Est.{" "}
                                                      {topic.estimatedMinutes}m
                                                    </span>
                                                    {prog?.studyMinutes ? (
                                                      <>
                                                        <span>•</span>
                                                        <span className="text-blue-600 dark:text-blue-400 font-medium">
                                                          Spent:{" "}
                                                          {prog.studyMinutes}m
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {lastStudied && (
                                                      <>
                                                        <span>•</span>
                                                        <span>
                                                          Last studied:{" "}
                                                          {lastStudied}
                                                        </span>
                                                      </>
                                                    )}
                                                  </div>
                                                </div>
                                              </button>
                                            </div>

                                            <Button
                                              size="sm"
                                              variant={
                                                isTopicOpen
                                                  ? "secondary"
                                                  : "outline"
                                              }
                                              onClick={() =>
                                                setExpandedTopics((prev) => ({
                                                  ...prev,
                                                  [topic.id]: !prev[topic.id],
                                                }))
                                              }
                                              className="w-full sm:w-auto self-start sm:self-center shrink-0"
                                            >
                                              {isTopicOpen
                                                ? "Hide Details"
                                                : "Track & Practice"}
                                            </Button>
                                          </div>

                                          {isTopicOpen && (
                                            <TopicDetailPanel
                                              topic={topic}
                                              progress={prog}
                                              isSignedIn={isSignedIn}
                                              onSaveProgress={onSaveProgress}
                                              onLogSession={onLogSession}
                                              onSubmitMcq={onSubmitMcq}
                                              onSubmitCoding={onSubmitCoding}
                                              onScheduleRevision={
                                                onScheduleRevision
                                              }
                                            />
                                          )}
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
