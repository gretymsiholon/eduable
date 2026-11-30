
import { createClient } from "@/lib/supabase/client";

export type QuizResult = {
  id: string;
  subjectSlug: string;
  subjectName: string;
  chapterSlug: string;
  chapterName: string;
  grade: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  xpEarned: number;
  completedAt: string;
  answers: number[];
  durationSeconds: number;
};

export type LearningProgress = {
  results: QuizResult[];
  totalXp: number;
};

type SaveQuizResultInput = Omit<
  QuizResult,
  "id" | "completedAt" | "durationSeconds"
> & {
  durationSeconds?: number;
};

const emptyProgress: LearningProgress = {
  results: [],
  totalXp: 0,
};

function formatTitle(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function mapQuizResult(row: {
  id: string;
  subject_slug: string;
  chapter_slug: string;
  grade: string;
  score: number;
  total_questions: number;
  xp_earned: number;
  answers: number[] | null;
  duration_seconds: number | null;
  completed_at: string;
}): QuizResult {
  return {
    id: row.id,
    subjectSlug: row.subject_slug,
    subjectName: formatTitle(row.subject_slug),
    chapterSlug: row.chapter_slug,
    chapterName: formatTitle(row.chapter_slug),
    grade: row.grade,
    score: row.score,
    totalQuestions: row.total_questions,
    percentage:
      row.total_questions > 0
        ? Math.round((row.score / row.total_questions) * 100)
        : 0,
    xpEarned: row.xp_earned ?? 0,
    completedAt: row.completed_at,
    answers: row.answers ?? [],
    durationSeconds: row.duration_seconds ?? 0,
  };
}

export async function getLearningProgress(): Promise<LearningProgress> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) return emptyProgress;

  const { data, error } = await supabase
    .from("quiz_results")
    .select(
      "id, subject_slug, chapter_slug, grade, score, total_questions, xp_earned, answers, duration_seconds, completed_at"
    )
    .eq("user_id", user.id)
    .order("completed_at", { ascending: false })
    .limit(100);

  if (error) throw error;

  const results = (data ?? []).map(mapQuizResult);

  return {
    results,
    totalXp: results.reduce(
      (total, result) => total + result.xpEarned,
      0
    ),
  };
}

export async function saveQuizResult(
  result: SaveQuizResultInput
): Promise<QuizResult> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) {
    throw new Error("You must be logged in to save quiz results.");
  }

  const { data, error } = await supabase
    .from("quiz_results")
    .insert({
      user_id: user.id,
      subject_slug: result.subjectSlug,
      grade: result.grade,
      chapter_slug: result.chapterSlug,
      lesson_slug: "chapter-quiz",
      score: result.score,
      correct_answers: result.score,
      total_questions: result.totalQuestions,
      answers: result.answers,
      duration_seconds: result.durationSeconds ?? 0,
      xp_earned: result.xpEarned,
    })
    .select(
      "id, subject_slug, chapter_slug, grade, score, total_questions, xp_earned, answers, duration_seconds, completed_at"
    )
    .single();

  if (error) throw error;

  return mapQuizResult(data);
}

export function getLearningStreak(results: QuizResult[]): number {
  if (results.length === 0) return 0;

  const completedDays = new Set(
    results.map((result) =>
      new Date(result.completedAt).toDateString()
    )
  );

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let cursor: Date;

  if (completedDays.has(today.toDateString())) {
    cursor = new Date(today);
  } else if (completedDays.has(yesterday.toDateString())) {
    cursor = new Date(yesterday);
  } else {
    return 0;
  }

  let streak = 0;

  while (completedDays.has(cursor.toDateString())) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
