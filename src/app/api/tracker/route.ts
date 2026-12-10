import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";
import { DEFAULT_PREFERENCES } from "@/data/syllabus";
import type {
  CodingAttemptRecord,
  McqAttemptRecord,
  MockTestResultRecord,
  RevisionScheduleRecord,
  StudySessionRecord,
  TopicProgressRecord,
  TrackerStatePayload,
} from "@/types/syllabus";

export async function GET() {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    const fallback: TrackerStatePayload = {
      progressMap: {},
      studySessions: [],
      mcqAttempts: [],
      codingAttempts: [],
      mockTests: [],
      revisions: [],
      preferences: DEFAULT_PREFERENCES,
      storageMode: "demo",
    };
    return NextResponse.json(fallback);
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const [
    progressRes,
    sessionsRes,
    mcqRes,
    codingRes,
    mocksRes,
    revisionsRes,
    prefsRes,
  ] = await Promise.all([
    supabase.from("topic_progress").select("*").eq("user_id", userId),
    supabase
      .from("study_sessions")
      .select("*")
      .eq("user_id", userId)
      .order("session_date", { ascending: false })
      .limit(100),
    supabase
      .from("mcq_attempts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("coding_attempts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("mock_test_results")
      .select("*")
      .eq("user_id", userId)
      .order("taken_at", { ascending: false })
      .limit(50),
    supabase
      .from("revision_schedules")
      .select("*")
      .eq("user_id", userId)
      .order("scheduled_date", { ascending: true }),
    supabase
      .from("user_preferences")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  const progressMap: Record<string, TopicProgressRecord> = {};
  for (const row of progressRes.data ?? []) {
    progressMap[row.topic_id] = {
      topicId: row.topic_id,
      status: row.status,
      studyMinutes: row.study_minutes,
      difficultyRating: row.difficulty_rating,
      personalNotes: row.personal_notes ?? "",
      revisionScheduledFor: row.revision_scheduled_for,
      lastStudiedAt: row.last_studied_at,
      completedAt: row.completed_at,
    };
  }

  const studySessions: StudySessionRecord[] = (sessionsRes.data ?? []).map((r) => ({
    id: r.id,
    goalId:
      typeof r.topic_id === "string" && r.topic_id.startsWith("sd-")
        ? "system-design"
        : "tcs-nqt",
    topicId: r.topic_id,
    subject: r.subject,
    durationMinutes: r.duration_minutes,
    sessionDate: r.session_date,
    notes: r.notes,
    createdAt: r.created_at,
  }));

  const mcqAttempts: McqAttemptRecord[] = (mcqRes.data ?? []).map((r) => ({
    id: r.id,
    topicId: r.topic_id,
    score: r.score,
    totalQuestions: r.total_questions,
    createdAt: r.created_at,
  }));

  const codingAttempts: CodingAttemptRecord[] = (codingRes.data ?? []).map((r) => ({
    id: r.id,
    topicId: r.topic_id,
    problemTitle: r.problem_title,
    language: r.language,
    status: r.status,
    solutionCode: r.solution_code,
    notes: r.notes,
    timeTakenMinutes: r.time_taken_minutes,
    createdAt: r.created_at,
  }));

  const mockTests: MockTestResultRecord[] = (mocksRes.data ?? []).map((r) => ({
    id: r.id,
    goalId:
      r.section_scores && typeof r.section_scores.goalId === "string"
        ? (r.section_scores.goalId as "tcs-nqt" | "system-design")
        : "tcs-nqt",
    testName: r.test_name,
    testType: r.test_type,
    sprintNumber: r.sprint_number,
    totalQuestions: r.total_questions,
    correctAnswers: r.correct_answers,
    accuracy: Number(r.accuracy),
    durationMinutes: r.duration_minutes,
    sectionScores: r.section_scores ?? {},
    notes: r.notes,
    takenAt: r.taken_at,
  }));

  const revisions: RevisionScheduleRecord[] = (revisionsRes.data ?? []).map((r) => ({
    id: r.id,
    topicId: r.topic_id,
    scheduledDate: r.scheduled_date,
    priority: r.priority,
    completed: r.completed,
  }));

  const preferences = prefsRes.data
    ? {
        dailyStudyMinutes: prefsRes.data.daily_study_minutes,
        subjectAllocations: prefsRes.data.subject_allocations,
        editableExamConfig: prefsRes.data.editable_exam_config,
      }
    : DEFAULT_PREFERENCES;

  const payload: TrackerStatePayload = {
    progressMap,
    studySessions,
    mcqAttempts,
    codingAttempts,
    mockTests,
    revisions,
    preferences,
    storageMode: "supabase",
  };

  return NextResponse.json(payload);
}
