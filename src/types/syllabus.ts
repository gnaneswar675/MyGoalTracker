export type GoalId = "tcs-nqt" | "system-design";

export type TcsSubjectKey =
  | "Quantitative Aptitude"
  | "Logical Reasoning"
  | "Verbal Ability"
  | "Programming Logic"
  | "Coding & DSA (Java)"
  | "Core Computer Science"
  | "Technical Interview"
  | "HR & Communication";

export type SystemDesignSubjectKey =
  | "System Design Foundations"
  | "Backend & Databases"
  | "Scalability & Performance"
  | "Distributed Systems"
  | "Messaging & Reliability"
  | "Advanced System Design"
  | "Practical System Design"
  | "System Design Interview";

export type SubjectKey = TcsSubjectKey | SystemDesignSubjectKey;

export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export type TopicStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "needs_revision";

export interface TopicMCQ {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  description: string;
  sampleInput: string;
  sampleOutput: string;
  approachHint: string;
}

export interface TopicExample {
  title: string;
  problem: string;
  solution: string;
}

export interface SystemDesignPracticalDetails {
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  highLevelArchitecture: string[];
  apiDesign: string[];
  databaseSchema: string[];
  scalability: string[];
  bottlenecksAndTradeoffs: string[];
}

export interface SystemDesignDetails {
  whyNeeded: string;
  realWorldExamples: string[];
  architectureDiagram: string;
  useCases: string[];
  advantages: string[];
  disadvantages: string[];
  interviewQuestions: { question: string; answer: string }[];
  practicalDesign?: SystemDesignPracticalDetails;
}

export interface SyllabusTopic {
  id: string;
  goalId?: GoalId;
  dayNumber: number;
  subject: SubjectKey;
  title: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  explanation: string;
  subtopics: string[];
  formulasOrRules: string[];
  examples: TopicExample[];
  mcqs: TopicMCQ[];
  codingProblems: CodingProblem[];
  systemDesignDetails?: SystemDesignDetails;
}

export interface SyllabusDay {
  dayNumber: number;
  sprintNumber: number;
  title: string;
  focusAreas: SubjectKey[];
  topics: SyllabusTopic[];
}

export interface SyllabusSprint {
  number: number;
  title: string;
  dayStart: number;
  dayEnd: number;
  focusSummary: string;
  days: SyllabusDay[];
}

export interface GoalDefinition {
  id: GoalId;
  name: string;
  shortName: string;
  description: string;
  totalSprints: number;
  totalDays: number;
  sprints: SyllabusSprint[];
  subjects: SubjectKey[];
}

export interface TopicProgressRecord {
  topicId: string;
  status: TopicStatus;
  studyMinutes: number;
  difficultyRating?: number | null;
  personalNotes: string;
  revisionScheduledFor?: string | null;
  lastStudiedAt?: string | null;
  completedAt?: string | null;
}

export interface StudySessionRecord {
  id: string;
  goalId?: GoalId;
  topicId?: string | null;
  subject: string;
  durationMinutes: number;
  sessionDate: string;
  notes?: string | null;
  createdAt: string;
}

export interface McqAttemptRecord {
  id: string;
  topicId: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
}

export interface CodingAttemptRecord {
  id: string;
  topicId: string;
  problemTitle: string;
  language: string;
  status: "attempted" | "solved" | "needs_review";
  solutionCode?: string | null;
  notes?: string | null;
  timeTakenMinutes?: number | null;
  createdAt: string;
}

export interface MockTestResultRecord {
  id: string;
  goalId?: GoalId;
  testName: string;
  testType: "daily" | "sprint" | "full_length";
  sprintNumber?: number | null;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  durationMinutes: number;
  sectionScores?: Record<string, { score: number; total: number }>;
  notes?: string | null;
  takenAt: string;
}

export interface RevisionScheduleRecord {
  id: string;
  topicId: string;
  scheduledDate: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
}

export interface ExamSectionConfig {
  name: string;
  questions: number;
  minutes: number;
}

export interface UserPreferencesRecord {
  dailyStudyMinutes: number;
  subjectAllocations: Record<string, number>;
  editableExamConfig: {
    note: string;
    sections: ExamSectionConfig[];
  };
}

export interface TrackerStatePayload {
  progressMap: Record<string, TopicProgressRecord>;
  studySessions: StudySessionRecord[];
  mcqAttempts: McqAttemptRecord[];
  codingAttempts: CodingAttemptRecord[];
  mockTests: MockTestResultRecord[];
  revisions: RevisionScheduleRecord[];
  preferences: UserPreferencesRecord;
  storageMode: "supabase" | "demo";
}
