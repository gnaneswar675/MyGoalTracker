"use client";

import React from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  FileText,
  X,
} from "lucide-react";
import { SUBJECT_META } from "@/data/syllabus";
import { formatMinutes } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Progress } from "@/components/ui/primitives";
import { TopicDetailPanel } from "./TopicDetailPanel";
import type {
  GoalDefinition,
  SubjectKey,
  SyllabusTopic,
  TopicProgressRecord,
  TopicStatus,
} from "@/types/syllabus";

interface SubjectDetailsWidgetProps {
  goal: GoalDefinition;
  subject: SubjectKey | null;
  goalTopics: SyllabusTopic[];
  progressMap: Record<string, TopicProgressRecord>;
  isSignedIn: boolean;
  onClose: () => void;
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

export function SubjectDetailsWidget({
  goal,
  subject,
  goalTopics,
  progressMap,
  isSignedIn,
  onClose,
  onSaveProgress,
  onLogSession,
  onSubmitMcq,
  onSubmitCoding,
  onScheduleRevision,
}: SubjectDetailsWidgetProps) {
  const [expandedTopicIds, setExpandedTopicIds] = React.useState<
    Record<string, boolean>
  >({});
  const [statusFilter, setStatusFilter] = React.useState<TopicStatus | "ALL">(
    "ALL"
  );

  React.useEffect(() => {
    if (!subject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [subject, onClose]);

  if (!subject) return null;

  const meta = SUBJECT_META[subject];
  const subjectTopics = goalTopics.filter((t) => t.subject === subject);

  const totalTopics = subjectTopics.length;
  const completedCount = subjectTopics.filter(
    (t) => progressMap[t.id]?.status === "completed"
  ).length;
  const inProgressCount = subjectTopics.filter(
    (t) => progressMap[t.id]?.status === "in_progress"
  ).length;
  const needsRevisionCount = subjectTopics.filter(
    (t) => progressMap[t.id]?.status === "needs_revision"
  ).length;
  const notStartedCount =
    totalTopics - completedCount - inProgressCount - needsRevisionCount;

  const subjectPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const totalStudyMinutes = subjectTopics.reduce(
    (acc, t) => acc + (progressMap[t.id]?.studyMinutes ?? 0),
    0
  );

  const filteredTopics = subjectTopics.filter((t) => {
    if (statusFilter === "ALL") return true;
    return (progressMap[t.id]?.status ?? "not_started") === statusFilter;
  });

  const renderStatusBadge = (st: TopicStatus) => {
    switch (st) {
      case "completed":
        return (
          <Badge className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            Completed
          </Badge>
        );
      case "in_progress":
        return (
          <Badge className="border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
            In Progress
          </Badge>
        );
      case "needs_revision":
        return (
          <Badge className="border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            Needs Revision
          </Badge>
        );
      default:
        return (
          <Badge className="border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400">
            Not Started
          </Badge>
        );
    }
  };

  const renderStatusIcon = (st: TopicStatus) => {
    switch (st) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />;
      case "in_progress":
        return <Clock className="h-4 w-4 text-blue-500 shrink-0" />;
      case "needs_revision":
        return <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />;
      default:
        return (
          <Circle className="h-4 w-4 text-zinc-300 dark:text-zinc-600 shrink-0" />
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subject-widget-title"
      onClick={onClose}
    >
      {/* Slide-over panel on desktop/tablet, full-screen sheet on mobile */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full md:max-w-2xl flex-col bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
      >
        {/* Sticky Subject Overview Header */}
        <div className="border-b border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900/90 dark:to-zinc-950 p-4 sm:p-6 space-y-4 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={meta.bgBadge}>{goal.name}</Badge>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {completedCount} / {totalTopics} topics completed
                </span>
              </div>
              <h2
                id="subject-widget-title"
                className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 break-words"
              >
                {subject}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {meta.description}
              </p>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close subject details"
              className="shrink-0"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Subject Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-600 dark:text-zinc-400">
                Subject Progress
              </span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100">
                {subjectPercent}%
              </span>
            </div>
            <Progress
              value={subjectPercent}
              className="h-2"
              indicatorClassName={
                subjectPercent === 100 ? "bg-emerald-500" : "bg-blue-600"
              }
            />
          </div>

          {/* Subject Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                Total
              </span>
              <span className="text-sm font-bold">{totalTopics}</span>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Completed
              </span>
              <span className="text-sm font-bold">{completedCount}</span>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                In Progress
              </span>
              <span className="text-sm font-bold">{inProgressCount}</span>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                Not Started
              </span>
              <span className="text-sm font-bold">{notStartedCount}</span>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2">
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                Study Time
              </span>
              <span className="text-sm font-bold">
                {totalStudyMinutes > 0 ? formatMinutes(totalStudyMinutes) : "0m"}
              </span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ["ALL", `All (${totalTopics})`],
                ["not_started", `Not Started (${notStartedCount})`],
                ["in_progress", `In Progress (${inProgressCount})`],
                ["completed", `Completed (${completedCount})`],
                ["needs_revision", `Revision (${needsRevisionCount})`],
              ] as [TopicStatus | "ALL", string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  statusFilter === val
                    ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
                    : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Topic List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {filteredTopics.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
              No topics match this status filter.
            </div>
          ) : (
            filteredTopics.map((topic) => {
              const prog = progressMap[topic.id];
              const st = prog?.status ?? "not_started";
              const isDone = st === "completed";
              const isExpanded = Boolean(expandedTopicIds[topic.id]);
              const lastStudied = prog?.lastStudiedAt
                ? new Date(prog.lastStudiedAt).toLocaleDateString()
                : null;

              return (
                <div
                  key={topic.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-3.5 sm:p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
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
                        className="mt-1 h-5 w-5 sm:h-4 sm:w-4 rounded border-zinc-300 dark:border-zinc-700 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0"
                      />

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {renderStatusIcon(st)}
                          <span
                            className={`text-sm font-semibold break-words ${
                              isDone
                                ? "line-through text-zinc-400 dark:text-zinc-500"
                                : "text-zinc-900 dark:text-zinc-100"
                            }`}
                          >
                            {topic.title}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span className="font-medium text-blue-600 dark:text-blue-400">
                            Day {topic.dayNumber}
                          </span>
                          <span>•</span>
                          <span>{topic.difficulty}</span>
                          {prog?.studyMinutes ? (
                            <>
                              <span>•</span>
                              <span>Spent: {formatMinutes(prog.studyMinutes)}</span>
                            </>
                          ) : (
                            <>
                              <span>•</span>
                              <span>Est. {topic.estimatedMinutes}m</span>
                            </>
                          )}
                          {lastStudied && (
                            <>
                              <span>•</span>
                              <span>Last studied: {lastStudied}</span>
                            </>
                          )}
                          {prog?.revisionScheduledFor && (
                            <>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                                <Calendar className="h-3 w-3" />
                                Rev: {prog.revisionScheduledFor}
                              </span>
                            </>
                          )}
                        </div>

                        {prog?.personalNotes && (
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950/60 rounded-md px-2.5 py-1.5 flex items-start gap-1.5 break-words">
                            <FileText className="h-3.5 w-3.5 shrink-0 mt-0.5 text-zinc-400" />
                            <span className="line-clamp-2">{prog.personalNotes}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      {renderStatusBadge(st)}
                      <Button
                        type="button"
                        size="sm"
                        variant={isExpanded ? "secondary" : "outline"}
                        onClick={() =>
                          setExpandedTopicIds((prev) => ({
                            ...prev,
                            [topic.id]: !prev[topic.id],
                          }))
                        }
                        className="w-full sm:w-auto"
                      >
                        {isExpanded ? (
                          <>
                            Hide <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            Track &amp; Notes{" "}
                            <ChevronRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Quick Inline Status Selector */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-zinc-100 dark:border-zinc-800/70">
                    {(
                      [
                        ["not_started", "Not Started"],
                        ["in_progress", "In Progress"],
                        ["completed", "Completed"],
                        ["needs_revision", "Needs Revision"],
                      ] as [TopicStatus, string][]
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() =>
                          onSaveProgress({
                            topicId: topic.id,
                            status: val,
                          })
                        }
                        className={`rounded-md px-2 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                          st === val
                            ? val === "completed"
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : val === "needs_revision"
                              ? "bg-amber-600 text-white border-amber-600"
                              : val === "in_progress"
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-zinc-800 text-white border-zinc-800 dark:bg-zinc-200 dark:text-zinc-900"
                            : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {isExpanded && (
                    <TopicDetailPanel
                      topic={topic}
                      progress={prog}
                      isSignedIn={isSignedIn}
                      onSaveProgress={onSaveProgress}
                      onLogSession={onLogSession}
                      onSubmitMcq={onSubmitMcq}
                      onSubmitCoding={onSubmitCoding}
                      onScheduleRevision={onScheduleRevision}
                    />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
