"use client";

import { useState, useEffect, Suspense } from "react";
import { useAppUser } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, Loader2 } from "lucide-react";

type Question = {
  question: string;
  options: string[];
  correct: string;
};

function QuizContent() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAppUser();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [done, setDone] = useState(false);
  const [subjectName, setSubjectName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (user && id) fetchData();
  }, [user, id]);

  async function fetchData() {
    const { data } = await supabase
      .from("subjects")
      .select("name, notes")
      .eq("id", id)
      .single();
    if (data) {
      setSubjectName(data.name);
      setNotes(data.notes);
    }
    setLoading(false);
  }

  async function generateQuiz() {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      if (data.error) {
        alert(`Quiz error: ${data.error}`);
        return;
      }
      if (data.questions) {
        setQuestions(data.questions);
        setCurrentIndex(0);
        setScore(0);
        setDone(false);
        setSelected(null);
      }
    } catch (err: any) {
      alert(`Error generating quiz: ${err?.message || err}`);
    } finally {
      setGenerating(false);
    }
  }

  function selectAnswer(option: string) {
    if (selected) return; // prevent changing answer
    setSelected(option);
    if (option === questions[currentIndex].correct) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion() {
    setSelected(null);
    if (currentIndex + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  // ── Loading ──
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-indigo-500 animate-pulse">Loading...</p>
      </div>
    );
  }

  // ── Results ──
  if (done) {
    const pct = score / questions.length;
    const emoji = pct >= 0.8 ? "🏆" : pct >= 0.5 ? "👍" : "📚";
    const msg =
      pct >= 0.8
        ? "Excellent work!"
        : pct >= 0.5
        ? "Good job, keep studying!"
        : "Keep practicing — you'll get there!";

    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-gray-50">
        <div className="text-6xl">{emoji}</div>
        <h2 className="text-2xl font-bold text-gray-900">Quiz Complete!</h2>
        <div className="text-5xl font-extrabold text-indigo-600">
          {score}/{questions.length}
        </div>
        <p className="text-gray-400">{msg}</p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={generateQuiz}
            className="px-5 py-2.5 border rounded-xl text-gray-700 hover:bg-gray-50 transition font-medium cursor-pointer"
          >
            Try Again
          </button>
          <Link href="/dashboard">
            <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition cursor-pointer">
              Dashboard
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Start Screen (no questions yet) ──
  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{subjectName}</h1>
          <p className="text-gray-400">AI will generate 5 quiz questions from your notes</p>
        </div>
        <button
          onClick={generateQuiz}
          disabled={generating}
          className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white text-lg rounded-2xl font-semibold hover:bg-indigo-700 transition disabled:opacity-60 shadow-md cursor-pointer"
        >
          {generating ? (
            <><Loader2 size={18} className="animate-spin" /> Generating Quiz...</>
          ) : (
            "🧠 Start Quiz"
          )}
        </button>
        <Link href="/dashboard">
          <button className="text-gray-400 hover:text-gray-600 text-sm transition cursor-pointer">← Back to Dashboard</button>
        </Link>
      </div>
    );
  }

  const q = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/dashboard">
            <button className="text-gray-400 hover:text-gray-900 transition cursor-pointer">
              <ArrowLeft size={20} />
            </button>
          </Link>
          <div>
            <h1 className="font-bold text-gray-900">{subjectName} — Quiz</h1>
            <p className="text-xs text-gray-400">
              Score: {score}/{currentIndex} &nbsp;·&nbsp; Q{currentIndex + 1} of{" "}
              {questions.length}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-8">
          <div
            className="bg-orange-400 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border mb-4">
          <p className="text-lg font-semibold text-gray-900">{q.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {q.options.map((option) => {
            let cls =
              "border-2 border-gray-100 bg-white hover:bg-gray-50 text-gray-700";
            if (selected) {
              if (option === q.correct) {
                cls = "border-2 border-green-400 bg-green-50 text-green-800";
              } else if (option === selected) {
                cls = "border-2 border-red-400 bg-red-50 text-red-700";
              }
            }
            return (
              <button
                key={option}
                onClick={() => selectAnswer(option)}
                disabled={!!selected}
                className={`w-full text-left px-5 py-4 rounded-xl transition font-medium flex items-center gap-3 text-sm cursor-pointer ${cls}`}
              >
                {selected && option === q.correct && (
                  <CheckCircle className="text-green-500 flex-shrink-0" size={18} />
                )}
                {selected && option === selected && option !== q.correct && (
                  <XCircle className="text-red-400 flex-shrink-0" size={18} />
                )}
                {option}
              </button>
            );
          })}
        </div>

        {/* Next button */}
        {selected && (
          <button
            onClick={nextQuestion}
            className="w-full py-3.5 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition animate-in cursor-pointer"
          >
            {currentIndex + 1 >= questions.length ? "See Results →" : "Next Question →"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-indigo-500 animate-pulse font-medium">Loading quiz...</p>
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
