"use client";

import { useState, useEffect } from "react";
import { useAppUser, AppUserButton } from "@/lib/auth-client";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Brain,
  Zap,
  FileText,
  Trash2,
  X,
  Loader2,
  BookMarked,
  Sparkles,
  GraduationCap,
  Calendar,
} from "lucide-react";

type Subject = {
  id: string;
  name: string;
  notes: string;
  created_at: string;
};

export default function Dashboard() {
  const { user } = useAppUser();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [creating, setCreating] = useState(false);
  const [generating, setGenerating] = useState<string | null>(null);
  const [summary, setSummary] = useState<{ id: string; text: string } | null>(null);

  useEffect(() => {
    if (user) fetchSubjects();
  }, [user]);

  async function fetchSubjects() {
    const { data } = await supabase
      .from("subjects")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false });
    if (data) setSubjects(data);
  }

  async function createSubject() {
    if (!name.trim() || !notes.trim()) return;
    setCreating(true);
    try {
      const { data, error } = await supabase
        .from("subjects")
        .insert({ name, notes, user_id: user?.id })
        .select()
        .single();
      if (error) {
        console.error("Error creating subject:", error);
        alert(`Error saving subject: ${error.message}`);
      } else if (data) {
        setSubjects([data, ...subjects]);
        setShowModal(false);
        setName("");
        setNotes("");
      }
    } catch (err: any) {
      console.error("Unexpected error:", err);
      alert(`Failed to create subject: ${err.message || err}`);
    } finally {
      setCreating(false);
    }
  }

  async function generateFlashcards(subject: Subject) {
    setGenerating(subject.id + "-flash");
    try {
      // Delete old flashcards first
      await supabase.from("flashcards").delete().eq("subject_id", subject.id);

      const res = await fetch("/api/generate-flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: subject.notes }),
      });
      const data = await res.json();

      if (data.error) {
        alert(`Failed to generate flashcards: ${data.error}`);
        return;
      }

      if (data.flashcards && data.flashcards.length > 0) {
        const rows = data.flashcards.map((fc: { question: string; answer: string }) => ({
          subject_id: subject.id,
          user_id: user?.id,
          question: fc.question,
          answer: fc.answer,
          difficulty: "new",
        }));
        const { error: insertErr } = await supabase.from("flashcards").insert(rows);
        if (insertErr) {
          alert(`Error saving flashcards to database: ${insertErr.message}`);
        } else {
          alert(`✨ Successfully generated ${data.flashcards.length} flashcards! Click "Study" to test yourself.`);
        }
      }
    } catch (err: any) {
      console.error(err);
      alert(`Error: ${err?.message || err}`);
    } finally {
      setGenerating(null);
    }
  }

  async function generateSummary(subject: Subject) {
    setGenerating(subject.id + "-sum");
    try {
      const res = await fetch("/api/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: subject.notes }),
      });
      const data = await res.json();
      if (data.error) {
        alert(`Summary error: ${data.error}`);
      } else if (data.summary) {
        setSummary({ id: subject.id, text: data.summary });
      }
    } catch (err: any) {
      console.error(err);
      alert(`Error generating summary: ${err?.message || err}`);
    } finally {
      setGenerating(null);
    }
  }

  async function deleteSubject(id: string) {
    if (!confirm("Delete this subject and all its data?")) return;
    await supabase.from("subjects").delete().eq("id", id);
    setSubjects(subjects.filter((s) => s.id !== id));
    if (summary?.id === id) setSummary(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* ── Navbar ── */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 lg:px-12 py-3.5 flex justify-between items-center sticky top-0 z-40 shadow-xs">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-sm">
            <BookOpen size={20} />
          </div>
          <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
            StudyBuddy
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600 hidden sm:block">
            Hi, {user?.firstName}! 👋
          </span>
          <AppUserButton />
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* ── Welcome Banner with Ambient Styling ── */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-7 sm:p-9 mb-10 shadow-xl border border-indigo-700/30">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-semibold text-indigo-200">
                <Sparkles size={13} className="text-amber-300" />
                <span>AI-Assisted Study Workspace</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Welcome back, {user?.firstName || "Student"}! 🎓
              </h1>
              <p className="text-sm text-indigo-200 max-w-xl">
                Ready to review? Create or select a subject below to generate flashcards, take adaptive quizzes, and synthesize lecture notes.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl transition font-bold text-sm shadow-lg shadow-indigo-950/50 cursor-pointer"
              >
                <Plus size={18} /> New Subject
              </button>
            </div>
          </div>

          {/* Decorative background glow */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* ── Summary Panel ── */}
        {summary && (
          <div className="bg-white border border-indigo-200 rounded-3xl p-6 sm:p-7 mb-8 shadow-md animate-in relative overflow-hidden">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
                <BookMarked className="text-indigo-600" size={20} /> AI Synthesis Summary
              </h3>
              <button
                onClick={() => setSummary(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer p-1 rounded-lg hover:bg-slate-100 transition"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-100 font-normal">
              {summary.text}
            </p>
          </div>
        )}

        {/* ── Subjects Section Title ── */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Your Subjects</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              {subjects.length} active subject{subjects.length === 1 ? "" : "s"} ready for active recall
            </p>
          </div>
        </div>

        {/* ── Empty State ── */}
        {subjects.length === 0 ? (
          <div className="text-center py-20 px-6 bg-white rounded-3xl border border-dashed border-slate-300 shadow-xs max-w-lg mx-auto">
            <img
              src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=400&auto=format&fit=crop"
              alt="Notebook and books on desk"
              className="w-40 h-32 object-cover rounded-2xl mx-auto mb-6 shadow-md"
            />
            <h3 className="text-lg font-bold text-slate-900 mb-1">No subjects created yet</h3>
            <p className="text-slate-500 text-sm max-w-xs mx-auto mb-6">
              Add your lecture notes, textbook chapters, or formulas to start learning with AI.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm transition shadow-sm cursor-pointer"
            >
              <Plus size={16} /> Create First Subject
            </button>
          </div>
        ) : (
          /* ── Subjects Grid ── */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-start gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                        <GraduationCap size={18} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                        {subject.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => deleteSubject(subject.id)}
                      className="text-slate-300 hover:text-rose-500 transition p-1 cursor-pointer rounded-lg hover:bg-slate-50"
                      title="Delete Subject"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 mb-6 line-clamp-3 leading-relaxed bg-slate-50/80 p-3 rounded-xl border border-slate-100">
                    {subject.notes}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100">
                  {/* Generate Flashcards */}
                  <button
                    onClick={() => generateFlashcards(subject)}
                    disabled={generating !== null}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-bold hover:bg-indigo-100 transition disabled:opacity-40 cursor-pointer"
                  >
                    {generating === subject.id + "-flash" ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Zap size={13} />
                    )}
                    {generating === subject.id + "-flash"
                      ? "Generating..."
                      : "Make Flashcards"}
                  </button>

                  {/* Study */}
                  <Link href={`/study/${subject.id}`}>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold hover:bg-emerald-100 transition cursor-pointer">
                      <Brain size={13} /> Study
                    </button>
                  </Link>

                  {/* Quiz */}
                  <Link href={`/quiz/${subject.id}`}>
                    <button className="flex items-center gap-1.5 px-3.5 py-2 bg-purple-50 text-purple-700 rounded-xl text-xs font-bold hover:bg-purple-100 transition cursor-pointer">
                      <FileText size={13} /> Quiz
                    </button>
                  </Link>

                  {/* Summary */}
                  <button
                    onClick={() => generateSummary(subject)}
                    disabled={generating !== null}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-bold hover:bg-amber-100 transition disabled:opacity-40 cursor-pointer"
                  >
                    {generating === subject.id + "-sum" ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <BookMarked size={13} />
                    )}
                    {generating === subject.id + "-sum" ? "Summarizing..." : "Summary"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── New Subject Modal ── */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-7 w-full max-w-lg shadow-2xl animate-in border border-slate-100">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <BookOpen size={18} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">New Subject</h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Subject Title
              </label>
              <input
                type="text"
                placeholder="e.g. Distributed Systems, Organic Chemistry, Macroeconomics"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-medium"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Your Notes or Syllabus Content
              </label>
              <textarea
                placeholder="Paste your lecture notes, key formulas, or definitions here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={7}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none font-normal"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={createSubject}
                disabled={creating || !name.trim() || !notes.trim()}
                className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition disabled:opacity-50 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-indigo-200"
              >
                {creating ? (
                  <><Loader2 size={15} className="animate-spin" /> Creating...</>
                ) : (
                  "Create Subject"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
