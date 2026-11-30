
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { saveQuizResult } from "@/lib/learning-progress";

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

const quizQuestions: Record<string, Question[]> = {
  mathematics: [
    {
      question: "What is 25 + 17?",
      options: ["32", "42", "45", "52"],
      answer: 1,
      explanation:
        "25 + 17 = 42. You can calculate this by adding 20 + 10 and then 5 + 7.",
    },
    {
      question: "What is the place value of 5 in 352?",
      options: ["5", "50", "500", "5,000"],
      answer: 1,
      explanation: "The digit 5 is in the tens place, so its value is 50.",
    },
    {
      question: "What is 8 × 6?",
      options: ["42", "46", "48", "56"],
      answer: 2,
      explanation: "8 multiplied by 6 equals 48.",
    },
    {
      question: "What is 100 - 35?",
      options: ["55", "65", "75", "85"],
      answer: 1,
      explanation: "100 - 35 = 65.",
    },
    {
      question: "Which number is the largest?",
      options: ["245", "254", "425", "452"],
      answer: 3,
      explanation:
        "452 is the largest number because it has 4 hundreds and 5 tens.",
    },
  ],

  science: [
    {
      question: "Which of these is a living thing?",
      options: ["Rock", "Water", "Tree", "Air"],
      answer: 2,
      explanation:
        "A tree is a living organism because it grows, needs nutrients, and reproduces.",
    },
    {
      question: "Which organ pumps blood throughout the body?",
      options: ["Brain", "Heart", "Lungs", "Stomach"],
      answer: 1,
      explanation: "The heart pumps blood throughout the body.",
    },
    {
      question: "What is the main source of energy for Earth?",
      options: ["The Moon", "The Sun", "The Ocean", "The Wind"],
      answer: 1,
      explanation: "The Sun provides light and heat energy to Earth.",
    },
    {
      question: "What do plants absorb from the atmosphere?",
      options: ["Oxygen", "Carbon dioxide", "Helium", "Hydrogen"],
      answer: 1,
      explanation: "Plants absorb carbon dioxide during photosynthesis.",
    },
    {
      question: "Which state of matter has a fixed shape?",
      options: ["Liquid", "Gas", "Solid", "Vapor"],
      answer: 2,
      explanation: "A solid has a fixed shape and volume.",
    },
  ],

  indonesian: [
    {
      question: "What is the main idea of a paragraph called?",
      options: ["Main idea", "Punctuation", "Title", "Dialogue"],
      answer: 0,
      explanation:
        "The main idea is the central point or message of a paragraph.",
    },
    {
      question: "Which of these is a question mark?",
      options: [".", ",", "?", "!"],
      answer: 2,
      explanation: "A question mark (?) is used at the end of a question.",
    },
    {
      question: "Which word is a noun?",
      options: ["Run", "Beautiful", "School", "Quickly"],
      answer: 2,
      explanation:
        "A noun names a person, place, thing, or idea. School is a place.",
    },
    {
      question: "What is a synonym?",
      options: [
        "A word with a similar meaning",
        "A word with opposite meaning",
        "A punctuation mark",
        "A sentence",
      ],
      answer: 0,
      explanation: "Synonyms are words that have similar meanings.",
    },
    {
      question: "Which sentence uses correct punctuation?",
      options: [
        "Where are you.",
        "Where are you?",
        "Where are you!",
        "Where are you,",
      ],
      answer: 1,
      explanation: "A question should end with a question mark.",
    },
  ],

  english: [
    {
      question: "What is the plural form of 'child'?",
      options: ["Childs", "Childes", "Children", "Childrens"],
      answer: 2,
      explanation: "The plural form of child is children.",
    },
    {
      question: "Which word is a color?",
      options: ["Table", "Blue", "Run", "Happy"],
      answer: 1,
      explanation: "Blue is a color.",
    },
    {
      question: "Choose the correct sentence.",
      options: [
        "She are happy.",
        "She am happy.",
        "She is happy.",
        "She be happy.",
      ],
      answer: 2,
      explanation: "We use 'is' with he, she, and it.",
    },
    {
      question: "What is the opposite of 'big'?",
      options: ["Large", "Huge", "Small", "Tall"],
      answer: 2,
      explanation: "Small is the opposite of big.",
    },
    {
      question: "Which word is a greeting?",
      options: ["Good morning", "Good night", "Goodbye", "Thank you"],
      answer: 0,
      explanation: "Good morning is a common greeting.",
    },
  ],

  "social-studies": [
    {
      question: "What is the capital city of Indonesia?",
      options: ["Bandung", "Surabaya", "Jakarta", "Medan"],
      answer: 2,
      explanation:
        "Jakarta is the capital city commonly taught in this sample quiz.",
    },
    {
      question: "What do we call a drawing of an area from above?",
      options: ["Map", "Story", "Poem", "Calendar"],
      answer: 0,
      explanation:
        "A map represents an area and helps us understand locations.",
    },
    {
      question: "Which is an example of cultural diversity?",
      options: [
        "One language only",
        "Different traditional dances",
        "One type of food",
        "One kind of clothing",
      ],
      answer: 1,
      explanation:
        "Different traditional dances represent cultural diversity.",
    },
    {
      question: "What is a community?",
      options: [
        "A group of people living or working together",
        "A single building",
        "A type of animal",
        "A mountain",
      ],
      answer: 0,
      explanation:
        "A community is a group of people connected by where they live or shared activities.",
    },
    {
      question: "Which activity helps protect the environment?",
      options: [
        "Throwing rubbish into rivers",
        "Cutting all trees",
        "Recycling waste",
        "Burning plastic",
      ],
      answer: 2,
      explanation:
        "Recycling helps reduce waste and protect the environment.",
    },
  ],

  arts: [
    {
      question:
        "Which of these are primary colors in traditional painting?",
      options: [
        "Green, orange, purple",
        "Red, yellow, blue",
        "Black, white, grey",
        "Pink, brown, grey",
      ],
      answer: 1,
      explanation:
        "Red, yellow, and blue are traditionally taught as primary colors in painting.",
    },
    {
      question: "What tool is commonly used for drawing?",
      options: ["Spoon", "Pencil", "Plate", "Bottle"],
      answer: 1,
      explanation:
        "A pencil is commonly used to draw lines and sketches.",
    },
    {
      question: "What do we call the speed of music?",
      options: ["Tempo", "Color", "Shape", "Texture"],
      answer: 0,
      explanation: "Tempo describes how fast or slow music is played.",
    },
    {
      question: "Which color is made by mixing red and yellow?",
      options: ["Green", "Purple", "Orange", "Blue"],
      answer: 2,
      explanation: "Mixing red and yellow creates orange.",
    },
    {
      question: "Which activity is a form of visual art?",
      options: ["Singing", "Drawing", "Running", "Swimming"],
      answer: 1,
      explanation: "Drawing is a form of visual art.",
    },
  ],
};

const subjectNames: Record<string, string> = {
  mathematics: "Mathematics",
  science: "Science",
  indonesian: "Indonesian Language",
  english: "English",
  "social-studies": "Social Studies",
  arts: "Arts & Creativity",
  "arts-creativity": "Arts & Creativity",
};

function formatTitle(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function QuizContent() {
  const params = useParams<{ slug: string; chapter: string }>();
  const searchParams = useSearchParams();

  const slug = params.slug;
  const chapter = params.chapter;
  const grade = searchParams.get("grade") || "4";

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [savingResult, setSavingResult] = useState(false);
  const [saveError, setSaveError] = useState("");

  const questions =
    quizQuestions[slug] ||
    quizQuestions[slug === "arts-creativity" ? "arts" : "mathematics"];

  const subjectName = subjectNames[slug] || "Learning";
  const question = questions[currentQuestion];

  const score = answers.reduce(
    (total, answer, index) =>
      total + (answer === questions[index]?.answer ? 1 : 0),
    0
  );

  const percentage = Math.round((score / questions.length) * 100);
  const xpEarned = score * 10 + 5;

  function handleAnswer(index: number) {
    if (selectedAnswer !== null || savingResult) return;

    setSelectedAnswer(index);

    setAnswers((previous) => {
      const updated = [...previous];
      updated[currentQuestion] = index;
      return updated;
    });
  }

  async function handleNext() {
    if (selectedAnswer === null || savingResult) return;

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
      return;
    }

    setSavingResult(true);
    setSaveError("");

    try {
      await saveQuizResult({
        subjectSlug: slug,
        subjectName,
        chapterSlug: chapter,
        chapterName: formatTitle(chapter),
        grade,
        score,
        totalQuestions: questions.length,
        percentage,
        xpEarned,
        answers,
        durationSeconds: 0,
      });

      setFinished(true);
    } catch (error) {
      console.error("Unable to save quiz result:", error);

      setSaveError(
        "Your quiz result could not be saved. Please try again."
      );
    } finally {
      setSavingResult(false);
    }
  }

  function handleRestart() {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setFinished(false);
    setSavingResult(false);
    setSaveError("");
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="text-2xl font-black text-indigo-700"
            aria-label="EduAble home"
          >
            Edu<span className="text-purple-600">Able</span>
          </Link>

          <Link
            href={`/subjects/${slug}/${chapter}?grade=${grade}`}
            className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
          >
            ← Back to Lesson
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-10 md:px-8">
        {!finished ? (
          <>
            <div className="mb-8 text-center">
              <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                {subjectName} · Grade {grade}
              </span>

              <h1 className="mt-5 text-3xl font-black md:text-4xl">
                Knowledge Check
              </h1>

              <p className="mt-2 text-slate-500">
                Take your time. You can do it!
              </p>
            </div>

            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                <span className="text-slate-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>

                <span className="text-indigo-600">
                  {Math.round(
                    ((currentQuestion +
                      (selectedAnswer !== null ? 1 : 0)) /
                      questions.length) *
                      100
                  )}
                  %
                </span>
              </div>

              <div
                className="h-3 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Quiz progress"
                aria-valuenow={
                  currentQuestion + (selectedAnswer !== null ? 1 : 0)
                }
                aria-valuemin={0}
                aria-valuemax={questions.length}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all"
                  style={{
                    width: `${
                      ((currentQuestion +
                        (selectedAnswer !== null ? 1 : 0)) /
                        questions.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-indigo-600">
                Question {currentQuestion + 1}
              </p>

              <h2 className="mb-7 text-xl font-black leading-relaxed md:text-2xl">
                {question.question}
              </h2>

              <div className="space-y-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = question.answer === index;
                  const showResult = selectedAnswer !== null;

                  let optionStyle =
                    "border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50";

                  if (showResult && isCorrect) {
                    optionStyle =
                      "border-emerald-500 bg-emerald-50 text-emerald-800";
                  } else if (showResult && isSelected && !isCorrect) {
                    optionStyle =
                      "border-red-400 bg-red-50 text-red-800";
                  }

                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null || savingResult}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-default ${optionStyle}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-black text-slate-600">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="flex-1 font-semibold">
                        {option}
                      </span>

                      {showResult && isCorrect && (
                        <span className="text-sm font-bold text-emerald-700">
                          ✓ Correct
                        </span>
                      )}

                      {showResult && isSelected && !isCorrect && (
                        <span className="text-sm font-bold text-red-700">
                          ✕ Incorrect
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div
                  className={`mt-6 rounded-xl p-5 ${
                    selectedAnswer === question.answer
                      ? "bg-emerald-50 text-emerald-900"
                      : "bg-amber-50 text-amber-900"
                  }`}
                  aria-live="polite"
                >
                  <p className="font-bold">
                    {selectedAnswer === question.answer
                      ? "🎉 Excellent! That's correct!"
                      : "💡 Good try! Let's learn from it."}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              )}

              {saveError && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700"
                >
                  {saveError}
                </p>
              )}

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedAnswer === null || savingResult}
                  className="rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {savingResult
                    ? "Saving Result..."
                    : currentQuestion === questions.length - 1
                      ? "See My Results →"
                      : "Next Question →"}
                </button>
              </div>
            </section>

            <p className="mt-6 text-center text-sm text-slate-400">
              Remember: learning is a journey, not a race.
            </p>
          </>
        ) : (
          <section className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm md:p-10">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-yellow-100 text-5xl">
              {percentage >= 80
                ? "🏆"
                : percentage >= 60
                  ? "🌟"
                  : "💪"}
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-indigo-600">
              Quiz Completed
            </p>

            <h1 className="mt-2 text-3xl font-black">
              {percentage >= 80
                ? "Amazing Work!"
                : percentage >= 60
                  ? "Great Effort!"
                  : "Keep Practicing!"}
            </h1>

            <p className="mt-3 text-slate-500">
              You have completed the{" "}
              {chapter ? formatTitle(chapter) : "lesson"} quiz.
            </p>

            <div className="my-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-7">
              <p className="text-sm font-semibold text-slate-500">
                Your Score
              </p>

              <p className="mt-2 text-6xl font-black text-indigo-700">
                {percentage}%
              </p>

              <p className="mt-3 font-semibold text-slate-600">
                {score} out of {questions.length} correct answers
              </p>

              <p className="mt-3 font-bold text-amber-600">
                ⭐ +{xpEarned} XP earned
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-50 p-4">
                <p className="text-2xl font-black text-emerald-700">
                  {score}
                </p>

                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  Correct Answers
                </p>
              </div>

              <div className="rounded-xl bg-rose-50 p-4">
                <p className="text-2xl font-black text-rose-700">
                  {questions.length - score}
                </p>

                <p className="mt-1 text-xs font-semibold text-rose-700">
                  Incorrect Answers
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
              >
                ↻ Try Again
              </button>

              <Link
                href={`/subjects/${slug}/${chapter}?grade=${grade}`}
                className="rounded-xl border border-slate-200 px-6 py-3 font-bold text-slate-600 transition hover:bg-slate-50"
              >
                Back to Lesson
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 p-8">
          <p className="text-sm font-medium text-slate-500">
            Loading quiz...
          </p>
        </main>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
