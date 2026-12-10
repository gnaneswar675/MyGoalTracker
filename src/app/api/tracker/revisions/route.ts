import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { ensureUserProfile, getSupabaseAdmin } from "@/lib/supabase/server";

const CreateRevisionSchema = z.object({
  topicId: z.string().min(1),
  scheduledDate: z.string().min(8),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

const PatchRevisionSchema = z.object({
  id: z.string().uuid(),
  completed: z.boolean(),
});

export async function POST(req: Request) {
  const { userId, email, fullName } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CreateRevisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid revision schedule" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  await ensureUserProfile(supabase, userId, email, fullName);

  const { data, error } = await supabase
    .from("revision_schedules")
    .insert({
      user_id: userId,
      topic_id: parsed.data.topicId,
      scheduled_date: parsed.data.scheduledDate,
      priority: parsed.data.priority,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    revision: {
      id: data.id,
      topicId: data.topic_id,
      scheduledDate: data.scheduled_date,
      priority: data.priority,
      completed: data.completed,
    },
  });
}

export async function PATCH(req: Request) {
  const { userId } = await getAuthenticatedUser();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = PatchRevisionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  const { error } = await supabase
    .from("revision_schedules")
    .update({ completed: parsed.data.completed })
    .eq("id", parsed.data.id)
    .eq("user_id", userId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
