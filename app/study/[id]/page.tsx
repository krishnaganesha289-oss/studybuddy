"use client";

import { useState, useEffect, Suspense } from "react";
import { useAppUser } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

type Flashcard = {
  id: string;
  question: string;
  answer: string;
  difficulty: string;
};

function StudyContent() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAppUser();
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [done, setDone] = useState(false);
  const [subjectName, setSubjectName] = useState("");

  useEffect(() => {
    if (user && id) fetchData();
  }, [user, id]);

  async function fetchData() {
    const [{ data: subject }, { data: flashcards }] = await Promise.all([
      supabase.from("subjects").select("name").eq("id", id).single(),
      supabase.from("flashcards").select("*").eq("subject_id", id).order("created_at"),
    ]);
    if (subject) setSubjectName(subject.name);
    if (flashcards) setCards(flashcards);
    setLoading(false);
  }

  async function handleDifficulty(difficulty: "easy" | "okay" | "hard") {
    // Save difficulty rating to Supabase
    await supabase
      .from("flashcards")
      .update({ difficulty })
      .eq("id", cards[currentIndex].id);

    setFlipped(false);
    setTimeout(() => {
      if (currentIndex + 1 >= cards.length) {
        setDone(true);
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    }, 150);
  }

  // ── Loading ──
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-indigo-500 animate-pulse font-medium">Loading flashcards...</p>
      </div>
    );
  }

  // ── No cards yet ──
  if (cards.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-gray-50 px-4">
        <p className="text-gray-500 text-center">
          No flashcards yet for this subject.
          <br />
          Go to the dashboard and click <strong>"Make Flashcards"</strong> first!
        </p>
        <Link href="/dashboard">
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition cursor-pointer">
            ← Dashboard
          </button>
        </Link>
      </div>
    );
  }

  // ── Session Complete ──
  if (done) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-gray-50">
        <div className="text-6xl">🎉</div>
        <h2 className="text-2xl font-bold text-gray-900">Session Complete!</h2>
        <p className="text-gray-400">You studied {cards.length} cards</p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => { setCurrentIndex(0); setDone(false); setFlipped(false); }}
            className="flex items-center gap-2 px-5 py-2.5 border rounded-xl text-gray-700 hover:bg-gray-50 transition font-medium cursor-pointer"
          >
            <RotateCcw size={15} /> Study Again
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

  const card = cards[currentIndex];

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
            <h1 className="font-bold text-gray-900">{subjectName}</h1>
            <p className="text-xs text-gray-400">
              Card {currentIndex + 1} of {cards.length}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-8">
          <div
            className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
          />
        </div>

        {/* Flashcard */}
        <div
          className="cursor-pointer select-none"
          onClick={() => setFlipped(!flipped)}
        >
          <div
            className={`bg-white rounded-3xl shadow-md border-2 p-10 min-h-[280px] flex flex-col items-center justify-center text-center transition-all duration-300 ${
              flipped
                ? "border-indigo-300 bg-indigo-50/60"
                : "border-transparent hover:border-gray-100"
            }`}
          >
            {!flipped ? (
              <>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-5">
                  Question
                </span>
                <p className="text-xl font-semibold text-gray-900 leading-relaxed">
                  {card.question}
                </p>
                <p className="text-xs text-gray-300 mt-7">Tap to reveal answer</p>
              </>
            ) : (
              <div className="animate-in">
                <span className="text-xs font-bold text-green-500 uppercase tracking-widest block mb-5">
                  Answer
                </span>
                <p className="text-xl font-semibold text-gray-900 leading-relaxed">
                  {card.answer}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Difficulty Buttons — shown after flip */}
        {flipped && (
          <div className="flex gap-3 mt-6 animate-in">
            <button
              onClick={() => handleDifficulty("hard")}
              className="flex-1 py-3.5 bg-red-50 text-red-600 rounded-2xl font-semibold hover:bg-red-100 transition text-sm cursor-pointer"
            >
              😕 Hard
            </button>
            <button
              onClick={() => handleDifficulty("okay")}
              className="flex-1 py-3.5 bg-yellow-50 text-yellow-600 rounded-2xl font-semibold hover:bg-yellow-100 transition text-sm cursor-pointer"
            >
              😐 Okay
            </button>
            <button
              onClick={() => handleDifficulty("easy")}
              className="flex-1 py-3.5 bg-green-50 text-green-600 rounded-2xl font-semibold hover:bg-green-100 transition text-sm cursor-pointer"
            >
              😊 Easy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StudyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-indigo-500 animate-pulse font-medium">Loading...</p>
        </div>
      }
    >
      <StudyContent />
    </Suspense>
  );
}
