import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const SessionSchema = z.object({
  goalId: z.enum(["tcs-nqt", "system-design"]).optional().default("tcs-nqt"),
  topicId: z.string().nullable().optional(),
  subject: z.string().min(1),
  durationMinutes: z.number().int().min(1).max(720),
  sessionDate: z.string().optional(),
  notes: z.string().max(1000).optional(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = SessionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid study session", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { data, error } = await supabase
    .from("study_sessions")
    .insert({
      user_id: userId,
      topic_id: parsed.data.topicId ?? null,
      subject: parsed.data.subject,
      duration_minutes: parsed.data.durationMinutes,
      session_date: parsed.data.sessionDate ?? new Date().toISOString().slice(0, 10),
      notes: parsed.data.notes ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    session: {
      id: data.id,
      goalId: parsed.data.goalId,
      topicId: data.topic_id,
      subject: data.subject,
      durationMinutes: data.duration_minutes,
      sessionDate: data.session_date,
      notes: data.notes,
      createdAt: data.created_at,
    },
  });
}
