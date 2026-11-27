"use client";

import Link from "next/link";
import {
  BookOpen,
  Zap,
  Brain,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Star,
  Users,
  ShieldCheck,
} from "lucide-react";
import { useAppUser } from "@/lib/auth-client";

export default function Home() {
  const { isSignedIn } = useAppUser();

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* ── Top Announcement Banner ── */}
      <div className="bg-indigo-600 px-4 py-2 text-center text-xs sm:text-sm font-medium text-white flex items-center justify-center gap-2">
        <Sparkles size={15} className="animate-spin text-amber-300" />
        <span>Powered by <strong>Google Gemini 3.5 AI</strong> & <strong>Supabase Cloud</strong></span>
      </div>

      {/* ── Navbar ── */}
      <nav className="flex justify-between items-center px-6 lg:px-12 py-4 bg-white/90 backdrop-blur-md border-b sticky top-0 z-50 shadow-xs">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
            <BookOpen size={22} />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
              StudyBuddy
            </span>
            <span className="block text-[10px] uppercase font-bold tracking-widest text-indigo-500">
              AI Study Suite
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-indigo-200 hover:shadow-indigo-300"
          >
            <span>{isSignedIn ? "Open Dashboard" : "Get Started Free"}</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200/80 px-3.5 py-1.5 rounded-full text-indigo-700 text-xs sm:text-sm font-semibold">
              <Sparkles size={14} className="text-indigo-600" />
              <span>Next-Gen Active Recall & Spaced Repetition</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              Turn Any Lecture Notes Into{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Mastery in Seconds
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl font-normal">
              Paste textbook chapters, slides, or raw class notes. StudyBuddy’s multi-modal AI engine instantly synthesizes <strong>smart flashcards</strong>, <strong>graded quizzes</strong>, and <strong>concise summaries</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base rounded-2xl transition shadow-xl shadow-indigo-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Launch StudyBuddy Free</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-base rounded-2xl transition shadow-sm"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>

            {/* Highlights row */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-500" />
                <span>Zero Subscription Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-500" />
                <span>Instant Flashcard Generation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-emerald-500" />
                <span>Interactive Grading</span>
              </div>
            </div>
          </div>

          {/* Right Realistic Hero Showcase Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                alt="Students studying collaboratively with modern technology"
                className="w-full h-[460px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

              {/* Floating Glassmorphic Badges */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg animate-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">AI Active Recall Engine</h4>
                    <p className="text-xs text-slate-500">10 Flashcards & 5 Quiz Questions generated from notes</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full bg-emerald-500/90 text-white text-xs font-bold backdrop-blur flex items-center gap-1.5 shadow-md">
                <ShieldCheck size={14} />
                <span>Verified AI Output</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white border-y border-slate-200/80 py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-indigo-600">10x</div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Faster Exam Prep</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-purple-600">1,500+</div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Daily AI Requests Free</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-600">94%</div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Concept Retention Rate</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-amber-500">100%</div>
            <div className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">Free for Students</div>
          </div>
        </div>
      </section>

      {/* ── Visual Features Grid with Realistic Photography ── */}
      <section id="features" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-extrabold text-indigo-600 mb-2">
            Engineered for High-Performance Learning
          </h2>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Everything you need to conquer difficult exams
          </h3>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Stop passively highlighting textbook pages. Switch to cognitive-science-backed study workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="h-56 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop"
                alt="Student studying with flashcards and notes in modern study area"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                Active Recall
              </div>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-2.5">
                  Automated Smart Flashcards
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Our Gemini LLM reads complex formulas, definitions, and code blocks, translating them into crisp, interactive question-and-answer decks.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-indigo-600 text-sm font-semibold">
                <Brain size={16} />
                <span>Instant Q&A Extraction</span>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="h-56 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop"
                alt="Student taking online quiz test with instant feedback"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                Adaptive Testing
              </div>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-2.5">
                  Multiple-Choice Quizzes
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Test your real comprehension under exam simulation conditions. Generates challenging distractors with instant answer validation.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-purple-600 text-sm font-semibold">
                <Trophy size={16} />
                <span>Live Feedback & Scoring</span>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
            <div className="h-56 overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop"
                alt="Library textbooks and organized study workspace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                Executive Synthesis
              </div>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-2.5">
                  High-Yield Summaries
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Converts 20-page chapters into concise, bulleted high-yield cheat sheets so you can review core concepts 30 minutes before your exam.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                <CheckCircle2 size={16} />
                <span>Bulletpoint Cheat Sheets</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works (Step-by-Step) ── */}
      <section className="bg-slate-100/70 border-y border-slate-200 py-24 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-widest font-extrabold text-indigo-600 mb-2">
              Simple 3-Step Flow
            </h2>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              From raw notes to exam readiness
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 font-black text-xl flex items-center justify-center mb-6">
                1
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Paste or Type Notes</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Add your lecture notes, textbook passages, or key syllabus bullet points under any subject topic.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 font-black text-xl flex items-center justify-center mb-6">
                2
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">AI Synthesizes Deck</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Gemini AI parses definitions, equations, and facts into structured JSON records saved in Supabase.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 font-black text-xl flex items-center justify-center mb-6">
                3
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Practice & Retain</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Flip flashcards, score quizzes, and track your mastery rating from Hard to Easy with instant feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Student Testimonials / Social Proof ── */}
      <section className="py-24 px-6 lg:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="flex justify-center items-center gap-1 text-amber-400 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            Loved by university students worldwide
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <p className="text-slate-600 text-sm italic mb-6">
              "StudyBuddy cut my revision time for Operating Systems in half. The flashcards caught key concepts my classmates missed on midterms."
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                alt="Student portrait"
                className="w-11 h-11 rounded-full object-cover border-2 border-indigo-200"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">Aarav Patel</div>
                <div className="text-xs text-slate-500">CS Undergrad · Semester 3</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <p className="text-slate-600 text-sm italic mb-6">
              "The quiz mode with instant scoring gives me the confidence I need before taking college exams. The UI is super fast and clean."
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                alt="Student portrait"
                className="w-11 h-11 rounded-full object-cover border-2 border-purple-200"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">Ethan Chen</div>
                <div className="text-xs text-slate-500">Engineering Student</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <p className="text-slate-600 text-sm italic mb-6">
              "Being able to turn pages of lecture notes into 10 key flashcards and a concise bullet summary with 1 click is incredible."
            </p>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop"
                alt="Student portrait"
                className="w-11 h-11 rounded-full object-cover border-2 border-emerald-200"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">Sarah Jenkins</div>
                <div className="text-xs text-slate-500">Pre-Med Student</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA Banner ── */}
      <section className="px-6 lg:px-12 pb-20">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-purple-700 p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <GraduationCap size={48} className="mx-auto text-indigo-200 animate-bounce" />
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Ready to Upgrade Your Study Game?
            </h2>
            <p className="text-indigo-100 text-base sm:text-lg">
              Start building your personalized AI flashcards and quizzes right now. No credit card required.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-9 py-4 bg-white text-indigo-700 font-bold text-base rounded-2xl hover:bg-indigo-50 transition shadow-lg cursor-pointer"
              >
                <span>Launch Your Dashboard</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-10 px-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <BookOpen size={16} className="text-indigo-600" />
            <span>StudyBuddy AI</span>
          </div>
          <p>© {new Date().getFullYear()} StudyBuddy. Built for academic excellence & MS portfolio showcase.</p>
          <div className="flex gap-4 text-slate-400">
            <span>Next.js 16</span>
            <span>•</span>
            <span>Gemini 3.5 AI</span>
            <span>•</span>
            <span>Supabase</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
