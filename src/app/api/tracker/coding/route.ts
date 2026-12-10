import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const CodingSchema = z.object({
  topicId: z.string().min(1),
  problemTitle: z.string().min(1),
  language: z.string().default("java"),
  status: z.enum(["attempted", "solved", "needs_review"]),
  solutionCode: z.string().max(20000).optional(),
  notes: z.string().max(2000).optional(),
  timeTakenMinutes: z.number().int().min(0).max(300).optional(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CodingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid coding attempt payload" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { data, error } = await supabase
    .from("coding_attempts")
    .insert({
      user_id: userId,
      topic_id: parsed.data.topicId,
      problem_title: parsed.data.problemTitle,
      language: parsed.data.language,
      status: parsed.data.status,
      solution_code: parsed.data.solutionCode ?? null,
      notes: parsed.data.notes ?? null,
      time_taken_minutes: parsed.data.timeTakenMinutes ?? null,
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
      problemTitle: data.problem_title,
      language: data.language,
      status: data.status,
      solutionCode: data.solution_code,
      notes: data.notes,
      timeTakenMinutes: data.time_taken_minutes,
      createdAt: data.created_at,
    },
  });
}
