"use client";

import React from "react";
import {
  BookOpen,
  Calendar,
  Check,
  Code2,
  HelpCircle,
  Lightbulb,
  Save,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import type {
  SyllabusTopic,
  TopicProgressRecord,
  TopicStatus,
} from "@/types/syllabus";

interface TopicDetailPanelProps {
  topic: SyllabusTopic;
  progress?: TopicProgressRecord;
  isSignedIn: boolean;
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

export function TopicDetailPanel({
  topic,
  progress,
  isSignedIn,
  onSaveProgress,
  onLogSession,
  onSubmitMcq,
  onSubmitCoding,
  onScheduleRevision,
}: TopicDetailPanelProps) {
  const [activeTab, setActiveTab] = React.useState<
    "concepts" | "mcqs" | "coding" | "notes"
  >("concepts");

  const [status, setStatus] = React.useState<TopicStatus>(
    progress?.status ?? "not_started"
  );
  const [notes, setNotes] = React.useState(progress?.personalNotes ?? "");
  const [rating, setRating] = React.useState<number>(
    progress?.difficultyRating ?? 3
  );
  const [sessionMins, setSessionMins] = React.useState<number>(
    topic.estimatedMinutes
  );
  const [revDate, setRevDate] = React.useState(
    progress?.revisionScheduledFor ?? ""
  );
  const [saving, setSaving] = React.useState(false);
  const [feedbackMsg, setFeedbackMsg] = React.useState<string | null>(null);

  // MCQ interactive state
  const [selectedAnswers, setSelectedAnswers] = React.useState<
    Record<string, number>
  >({});
  const [mcqChecked, setMcqChecked] = React.useState(false);

  // Coding interactive state
  const [codeDraft, setCodeDraft] = React.useState(
    `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Solve: ${topic.codingProblems[0]?.title ?? topic.title}\n    }\n}`
  );
  const [showHint, setShowHint] = React.useState(false);

  const [prevProgress, setPrevProgress] = React.useState(progress);
  if (progress !== prevProgress) {
    setPrevProgress(progress);
    setStatus(progress?.status ?? "not_started");
    setNotes(progress?.personalNotes ?? "");
    setRating(progress?.difficultyRating ?? 3);
    setRevDate(progress?.revisionScheduledFor ?? "");
  }

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleStatusChange = async (nextStatus: TopicStatus) => {
    setStatus(nextStatus);
    await onSaveProgress({
      topicId: topic.id,
      status: nextStatus,
      difficultyRating: rating,
      personalNotes: notes,
    });
    showToast(
      isSignedIn
        ? "Status saved to Supabase"
        : "Preview updated (Sign in to persist)"
    );
  };

  const handleSaveNotesAndRating = async () => {
    setSaving(true);
    try {
      await onSaveProgress({
        topicId: topic.id,
        status,
        difficultyRating: rating,
        personalNotes: notes,
        revisionScheduledFor: revDate || null,
      });
      if (revDate) {
        await onScheduleRevision({
          topicId: topic.id,
          scheduledDate: revDate,
          priority: status === "needs_revision" ? "high" : "medium",
        });
      }
      showToast(
        isSignedIn ? "Notes & revision saved!" : "Saved locally (Sign in to persist)"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogStudyTime = async () => {
    if (sessionMins <= 0) return;
    await onLogSession({
      topicId: topic.id,
      subject: topic.subject,
      durationMinutes: sessionMins,
    });
    await onSaveProgress({
      topicId: topic.id,
      status: status === "not_started" ? "in_progress" : status,
      studyMinutes: (progress?.studyMinutes ?? 0) + sessionMins,
    });
    showToast(`Logged ${sessionMins} mins!`);
  };

  const handleCheckMcqs = async () => {
    setMcqChecked(true);
    const answersArr = topic.mcqs.map((m) => selectedAnswers[m.id] ?? -1);
    const score = topic.mcqs.reduce(
      (acc, m, idx) => (answersArr[idx] === m.correctIndex ? acc + 1 : acc),
      0
    );
    await onSubmitMcq({
      topicId: topic.id,
      score,
      totalQuestions: topic.mcqs.length,
      answers: answersArr,
    });
    showToast(`MCQ Score: ${score}/${topic.mcqs.length}`);
  };

  const handleSaveCodeAttempt = async (
    attemptStatus: "attempted" | "solved" | "needs_review"
  ) => {
    const prob = topic.codingProblems[0];
    if (!prob) return;
    await onSubmitCoding({
      topicId: topic.id,
      problemTitle: prob.title,
      status: attemptStatus,
      solutionCode: codeDraft,
    });
    showToast(`Coding attempt marked as ${attemptStatus}`);
  };

  return (
    <div className="mt-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60 p-3.5 sm:p-4 space-y-4 min-w-0 max-w-full overflow-hidden">
      {/* Status & Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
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
              onClick={() => handleStatusChange(val)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                status === val
                  ? val === "completed"
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : val === "needs_revision"
                    ? "bg-amber-600 text-white border-amber-600"
                    : val === "in_progress"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-zinc-800 text-white border-zinc-800 dark:bg-zinc-200 dark:text-zinc-900"
                  : "border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {feedbackMsg && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {feedbackMsg}
            </span>
          )}
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={5}
              max={240}
              value={sessionMins}
              onChange={(e) => setSessionMins(Number(e.target.value) || 0)}
              className="w-16 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2 py-1 text-xs"
            />
            <Button size="sm" variant="outline" onClick={handleLogStudyTime}>
              + Log Mins
            </Button>
          </div>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-zinc-200/60 dark:bg-zinc-900 p-1">
        <button
          type="button"
          onClick={() => setActiveTab("concepts")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "concepts"
              ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Concepts &amp; Formulas
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("mcqs")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "mcqs"
              ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          Practice MCQs ({topic.mcqs.length})
        </button>
        {topic.codingProblems.length > 0 && (
          <button
            type="button"
            onClick={() => setActiveTab("coding")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "coding"
                ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Java Coding ({topic.codingProblems.length})
          </button>
        )}
        <button
          type="button"
          onClick={() => setActiveTab("notes")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "notes"
              ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm"
              : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          Notes, Rating &amp; Revision
        </button>
      </div>

      {/* Tab 1: Concepts, Subtopics, Formulas, Examples */}
      {activeTab === "concepts" && (
        <div className="space-y-4 text-sm">
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {topic.explanation}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5">
              <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Subtopics &amp; Concepts
              </h5>
              <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {topic.subtopics.map((sub, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5">
              <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Important Formulas &amp; Rules
              </h5>
              <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {topic.formulasOrRules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold text-amber-500">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {topic.examples.length > 0 && (
            <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-3.5 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Worked Example
              </h5>
              {topic.examples.map((ex, i) => (
                <div key={i} className="text-xs space-y-1">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {ex.title}: {ex.problem}
                  </p>
                  <p className="text-zinc-700 dark:text-zinc-300">
                    <strong>Solution:</strong> {ex.solution}
                  </p>
                </div>
              ))}
            </div>
          )}

          {topic.systemDesignDetails && (
            <div className="space-y-4 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 space-y-1.5">
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Why This Concept Is Needed
                </h5>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {topic.systemDesignDetails.whyNeeded}
                </p>
              </div>

              <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 p-3.5 space-y-1.5 min-w-0 max-w-full">
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Architecture Diagram
                </h5>
                <pre className="font-mono text-[11px] sm:text-xs overflow-x-auto whitespace-pre leading-relaxed text-emerald-300 max-w-full">
                  {topic.systemDesignDetails.architectureDiagram}
                </pre>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 space-y-1.5">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Real-World Examples &amp; Use Cases
                  </h5>
                  <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                    {topic.systemDesignDetails.realWorldExamples.map((item, i) => (
                      <li key={`rw-${i}`}>• {item}</li>
                    ))}
                    {topic.systemDesignDetails.useCases.map((item, i) => (
                      <li key={`uc-${i}`} className="text-zinc-500 dark:text-zinc-400">
                        → Use case: {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 space-y-2">
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      Advantages
                    </h5>
                    <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                      {topic.systemDesignDetails.advantages.map((a, i) => (
                        <li key={i}>+ {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">
                      Disadvantages &amp; Trade-Offs
                    </h5>
                    <ul className="space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                      {topic.systemDesignDetails.disadvantages.map((d, i) => (
                        <li key={i}>- {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {topic.systemDesignDetails.practicalDesign && (
                <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-4 space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Practical System Design Blueprint
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="font-semibold mb-1">Functional Requirements</p>
                      <ul className="space-y-0.5 text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.functionalRequirements.map((f, i) => (
                          <li key={i}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Non-Functional Requirements</p>
                      <ul className="space-y-0.5 text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.nonFunctionalRequirements.map((f, i) => (
                          <li key={i}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">API Design</p>
                      <ul className="space-y-0.5 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.apiDesign.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Database Schema</p>
                      <ul className="space-y-0.5 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.databaseSchema.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Scalability Considerations</p>
                      <ul className="space-y-0.5 text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.scalability.map((s, i) => (
                          <li key={i}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Bottlenecks &amp; Trade-Offs</p>
                      <ul className="space-y-0.5 text-zinc-700 dark:text-zinc-300">
                        {topic.systemDesignDetails.practicalDesign.bottlenecksAndTradeoffs.map((b, i) => (
                          <li key={i}>• {b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {topic.systemDesignDetails.interviewQuestions.length > 0 && (
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Interview Questions &amp; Answers
                  </h5>
                  {topic.systemDesignDetails.interviewQuestions.map((iq, i) => (
                    <div key={i} className="text-xs space-y-0.5">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Q: {iq.question}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        A: {iq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Interactive Practice MCQs */}
      {activeTab === "mcqs" && (
        <div className="space-y-4">
          {topic.mcqs.map((mcq, qIdx) => {
            const chosen = selectedAnswers[mcq.id];
            return (
              <div
                key={mcq.id}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3"
              >
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Q{qIdx + 1}. {mcq.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mcq.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = optIdx === mcq.correctIndex;
                    let cls =
                      "border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800";
                    if (mcqChecked) {
                      if (isCorrect) {
                        cls =
                          "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
                      } else if (isSelected && !isCorrect) {
                        cls =
                          "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300";
                      }
                    } else if (isSelected) {
                      cls =
                        "border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-300";
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [mcq.id]: optIdx,
                          }))
                        }
                        className={`text-left rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${cls}`}
                      >
                        <span className="font-semibold mr-1.5">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {mcqChecked && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 rounded-md p-2.5">
                    <strong>Explanation:</strong> {mcq.explanation}
                  </p>
                )}
              </div>
            );
          })}
          <Button size="sm" onClick={handleCheckMcqs}>
            Check &amp; Save MCQ Score
          </Button>
        </div>
      )}

      {/* Tab 3: Java Coding Problem */}
      {activeTab === "coding" && (
        <div className="space-y-4">
          {topic.codingProblems.map((prob) => (
            <div
              key={prob.id}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h5 className="font-semibold text-sm">{prob.title}</h5>
                <Badge className="border-zinc-200 dark:border-zinc-700">
                  {prob.difficulty}
                </Badge>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300">
                {prob.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-md bg-zinc-100 dark:bg-zinc-950 p-2.5 font-mono">
                  <span className="block text-[10px] uppercase text-zinc-500 mb-1">
                    Sample Input
                  </span>
                  {prob.sampleInput}
                </div>
                <div className="rounded-md bg-zinc-100 dark:bg-zinc-950 p-2.5 font-mono">
                  <span className="block text-[10px] uppercase text-zinc-500 mb-1">
                    Sample Output
                  </span>
                  {prob.sampleOutput}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowHint((p) => !p)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? "Hide Approach Hint" : "Show Approach Hint"}
              </button>

              {showHint && (
                <p className="text-xs rounded-md bg-amber-500/10 border border-amber-500/20 p-2.5 text-zinc-700 dark:text-zinc-300">
                  {prob.approachHint}
                </p>
              )}

              <textarea
                rows={7}
                value={codeDraft}
                onChange={(e) => setCodeDraft(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-xs p-3"
              />

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() => handleSaveCodeAttempt("solved")}
                >
                  Mark Solved &amp; Save Code
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleSaveCodeAttempt("needs_review")}
                >
                  Save for Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Personal Notes, Difficulty Rating & Revision Scheduler */}
      {activeTab === "notes" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Personal Difficulty Rating (1 = Easy, 5 = Hard)
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer"
                    aria-label={`Rate ${star}`}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-zinc-300 dark:text-zinc-700"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Schedule Revision Date
              </label>
              <input
                type="date"
                value={revDate}
                onChange={(e) => setRevDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Personal Notes &amp; Mistakes to Remember
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write key formulas, edge cases, or interview takeaways..."
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-3 text-xs"
            />
          </div>

          <Button size="sm" onClick={handleSaveNotesAndRating} disabled={saving}>
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save Notes & Revision"}
          </Button>
        </div>
      )}
    </div>
  );
}
