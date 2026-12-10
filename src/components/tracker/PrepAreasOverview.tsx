"use client";

import React from "react";
import { SUBJECT_META } from "@/data/syllabus";
import { Card, Progress, Badge } from "@/components/ui/primitives";
import type {
  GoalDefinition,
  SubjectKey,
  SyllabusTopic,
  TopicProgressRecord,
} from "@/types/syllabus";

interface PrepAreasOverviewProps {
  goal: GoalDefinition;
  goalTopics: SyllabusTopic[];
  progressMap: Record<string, TopicProgressRecord>;
  onFilterBySubject: (subject: SubjectKey) => void;
}

export function PrepAreasOverview({
  goal,
  goalTopics,
  progressMap,
  onFilterBySubject,
}: PrepAreasOverviewProps) {
  return (
    <section
      id="syllabus"
      className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {goal.name} — Subject Syllabus Overview
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Click any subject card to filter the {goal.totalDays}-day roadmap above. Progress updates live from your saved topic completions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {goal.subjects.map((subject) => {
            const meta = SUBJECT_META[subject];
            const subjectTopics = goalTopics.filter(
              (t) => t.subject === subject
            );
            const completed = subjectTopics.filter(
              (t) => progressMap[t.id]?.status === "completed"
            ).length;
            const pct =
              subjectTopics.length > 0
                ? Math.round((completed / subjectTopics.length) * 100)
                : 0;

            return (
              <Card
                key={subject}
                onClick={() => onFilterBySubject(subject)}
                className="p-4 cursor-pointer hover:border-blue-500/50 transition-all hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <Badge className={meta.bgBadge}>{meta.shortName}</Badge>
                    <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      {completed}/{subjectTopics.length} topics
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                    {subject}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {meta.description}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      Mastery
                    </span>
                    <span className="font-semibold">{pct}%</span>
                  </div>
                  <Progress value={pct} />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
