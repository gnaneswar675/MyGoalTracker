import type {
  GoalDefinition,
  GoalId,
  SubjectKey,
  SyllabusDay,
  SyllabusSprint,
  SyllabusTopic,
  SystemDesignSubjectKey,
  TcsSubjectKey,
  UserPreferencesRecord,
} from "@/types/syllabus";
import { SPRINTS_1_TO_3 } from "./sprints-1-3";
import { SPRINTS_4_TO_6 } from "./sprints-4-6";
import { SPRINTS_7_TO_9 } from "./sprints-7-9";
import { SPRINTS_10_TO_12 } from "./sprints-10-12";
import { SYSTEM_DESIGN_SPRINTS_1_TO_4 } from "./system-design-1-4";
import { SYSTEM_DESIGN_SPRINTS_5_TO_8 } from "./system-design-5-8";

export const TCS_SPRINTS: SyllabusSprint[] = [
  ...SPRINTS_1_TO_3,
  ...SPRINTS_4_TO_6,
  ...SPRINTS_7_TO_9,
  ...SPRINTS_10_TO_12,
];

export const SYSTEM_DESIGN_SPRINTS: SyllabusSprint[] = [
  ...SYSTEM_DESIGN_SPRINTS_1_TO_4,
  ...SYSTEM_DESIGN_SPRINTS_5_TO_8,
];

export const ALL_SPRINTS: SyllabusSprint[] = TCS_SPRINTS;

export const TCS_SUBJECT_LIST: TcsSubjectKey[] = [
  "Quantitative Aptitude",
  "Logical Reasoning",
  "Verbal Ability",
  "Programming Logic",
  "Coding & DSA (Java)",
  "Core Computer Science",
  "Technical Interview",
  "HR & Communication",
];

export const SYSTEM_DESIGN_SUBJECT_LIST: SystemDesignSubjectKey[] = [
  "System Design Foundations",
  "Backend & Databases",
  "Scalability & Performance",
  "Distributed Systems",
  "Messaging & Reliability",
  "Advanced System Design",
  "Practical System Design",
  "System Design Interview",
];

export const SUBJECT_LIST: SubjectKey[] = TCS_SUBJECT_LIST;

export const GOALS: GoalDefinition[] = [
  {
    id: "tcs-nqt",
    name: "TCS NQT",
    shortName: "TCS NQT",
    description:
      "60-Day TCS NQT 2027 Preparation Plan across 12 Sprints covering Aptitude, Reasoning, Verbal, Java DSA, Core CS & Interviews.",
    totalSprints: 12,
    totalDays: 60,
    sprints: TCS_SPRINTS,
    subjects: TCS_SUBJECT_LIST,
  },
  {
    id: "system-design",
    name: "System Design",
    shortName: "System Design",
    description:
      "40-Day Beginner-to-Advanced System Design Roadmap across 8 Sprints covering Scalability, Distributed Systems, Caching, Queues & Practical Architectures.",
    totalSprints: 8,
    totalDays: 40,
    sprints: SYSTEM_DESIGN_SPRINTS,
    subjects: SYSTEM_DESIGN_SUBJECT_LIST,
  },
];

export const GOAL_BY_ID: Record<GoalId, GoalDefinition> = {
  "tcs-nqt": GOALS[0],
  "system-design": GOALS[1],
};

export function getGoalTopics(goalId: GoalId): SyllabusTopic[] {
  return GOAL_BY_ID[goalId].sprints.flatMap((s) =>
    s.days.flatMap((d) => d.topics)
  );
}

export function getGoalDays(goalId: GoalId): SyllabusDay[] {
  return GOAL_BY_ID[goalId].sprints.flatMap((s) => s.days);
}

export const ALL_DAYS: SyllabusDay[] = [
  ...getGoalDays("tcs-nqt"),
  ...getGoalDays("system-design"),
];

export const ALL_TOPICS: SyllabusTopic[] = [
  ...getGoalTopics("tcs-nqt"),
  ...getGoalTopics("system-design"),
];

export const TOPIC_BY_ID: Record<string, SyllabusTopic> = Object.fromEntries(
  ALL_TOPICS.map((t) => [t.id, t])
);

export const SUBJECT_META: Record<
  SubjectKey,
  { shortName: string; color: string; bgBadge: string; description: string }
> = {
  "Quantitative Aptitude": {
    shortName: "Quant",
    color: "#3b82f6",
    bgBadge: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    description: "Number System, Arithmetic, PnC, Probability, Geometry & DI",
  },
  "Logical Reasoning": {
    shortName: "Reasoning",
    color: "#8b5cf6",
    bgBadge: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    description: "Series, Coding-Decoding, Blood Relations, Seating, Syllogisms & Puzzles",
  },
  "Verbal Ability": {
    shortName: "Verbal",
    color: "#10b981",
    bgBadge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    description: "Grammar, Error Spotting, Reading Comprehension, Para Jumbles & Vocab",
  },
  "Programming Logic": {
    shortName: "Prog Logic",
    color: "#f59e0b",
    bgBadge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    description: "Operators, Loops, Recursion, Dry Runs, Complexity & Pseudocode",
  },
  "Coding & DSA (Java)": {
    shortName: "Java DSA",
    color: "#ef4444",
    bgBadge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    description: "Java OOP, Arrays, Strings, Hashing, Trees, Graphs, DP & Problem Solving",
  },
  "Core Computer Science": {
    shortName: "Core CS",
    color: "#06b6d4",
    bgBadge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    description: "DBMS, SQL, Operating Systems, Computer Networks & SDLC",
  },
  "Technical Interview": {
    shortName: "Tech Interview",
    color: "#6366f1",
    bgBadge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    description: "Java/CS Interview Q&A, Project Defense & System Scenarios",
  },
  "HR & Communication": {
    shortName: "HR & Comm",
    color: "#ec4899",
    bgBadge: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
    description: "Self Intro, Why TCS, Behavioral STAR Stories & Communication",
  },
  "System Design Foundations": {
    shortName: "Foundations",
    color: "#3b82f6",
    bgBadge: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    description: "Client-Server, Networking, HTTP/HTTPS, DNS, TCP & UDP",
  },
  "Backend & Databases": {
    shortName: "Backend & DB",
    color: "#10b981",
    bgBadge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    description: "Monoliths vs Microservices, REST APIs, SQL vs NoSQL & Data Modeling",
  },
  "Scalability & Performance": {
    shortName: "Scalability",
    color: "#8b5cf6",
    bgBadge: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    description: "Vertical/Horizontal Scaling, Load Balancing, Caching & CDNs",
  },
  "Distributed Systems": {
    shortName: "Distributed",
    color: "#f59e0b",
    bgBadge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    description: "Indexing, Replication, Sharding, Consistency & CAP Theorem",
  },
  "Messaging & Reliability": {
    shortName: "Reliability",
    color: "#06b6d4",
    bgBadge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    description: "Message Queues, Event-Driven, Rate Limiting, Retries & Circuit Breakers",
  },
  "Advanced System Design": {
    shortName: "Advanced SD",
    color: "#6366f1",
    bgBadge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    description: "Auth/Authz, Security, Distributed Caching, Object Storage & WebSockets",
  },
  "Practical System Design": {
    shortName: "Case Studies",
    color: "#ef4444",
    bgBadge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    description: "URL Shortener, WhatsApp, YouTube, Instagram & Notification System",
  },
  "System Design Interview": {
    shortName: "SD Interview",
    color: "#ec4899",
    bgBadge: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
    description: "E-Commerce, Ride-Sharing, Food Delivery & Mock Interview Practice",
  },
};

export const DEFAULT_PREFERENCES: UserPreferencesRecord = {
  dailyStudyMinutes: 180,
  subjectAllocations: {
    "Quantitative Aptitude": 30,
    "Logical Reasoning": 25,
    "Verbal Ability": 30,
    "Programming Logic / Java / DSA": 65,
    "Core CS / Interview Preparation": 20,
    "Revision & Practice Test": 10,
  },
  editableExamConfig: {
    note: "Exam patterns and study targets are customizable below.",
    sections: [
      { name: "Numerical Ability", questions: 20, minutes: 25 },
      { name: "Verbal Ability", questions: 25, minutes: 25 },
      { name: "Reasoning Ability", questions: 20, minutes: 25 },
      { name: "Programming Logic & Coding (Java)", questions: 2, minutes: 90 },
    ],
  },
};
