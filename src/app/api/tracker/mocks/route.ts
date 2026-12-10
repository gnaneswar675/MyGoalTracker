import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const MockSchema = z.object({
  goalId: z.enum(["tcs-nqt", "system-design"]).optional().default("tcs-nqt"),
  testName: z.string().min(1).max(120),
  testType: z.enum(["daily", "sprint", "full_length"]),
  sprintNumber: z.number().int().min(1).max(12).nullable().optional(),
  totalQuestions: z.number().int().min(1).max(500),
  correctAnswers: z.number().int().min(0).max(500),
  durationMinutes: z.number().int().min(1).max(360),
  notes: z.string().max(2000).optional(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = MockSchema.safeParse(body);
  if (!parsed.success || parsed.data.correctAnswers > parsed.data.totalQuestions) {
    return NextResponse.json({ error: "Invalid mock test result" }, { status: 400 });
  }

  const accuracy = Number(
    ((parsed.data.correctAnswers / parsed.data.totalQuestions) * 100).toFixed(2)
  );

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo", accuracy });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { data, error } = await supabase
    .from("mock_test_results")
    .insert({
      user_id: userId,
      test_name: parsed.data.testName,
      test_type: parsed.data.testType,
      sprint_number: parsed.data.sprintNumber ?? null,
      total_questions: parsed.data.totalQuestions,
      correct_answers: parsed.data.correctAnswers,
      accuracy,
      duration_minutes: parsed.data.durationMinutes,
      section_scores: { goalId: parsed.data.goalId },
      notes: parsed.data.notes ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    mockTest: {
      id: data.id,
      goalId: parsed.data.goalId,
      testName: data.test_name,
      testType: data.test_type,
      sprintNumber: data.sprint_number,
      totalQuestions: data.total_questions,
      correctAnswers: data.correct_answers,
      accuracy: Number(data.accuracy),
      durationMinutes: data.duration_minutes,
      notes: data.notes,
      takenAt: data.taken_at,
    },
  });
}
