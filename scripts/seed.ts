import { createClient } from "@supabase/supabase-js";
import { GOALS } from "../src/data/syllabus";

async function seed() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY;

  if (!url || !serviceKey) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env."
    );
    process.exit(1);
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false },
  });

  console.log("Seeding sprints, days, and topics for Goal Tracker...");

  const sprintRows = GOALS.flatMap((g) => {
    const offset = g.id === "tcs-nqt" ? 0 : 100;
    return g.sprints.map((s) => ({
      id: offset + s.number,
      number: offset + s.number,
      title: s.title,
      day_start: s.dayStart,
      day_end: s.dayEnd,
      focus_summary: s.focusSummary,
    }));
  });

  const { error: sprintErr } = await supabase
    .from("sprints")
    .upsert(sprintRows, { onConflict: "id" });

  if (sprintErr) {
    throw new Error(`Failed seeding sprints: ${sprintErr.message}`);
  }

  const dayRows = GOALS.flatMap((g) => {
    const offset = g.id === "tcs-nqt" ? 0 : 100;
    return g.sprints.flatMap((s) =>
      s.days.map((d) => ({
        id: offset + d.dayNumber,
        sprint_id: offset + s.number,
        day_number: offset + d.dayNumber,
        title: d.title,
        focus_areas: d.focusAreas,
      }))
    );
  });

  const { error: dayErr } = await supabase
    .from("days")
    .upsert(dayRows, { onConflict: "id" });

  if (dayErr) {
    throw new Error(`Failed seeding days: ${dayErr.message}`);
  }

  const topicRows = GOALS.flatMap((g) => {
    const offset = g.id === "tcs-nqt" ? 0 : 100;
    return g.sprints.flatMap((s) =>
      s.days.flatMap((d) =>
        d.topics.map((t, idx) => ({
          id: t.id,
          day_id: offset + d.dayNumber,
          subject: t.subject,
          title: t.title,
          difficulty: t.difficulty,
          estimated_minutes: t.estimatedMinutes,
          explanation: t.explanation,
          subtopics: t.subtopics,
          formulas_or_rules: t.formulasOrRules,
          examples: t.examples,
          mcqs: t.mcqs,
          coding_problems: t.codingProblems,
          sort_order: idx,
        }))
      )
    );
  });

  const { error: topicErr } = await supabase
    .from("topics")
    .upsert(topicRows, { onConflict: "id" });

  if (topicErr) {
    throw new Error(`Failed seeding topics: ${topicErr.message}`);
  }

  console.log(
    `Seeded ${sprintRows.length} sprints, ${dayRows.length} days, and ${topicRows.length} topics without overwriting user progress.`
  );
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
