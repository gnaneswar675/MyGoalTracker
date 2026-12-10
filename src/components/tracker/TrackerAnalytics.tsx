"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import {
  AlertTriangle,
  Award,
  CalendarClock,
  CheckCircle2,
  Clock,
  Flame,
  Plus,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import { SUBJECT_META, TOPIC_BY_ID } from "@/data/syllabus";
import { calculateStreak, formatMinutes } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge, Card, Progress } from "@/components/ui/primitives";
import type {
  ExamSectionConfig,
  GoalDefinition,
  MockTestResultRecord,
  RevisionScheduleRecord,
  StudySessionRecord,
  SyllabusTopic,
  TopicProgressRecord,
  UserPreferencesRecord,
} from "@/types/syllabus";

interface TrackerAnalyticsProps {
  goal: GoalDefinition;
  goalTopics: SyllabusTopic[];
  isSignedIn: boolean;
  progressMap: Record<string, TopicProgressRecord>;
  studySessions: StudySessionRecord[];
  mockTests: MockTestResultRecord[];
  revisions: RevisionScheduleRecord[];
  preferences: UserPreferencesRecord;
  onSavePreferences: (prefs: UserPreferencesRecord) => Promise<void>;
  onToggleRevisionComplete: (id: string, completed: boolean) => Promise<void>;
  onJumpToTopicId: (topicId: string) => void;
}

export function TrackerAnalytics({
  goal,
  goalTopics,
  isSignedIn,
  progressMap,
  studySessions,
  mockTests,
  revisions,
  preferences,
  onSavePreferences,
  onToggleRevisionComplete,
  onJumpToTopicId,
}: TrackerAnalyticsProps) {
  const [showSettingsModal, setShowSettingsModal] = React.useState(false);
  const [draftPrefs, setDraftPrefs] = React.useState<UserPreferencesRecord>(preferences);
  const [savingPrefs, setSavingPrefs] = React.useState(false);

  const totalTopics = goalTopics.length;
  const completedCount = goalTopics.filter(
    (t) => progressMap[t.id]?.status === "completed"
  ).length;
  const inProgressCount = goalTopics.filter(
    (t) => progressMap[t.id]?.status === "in_progress"
  ).length;
  const needsRevisionTopics = goalTopics.filter(
    (t) => progressMap[t.id]?.status === "needs_revision"
  );
  const pendingCount = totalTopics - completedCount;
  const overallPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const streak = calculateStreak(studySessions);
  const totalStudiedMinutes = studySessions.reduce(
    (acc, s) => acc + s.durationMinutes,
    0
  );

  const sprintChartData = goal.sprints.map((s) => {
    const topics = s.days.flatMap((d) => d.topics);
    const done = topics.filter(
      (t) => progressMap[t.id]?.status === "completed"
    ).length;
    const pct = topics.length > 0 ? Math.round((done / topics.length) * 100) : 0;
    return {
      name: `S${s.number}`,
      completion: pct,
      done,
      total: topics.length,
    };
  });

  const subjectChartData = goal.subjects.map((subj) => {
    const topics = goalTopics.filter((t) => t.subject === subj);
    const done = topics.filter(
      (t) => progressMap[t.id]?.status === "completed"
    ).length;
    return {
      name: SUBJECT_META[subj].shortName,
      completion: topics.length > 0 ? Math.round((done / topics.length) * 100) : 0,
    };
  });

  const mockTrendData = [...mockTests]
    .reverse()
    .map((m, idx) => ({
      name: `M${idx + 1}`,
      accuracy: m.accuracy,
      title: m.testName,
    }));

  const pendingRevisions = revisions.filter((r) => !r.completed);

  const handleSavePrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPrefs(true);
    try {
      await onSavePreferences(draftPrefs);
      setShowSettingsModal(false);
    } finally {
      setSavingPrefs(false);
    }
  };

  const updateAllocation = (key: string, val: number) => {
    const nextAlloc = { ...draftPrefs.subjectAllocations, [key]: val };
    const total = Object.values(nextAlloc).reduce((a, b) => a + b, 0);
    setDraftPrefs({
      ...draftPrefs,
      dailyStudyMinutes: total,
      subjectAllocations: nextAlloc,
    });
  };

  const updateSection = (
    index: number,
    field: keyof ExamSectionConfig,
    value: string | number
  ) => {
    const sections = [...draftPrefs.editableExamConfig.sections];
    sections[index] = { ...sections[index], [field]: value };
    setDraftPrefs({
      ...draftPrefs,
      editableExamConfig: {
        ...draftPrefs.editableExamConfig,
        sections,
      },
    });
  };

  const addSection = () => {
    setDraftPrefs({
      ...draftPrefs,
      editableExamConfig: {
        ...draftPrefs.editableExamConfig,
        sections: [
          ...draftPrefs.editableExamConfig.sections,
          { name: "New Section", questions: 15, minutes: 20 },
        ],
      },
    });
  };

  const removeSection = (index: number) => {
    const sections = draftPrefs.editableExamConfig.sections.filter(
      (_, i) => i !== index
    );
    setDraftPrefs({
      ...draftPrefs,
      editableExamConfig: {
        ...draftPrefs.editableExamConfig,
        sections,
      },
    });
  };

  return (
    <section id="features" className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {goal.name} — Analytics &amp; Daily Plan
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {isSignedIn
                ? "Live metrics calculated from your saved topic progress, study sessions, and mock tests."
                : "Sign in to persist your study streak, topic progress, notes, and mock test history."}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setDraftPrefs(preferences);
              setShowSettingsModal(true);
            }}
            className="self-start sm:self-auto"
          >
            <Settings2 className="h-4 w-4" />
            Customize Daily Plan &amp; Exam Pattern
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 sm:p-5 hover:border-emerald-500/30">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Overall {goal.totalDays}-Day Progress
              <span className="rounded-lg bg-emerald-500/10 p-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold tracking-tight">{overallPercent}%</span>
              <span className="text-xs text-zinc-500">
                ({completedCount}/{totalTopics})
              </span>
            </div>
            <Progress value={overallPercent} className="mt-3 h-1.5" />
          </Card>

          <Card className="p-4 sm:p-5 hover:border-orange-500/30">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Streak &amp; Total Study Time
              <span className="rounded-lg bg-orange-500/10 p-1.5">
                <Flame className="h-4 w-4 text-orange-500" />
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold tracking-tight">{streak} days</span>
              <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {formatMinutes(totalStudiedMinutes)} total
              </span>
            </div>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Daily target: {formatMinutes(preferences.dailyStudyMinutes)}
            </p>
          </Card>

          <Card className="p-4 sm:p-5 hover:border-blue-500/30">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Pending &amp; Active
              <span className="rounded-lg bg-blue-500/10 p-1.5">
                <Clock className="h-4 w-4 text-blue-500" />
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold tracking-tight">{pendingCount}</span>
              <span className="text-xs text-zinc-500">
                ({inProgressCount} in progress)
              </span>
            </div>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              {needsRevisionTopics.length} marked needs revision
            </p>
          </Card>

          <Card className="p-4 sm:p-5 hover:border-violet-500/30">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Mock Test Accuracy
              <span className="rounded-lg bg-violet-500/10 p-1.5">
                <Award className="h-4 w-4 text-violet-500" />
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold tracking-tight">
                {mockTests.length > 0
                  ? `${Math.round(
                      mockTests.reduce((a, m) => a + m.accuracy, 0) /
                        mockTests.length
                    )}%`
                  : "—"}
              </span>
              <span className="text-xs text-zinc-500">
                ({mockTests.length} tests)
              </span>
            </div>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Calculated from saved mock test records
            </p>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="p-5 min-w-0">
            <h3 className="text-sm font-semibold mb-4">Sprint-Wise Completion (%)</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sprintChartData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="completion" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5 min-w-0">
            <h3 className="text-sm font-semibold mb-4">Subject-Wise Completion (%)</h3>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <YAxis dataKey="name" type="category" width={85} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="completion" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5 min-w-0">
            <h3 className="text-sm font-semibold mb-4">Mock Test Accuracy Trend</h3>
            {mockTrendData.length > 0 ? (
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockTrendData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#8b5cf6"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-56 flex flex-col items-center justify-center text-center text-xs text-zinc-500 dark:text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg p-4">
                <Award className="h-8 w-8 mb-2 opacity-40" />
                No mock test accuracy history recorded yet for {goal.name}.
              </div>
            )}
          </Card>
        </div>

        {/* Daily Study Allocation + Weak Topics & Revision Reminders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">
                Daily Study Split ({formatMinutes(preferences.dailyStudyMinutes)} / day)
              </h3>
              <Badge className="border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                Editable
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.entries(preferences.subjectAllocations).map(([label, mins]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs"
                >
                  <span className="font-medium text-zinc-700 dark:text-zinc-300 truncate pr-2">
                    {label}
                  </span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                    {mins} min
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-amber-500" />
                Weak Topics &amp; Revision Reminders
              </h3>
              <span className="text-xs text-zinc-500">
                {needsRevisionTopics.length} flagged • {pendingRevisions.length} scheduled
              </span>
            </div>

            {needsRevisionTopics.length === 0 && pendingRevisions.length === 0 ? (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 py-4 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                No topics flagged for revision yet. Mark any topic as &ldquo;Needs Revision&rdquo; or schedule a revision date inside the roadmap.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {needsRevisionTopics.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => onJumpToTopicId(t.id)}
                      className="flex items-center gap-2 text-left font-medium hover:underline"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span>
                        Day {t.dayNumber}: {t.title}
                      </span>
                    </button>
                    <Badge className="border-amber-500/30 text-amber-600 dark:text-amber-400">
                      Needs Revision
                    </Badge>
                  </div>
                ))}

                {pendingRevisions.map((r) => {
                  const topic = TOPIC_BY_ID[r.topicId];
                  return (
                    <div
                      key={r.id}
                      className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => onJumpToTopicId(r.topicId)}
                        className="text-left hover:underline"
                      >
                        <span className="font-medium">
                          {topic ? topic.title : r.topicId}
                        </span>
                        <span className="ml-2 text-zinc-500">
                          Due: {r.scheduledDate}
                        </span>
                      </button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onToggleRevisionComplete(r.id, true)}
                      >
                        Done
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Customize Daily Plan & Exam Pattern Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-5">
              <div>
                <h3 className="text-lg font-bold">
                  Customize Daily Study Plan &amp; Exam Pattern
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Adjust your daily minutes and customize TCS NQT 2027 sections as needed.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSettingsModal(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <form onSubmit={handleSavePrefs} className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold mb-3">
                  Daily Subject Allocations (Total: {draftPrefs.dailyStudyMinutes} mins)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(draftPrefs.subjectAllocations).map(
                    ([key, val]) => (
                      <div key={key} className="space-y-1">
                        <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                          {key} (mins)
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={360}
                          value={val}
                          onChange={(e) =>
                            updateAllocation(key, Number(e.target.value) || 0)
                          }
                          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-1.5 text-sm"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold">
                    Editable Exam Pattern Sections
                  </h4>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={addSection}
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Section
                  </Button>
                </div>

                <p className="text-xs text-amber-600 dark:text-amber-400">
                  {draftPrefs.editableExamConfig.note}
                </p>

                <div className="space-y-2">
                  {draftPrefs.editableExamConfig.sections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2 items-center"
                    >
                      <input
                        type="text"
                        value={sec.name}
                        onChange={(e) =>
                          updateSection(idx, "name", e.target.value)
                        }
                        className="col-span-6 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-2.5 py-1.5 text-xs"
                        placeholder="Section name"
                      />
                      <input
                        type="number"
                        min={1}
                        value={sec.questions}
                        onChange={(e) =>
                          updateSection(idx, "questions", Number(e.target.value) || 1)
                        }
                        className="col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-2 py-1.5 text-xs"
                        title="Questions"
                      />
                      <input
                        type="number"
                        min={1}
                        value={sec.minutes}
                        onChange={(e) =>
                          updateSection(idx, "minutes", Number(e.target.value) || 1)
                        }
                        className="col-span-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-2 py-1.5 text-xs"
                        title="Minutes"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeSection(idx)}
                        className="col-span-1 text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowSettingsModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={savingPrefs}>
                  {savingPrefs ? "Saving..." : "Save Preferences"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
