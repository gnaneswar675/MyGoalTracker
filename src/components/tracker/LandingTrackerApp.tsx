"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import {
  DEFAULT_PREFERENCES,
  GOAL_BY_ID,
  TOPIC_BY_ID,
  getGoalDays,
  getGoalTopics,
} from "@/data/syllabus";
import { Navbar } from "./Navbar";
import { FloatingAmbient } from "./FloatingAmbient";
import { GoalSidebar } from "./GoalSidebar";
import { PrepAreasOverview } from "./PrepAreasOverview";
import { SubjectDetailsWidget } from "./SubjectDetailsWidget";
import { TrackerAnalytics } from "./TrackerAnalytics";
import { RoadmapSection } from "./RoadmapSection";
import { Footer } from "./Footer";
import { Button } from "@/components/ui/button";
import type {
  GoalId,
  MockTestResultRecord,
  RevisionScheduleRecord,
  StudySessionRecord,
  SubjectKey,
  SyllabusTopic,
  TopicProgressRecord,
  TopicStatus,
  TrackerStatePayload,
  UserPreferencesRecord,
} from "@/types/syllabus";

interface LandingTrackerAppProps {
  isSignedIn: boolean;
  hasClerk: boolean;
}

export function LandingTrackerApp({
  isSignedIn,
  hasClerk,
}: LandingTrackerAppProps) {
  const [activeGoal, setActiveGoal] = React.useState<GoalId>("tcs-nqt");
  const [loading, setLoading] = React.useState(isSignedIn);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const [progressMap, setProgressMap] = React.useState<
    Record<string, TopicProgressRecord>
  >({});
  const [studySessions, setStudySessions] = React.useState<
    StudySessionRecord[]
  >([]);
  const [mockTests, setMockTests] = React.useState<MockTestResultRecord[]>([]);
  const [revisions, setRevisions] = React.useState<RevisionScheduleRecord[]>(
    []
  );
  const [preferences, setPreferences] =
    React.useState<UserPreferencesRecord>(DEFAULT_PREFERENCES);

  const [activeSprint, setActiveSprint] = React.useState<number | "ALL">(1);
  const [selectedSubject, setSelectedSubject] = React.useState<
    SubjectKey | "ALL"
  >("ALL");
  const [activeSubjectWidget, setActiveSubjectWidget] =
    React.useState<SubjectKey | null>(null);
  const [expandedSprints, setExpandedSprints] = React.useState<
    Record<number, boolean>
  >({ 1: true });
  const [expandedDays, setExpandedDays] = React.useState<
    Record<number, boolean>
  >({});
  const [expandedTopics, setExpandedTopics] = React.useState<
    Record<string, boolean>
  >({});

  React.useEffect(() => {
    if (!isSignedIn) return;

    let cancelled = false;
    async function loadTracker() {
      try {
        const res = await fetch("/api/tracker");
        if (!res.ok) {
          throw new Error("Failed to load your saved progress.");
        }
        const data: TrackerStatePayload = await res.json();
        if (cancelled) return;
        setProgressMap(data.progressMap ?? {});
        setStudySessions(data.studySessions ?? []);
        setMockTests(data.mockTests ?? []);
        setRevisions(data.revisions ?? []);
        setPreferences(data.preferences ?? DEFAULT_PREFERENCES);
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(
            err instanceof Error ? err.message : "Could not load tracker data."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadTracker();
    return () => {
      cancelled = true;
    };
  }, [isSignedIn]);

  const currentGoal = GOAL_BY_ID[activeGoal];
  const goalTopics = React.useMemo(
    () => getGoalTopics(activeGoal),
    [activeGoal]
  );
  const goalDays = React.useMemo(() => getGoalDays(activeGoal), [activeGoal]);
  const goalTopicIdSet = React.useMemo(
    () => new Set(goalTopics.map((t) => t.id)),
    [goalTopics]
  );

  // Scope sessions, mocks, attempts, and revisions strictly to the active goal
  const goalStudySessions = React.useMemo(
    () =>
      studySessions.filter((s) =>
        s.goalId
          ? s.goalId === activeGoal
          : s.topicId
            ? goalTopicIdSet.has(s.topicId)
            : activeGoal === "tcs-nqt"
      ),
    [studySessions, activeGoal, goalTopicIdSet]
  );

  const goalMockTests = React.useMemo(
    () =>
      mockTests.filter((m) =>
        m.goalId ? m.goalId === activeGoal : activeGoal === "tcs-nqt"
      ),
    [mockTests, activeGoal]
  );

  const goalRevisions = React.useMemo(
    () => revisions.filter((r) => goalTopicIdSet.has(r.topicId)),
    [revisions, goalTopicIdSet]
  );

  const completedCount = goalTopics.filter(
    (t) => progressMap[t.id]?.status === "completed"
  ).length;
  const overallPercent =
    goalTopics.length > 0
      ? Math.round((completedCount / goalTopics.length) * 100)
      : 0;

  React.useEffect(() => {
    const circumference = 2 * Math.PI * 22;
    const filled = Math.max(8, (overallPercent / 100) * circumference);
    const bgStart = activeGoal === "system-design" ? "#0d9488" : "#2563eb";
    const bgEnd = activeGoal === "system-design" ? "#0284c7" : "#4f46e5";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${bgStart}"/><stop offset="100%" stop-color="${bgEnd}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><circle cx="32" cy="32" r="22" stroke="#fff" stroke-opacity="0.22" stroke-width="5"/><circle cx="32" cy="32" r="22" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-dasharray="${filled.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="13" stroke="#fff" stroke-opacity="0.9" stroke-width="2.5"/><circle cx="32" cy="32" r="5" fill="#fff"/><path d="M47 17L34 30M47 17h-7M47 17v7" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.type = "image/svg+xml";
    link.href = href;
  }, [activeGoal, overallPercent]);

  const nextIncompleteTopic = React.useMemo(() => {
    return (
      goalTopics.find((t) => progressMap[t.id]?.status !== "completed") ?? null
    );
  }, [goalTopics, progressMap]);

  const handleSwitchGoal = (nextGoal: GoalId) => {
    if (nextGoal === activeGoal) return;
    setActiveGoal(nextGoal);
    setActiveSprint(1);
    setSelectedSubject("ALL");
    setActiveSubjectWidget(null);
    setExpandedDays({});
    setExpandedTopics({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const jumpToTopic = (topic: SyllabusTopic) => {
    const targetGoal: GoalId = topic.goalId ?? "tcs-nqt";
    if (targetGoal !== activeGoal) {
      setActiveGoal(targetGoal);
    }
    const dayObj = goalDays.find((d) => d.dayNumber === topic.dayNumber);
    if (dayObj) {
      setActiveSprint(dayObj.sprintNumber);
      setExpandedSprints((prev) => ({ ...prev, [dayObj.sprintNumber]: true }));
    }
    setExpandedDays((prev) => ({ ...prev, [topic.dayNumber]: true }));
    setExpandedTopics((prev) => ({ ...prev, [topic.id]: true }));
    setTimeout(() => {
      const el = document.getElementById(`topic-${topic.id}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 80);
  };

  const jumpToTopicId = (topicId: string) => {
    const topic = TOPIC_BY_ID[topicId];
    if (topic) jumpToTopic(topic);
  };

  const handleOpenSubjectWidget = (subject: SubjectKey) => {
    setActiveSubjectWidget(subject);
  };

  // Mutations
  const handleSaveProgress = async (payload: {
    topicId: string;
    status: TopicStatus;
    studyMinutes?: number;
    difficultyRating?: number | null;
    personalNotes?: string;
    revisionScheduledFor?: string | null;
  }) => {
    const nowIso = new Date().toISOString();
    setProgressMap((prev) => {
      const existing = prev[payload.topicId] ?? {
        topicId: payload.topicId,
        status: "not_started",
        studyMinutes: 0,
        personalNotes: "",
      };
      return {
        ...prev,
        [payload.topicId]: {
          ...existing,
          ...payload,
          lastStudiedAt: nowIso,
          personalNotes:
            payload.personalNotes !== undefined
              ? payload.personalNotes
              : existing.personalNotes,
          studyMinutes:
            payload.studyMinutes !== undefined
              ? payload.studyMinutes
              : existing.studyMinutes,
        },
      };
    });

    if (!isSignedIn) return;
    await fetch("/api/tracker/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  const handleLogSession = async (payload: {
    topicId: string;
    subject: string;
    durationMinutes: number;
  }) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const optimistic: StudySessionRecord = {
      id: `local-${Date.now()}`,
      goalId: activeGoal,
      topicId: payload.topicId,
      subject: payload.subject,
      durationMinutes: payload.durationMinutes,
      sessionDate: todayStr,
      createdAt: new Date().toISOString(),
    };
    setStudySessions((prev) => [optimistic, ...prev]);

    if (!isSignedIn) return;
    const res = await fetch("/api/tracker/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, goalId: activeGoal }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.session) {
        setStudySessions((prev) => [
          data.session,
          ...prev.filter((s) => s.id !== optimistic.id),
        ]);
      }
    }
  };

  const handleSubmitMcq = async (payload: {
    topicId: string;
    score: number;
    totalQuestions: number;
    answers: number[];
  }) => {
    if (!isSignedIn) return;
    await fetch("/api/tracker/mcq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  const handleSubmitCoding = async (payload: {
    topicId: string;
    problemTitle: string;
    status: "attempted" | "solved" | "needs_review";
    solutionCode?: string;
  }) => {
    if (!isSignedIn) return;
    await fetch("/api/tracker/coding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  };

  const handleScheduleRevision = async (payload: {
    topicId: string;
    scheduledDate: string;
    priority: "low" | "medium" | "high";
  }) => {
    const optimistic: RevisionScheduleRecord = {
      id: `local-${Date.now()}`,
      topicId: payload.topicId,
      scheduledDate: payload.scheduledDate,
      priority: payload.priority,
      completed: false,
    };
    setRevisions((prev) => [...prev, optimistic]);

    if (!isSignedIn) return;
    const res = await fetch("/api/tracker/revisions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.revision) {
        setRevisions((prev) => [
          ...prev.filter((r) => r.id !== optimistic.id),
          data.revision,
        ]);
      }
    }
  };

  const handleToggleRevisionComplete = async (
    id: string,
    completed: boolean
  ) => {
    setRevisions((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed } : r))
    );
    if (!isSignedIn || id.startsWith("local-")) return;
    await fetch("/api/tracker/revisions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completed }),
    });
  };

  const handleSavePreferences = async (prefs: UserPreferencesRecord) => {
    setPreferences(prefs);
    if (!isSignedIn) return;
    await fetch("/api/tracker/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prefs),
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip bg-zinc-50/40 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50">
      <FloatingAmbient />
      <Navbar
        isSignedIn={isSignedIn}
        hasClerk={hasClerk}
        overallPercent={overallPercent}
        activeGoalName={currentGoal.name}
      />

      <GoalSidebar activeGoal={activeGoal} onSelectGoal={handleSwitchGoal} />

      {!isSignedIn && (
        <div className="bg-blue-600 text-white px-4 py-2 text-xs sm:text-sm md:pl-20">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>Preview Mode:</strong> Sign in to save your{" "}
                {currentGoal.name} progress, notes, streaks, and mock scores.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/sign-in">
                <Button
                  size="sm"
                  variant="secondary"
                  className="h-7 px-3 text-xs"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 px-3 text-xs border-white/40 text-white hover:bg-white/10"
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-zinc-100 dark:bg-zinc-900 py-2 px-4 text-xs flex items-center justify-center gap-2 text-zinc-600 dark:text-zinc-300">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Syncing your saved Goal Tracker progress...
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-500/10 border-b border-red-500/20 py-2 px-4 text-xs flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
          <AlertCircle className="h-3.5 w-3.5" />
          {errorMsg}
        </div>
      )}

      <main className="relative z-10 flex-1 md:pl-16 transition-opacity duration-200 min-w-0">
        <RoadmapSection
          goal={currentGoal}
          isSignedIn={isSignedIn}
          progressMap={progressMap}
          activeSprint={activeSprint}
          onSelectSprint={setActiveSprint}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
          expandedSprints={expandedSprints}
          setExpandedSprints={setExpandedSprints}
          expandedDays={expandedDays}
          setExpandedDays={setExpandedDays}
          expandedTopics={expandedTopics}
          setExpandedTopics={setExpandedTopics}
          nextIncompleteTopic={nextIncompleteTopic}
          onJumpToTopic={jumpToTopic}
          onSaveProgress={handleSaveProgress}
          onLogSession={handleLogSession}
          onSubmitMcq={handleSubmitMcq}
          onSubmitCoding={handleSubmitCoding}
          onScheduleRevision={handleScheduleRevision}
        />

        <PrepAreasOverview
          goal={currentGoal}
          goalTopics={goalTopics}
          progressMap={progressMap}
          onFilterBySubject={handleOpenSubjectWidget}
        />

        <TrackerAnalytics
          goal={currentGoal}
          goalTopics={goalTopics}
          isSignedIn={isSignedIn}
          progressMap={progressMap}
          studySessions={goalStudySessions}
          mockTests={goalMockTests}
          revisions={goalRevisions}
          preferences={preferences}
          onSavePreferences={handleSavePreferences}
          onToggleRevisionComplete={handleToggleRevisionComplete}
          onJumpToTopicId={jumpToTopicId}
        />
      </main>

      <SubjectDetailsWidget
        goal={currentGoal}
        subject={activeSubjectWidget}
        goalTopics={goalTopics}
        progressMap={progressMap}
        isSignedIn={isSignedIn}
        onClose={() => setActiveSubjectWidget(null)}
        onSaveProgress={handleSaveProgress}
        onLogSession={handleLogSession}
        onSubmitMcq={handleSubmitMcq}
        onSubmitCoding={handleSubmitCoding}
        onScheduleRevision={handleScheduleRevision}
      />

      <Footer />
    </div>
  );
}
