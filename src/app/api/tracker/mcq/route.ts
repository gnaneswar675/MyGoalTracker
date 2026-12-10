import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const McqSchema = z.object({
  topicId: z.string().min(1),
  score: z.number().int().min(0),
  totalQuestions: z.number().int().min(1),
  answers: z.array(z.number().int()).optional(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = McqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid MCQ payload" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { data, error } = await supabase
    .from("mcq_attempts")
    .insert({
      user_id: userId,
      topic_id: parsed.data.topicId,
      score: parsed.data.score,
      total_questions: parsed.data.totalQuestions,
      answers: parsed.data.answers ?? [],
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    attempt: {
      id: data.id,
      topicId: data.topic_id,
      score: data.score,
      totalQuestions: data.total_questions,
      createdAt: data.created_at,
    },
  });
}
