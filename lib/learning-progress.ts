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
};

export type LearningProgress = {
  results: QuizResult[];
  totalXp: number;
};

const STORAGE_KEY = "eduable-learning-progress";

const emptyProgress: LearningProgress = { results: [], totalXp: 0 };

export function getLearningProgress(): LearningProgress {
  if (typeof window === "undefined") return emptyProgress;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyProgress;

    const data = parsed as Partial<LearningProgress>;
    return {
      results: Array.isArray(data.results) ? data.results : [],
      totalXp: typeof data.totalXp === "number" ? data.totalXp : 0,
    };
  } catch {
    return emptyProgress;
  }
}

export function saveQuizResult(
  result: Omit<QuizResult, "id" | "completedAt">
): QuizResult {
  const current = getLearningProgress();
  const completedResult: QuizResult = {
    ...result,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    completedAt: new Date().toISOString(),
  };

  const updated: LearningProgress = {
    results: [completedResult, ...current.results].slice(0, 100),
    totalXp: current.totalXp + result.xpEarned,
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return completedResult;
}

export function getLearningStreak(results: QuizResult[]): number {
  if (results.length === 0) return 0;

  const completedDays = new Set(
    results.map((result) => new Date(result.completedAt).toLocaleDateString("en-CA"))
  );

  const today = new Date();
  const todayKey = today.toLocaleDateString("en-CA");
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toLocaleDateString("en-CA");

  if (!completedDays.has(todayKey) && !completedDays.has(yesterdayKey)) return 0;

  let streak = 0;
  const cursor = new Date(today);
  if (!completedDays.has(todayKey)) cursor.setDate(cursor.getDate() - 1);

  while (completedDays.has(cursor.toLocaleDateString("en-CA"))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
