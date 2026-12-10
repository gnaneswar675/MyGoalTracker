"use client";

import React from "react";
import { Award, Code2, History, PlusCircle, Timer } from "lucide-react";
import { TOPIC_BY_ID } from "@/data/syllabus";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/primitives";
import type {
  CodingAttemptRecord,
  GoalDefinition,
  McqAttemptRecord,
  MockTestResultRecord,
  UserPreferencesRecord,
} from "@/types/syllabus";

interface PracticeAndMocksSectionProps {
  goal: GoalDefinition;
  isSignedIn: boolean;
  mockTests: MockTestResultRecord[];
  mcqAttempts: McqAttemptRecord[];
  codingAttempts: CodingAttemptRecord[];
  preferences: UserPreferencesRecord;
  onLogMockTest: (payload: {
    testName: string;
    testType: "daily" | "sprint" | "full_length";
    sprintNumber?: number | null;
    totalQuestions: number;
    correctAnswers: number;
    durationMinutes: number;
    notes?: string;
  }) => Promise<void>;
}

export function PracticeAndMocksSection({
  goal,
  isSignedIn,
  mockTests,
  mcqAttempts,
  codingAttempts,
  preferences,
  onLogMockTest,
}: PracticeAndMocksSectionProps) {
  const [testName, setTestName] = React.useState("");
  const [testType, setTestType] = React.useState<"daily" | "sprint" | "full_length">(
    "sprint"
  );
  const [totalQ, setTotalQ] = React.useState(50);
  const [correctQ, setCorrectQ] = React.useState(38);
  const [duration, setDuration] = React.useState(60);
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testName.trim() || correctQ > totalQ) return;
    setSubmitting(true);
    try {
      await onLogMockTest({
        testName: testName.trim(),
        testType,
        totalQuestions: totalQ,
        correctAnswers: correctQ,
        durationMinutes: duration,
        notes: notes.trim() || undefined,
      });
      setTestName("");
      setNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="practice" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {goal.name} — Mock Tests &amp; Practice History
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Log daily, sprint, and full-length mock test scores and review your recent MCQ &amp; Java coding practice history.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Log Mock Test Form */}
          <Card className="lg:col-span-5 p-5 space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-blue-500" />
              Log Mock Test / Assessment Result
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Test Name
                </label>
                <input
                  type="text"
                  required
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  placeholder="e.g., Sprint 4 Assessment or Full Mock #1"
                  className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Type
                  </label>
                  <select
                    value={testType}
                    onChange={(e) =>
                      setTestType(
                        e.target.value as "daily" | "sprint" | "full_length"
                      )
                    }
                    className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
                  >
                    <option value="daily">Daily Check</option>
                    <option value="sprint">Sprint Assessment</option>
                    <option value="full_length">Full-Length Mock</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Duration (mins)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Correct Answers
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={totalQ}
                    value={correctQ}
                    onChange={(e) => setCorrectQ(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Total Questions
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={totalQ}
                    onChange={(e) => setTotalQ(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Key Takeaways (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Weak areas or time management notes..."
                  className="mt-1 w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : isSignedIn
                  ? "Save Mock Test Result"
                  : "Preview Mock Result (Sign in to save)"}
              </Button>
            </form>
          </Card>

          {/* Editable Exam Blueprint + Recent Mock History */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Timer className="h-4 w-4 text-violet-500" />
                  Your Editable Exam Pattern Blueprint
                </h3>
                <span className="text-xs text-zinc-500">
                  Customizable in Analytics Modal
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {preferences.editableExamConfig.sections.map((sec, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2.5 flex items-center justify-between text-xs"
                  >
                    <span className="font-medium">{sec.name}</span>
                    <span className="text-zinc-500">
                      {sec.questions} Qs • {sec.minutes}m
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-500" />
                Recent Mock Test Results ({mockTests.length})
              </h3>
              {mockTests.length === 0 ? (
                <p className="text-xs text-zinc-500 py-4 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                  No mock tests recorded yet.
                </p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {mockTests.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-semibold">{m.testName}</p>
                        <p className="text-zinc-500">
                          {m.correctAnswers}/{m.totalQuestions} correct •{" "}
                          {m.durationMinutes} mins
                        </p>
                      </div>
                      <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {m.accuracy}%
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Coding & MCQ History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Code2 className="h-4 w-4 text-rose-500" />
              Java Coding Practice History ({codingAttempts.length})
            </h3>
            {codingAttempts.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                Open any topic&apos;s Java Coding tab to solve and log problems.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {codingAttempts.slice(0, 10).map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs"
                  >
                    <span className="font-medium truncate pr-2">
                      {c.problemTitle}
                    </span>
                    <Badge className="border-zinc-200 dark:border-zinc-700 capitalize shrink-0">
                      {c.status.replace("_", " ")}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <History className="h-4 w-4 text-blue-500" />
              Recent MCQ Attempts ({mcqAttempts.length})
            </h3>
            {mcqAttempts.length === 0 ? (
              <p className="text-xs text-zinc-500 py-4 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg">
                Open any topic&apos;s Practice MCQs tab to test your understanding.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {mcqAttempts.slice(0, 10).map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs"
                  >
                    <span className="font-medium truncate pr-2">
                      {TOPIC_BY_ID[a.topicId]?.title ?? a.topicId}
                    </span>
                    <Badge className="border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
                      {a.score}/{a.totalQuestions}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
