import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const PreferencesSchema = z.object({
  dailyStudyMinutes: z.number().int().min(30).max(720),
  subjectAllocations: z.record(z.string(), z.number().int().min(0).max(360)),
  editableExamConfig: z.object({
    note: z.string().max(500),
    sections: z.array(
      z.object({
        name: z.string().min(1).max(80),
        questions: z.number().int().min(1).max(200),
        minutes: z.number().int().min(1).max(300),
      })
    ),
  }),
});

export async function PUT(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = PreferencesSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid preferences payload" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { error } = await supabase
    .from("user_preferences")
    .upsert(
      {
        user_id: userId,
        daily_study_minutes: parsed.data.dailyStudyMinutes,
        subject_allocations: parsed.data.subjectAllocations,
        editable_exam_config: parsed.data.editableExamConfig,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
