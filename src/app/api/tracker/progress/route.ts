import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const ProgressSchema = z.object({
  topicId: z.string().min(1),
  status: z.enum(["not_started", "in_progress", "completed", "needs_revision"]),
  studyMinutes: z.number().int().min(0).max(1440).optional(),
  difficultyRating: z.number().int().min(1).max(5).nullable().optional(),
  personalNotes: z.string().max(10000).optional(),
  revisionScheduledFor: z.string().nullable().optional(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = ProgressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const now = new Date().toISOString();
  const { topicId, status, studyMinutes, difficultyRating, personalNotes, revisionScheduledFor } =
    parsed.data;

  const updatePayload: Record<string, unknown> = {
    user_id: userId,
    topic_id: topicId,
    status,
    last_studied_at: now,
    updated_at: now,
  };

  if (studyMinutes !== undefined) updatePayload.study_minutes = studyMinutes;
  if (difficultyRating !== undefined) updatePayload.difficulty_rating = difficultyRating;
  if (personalNotes !== undefined) updatePayload.personal_notes = personalNotes;
  if (revisionScheduledFor !== undefined)
    updatePayload.revision_scheduled_for = revisionScheduledFor;
  if (status === "completed") updatePayload.completed_at = now;

  const { error } = await supabase
    .from("topic_progress")
    .upsert(updatePayload, { onConflict: "user_id,topic_id" });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
