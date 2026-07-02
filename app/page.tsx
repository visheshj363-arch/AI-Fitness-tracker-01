import Link from 'next/link';
import { ArrowRight, Brain, Dumbbell, Sparkles, TrendingUp } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_50%)] text-slate-900 dark:text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-16 lg:px-8">
        <nav className="mb-16 flex items-center justify-between rounded-full border border-slate-200/70 bg-white/70 px-5 py-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <div className="text-lg font-semibold tracking-tight">AI Fitness Coach</div>
          <div className="flex items-center gap-3">
            <Link href="/auth" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
              Sign in
            </Link>
            <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
              Get started <ArrowRight size={16} />
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
              <Sparkles size={16} /> AI-powered coaching for modern lifestyles
            </div>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
              Train smarter with a coach that adapts to you.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
              Generate personalized workouts, plan meals, and monitor progress in one refined experience designed for ambitious people.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 font-medium text-white shadow-lg shadow-sky-600/30 transition hover:bg-sky-700">
                Start free <ArrowRight size={18} />
              </Link>
              <Link href="/coach" className="rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                Meet your AI coach
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-900/5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                  <Dumbbell size={18} />
                </div>
                <h3 className="font-semibold">Adaptive workouts</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Custom plans from your age, goals, height, weight, and equipment.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  <Brain size={18} />
                </div>
                <h3 className="font-semibold">AI nutrition</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Meal plans that fit your macro targets and preferences.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70 sm:col-span-2">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <TrendingUp size={18} />
                </div>
                <h3 className="font-semibold">Progress tracking</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Visual charts, habit streaks, BMI insight, and water tracking in one place.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
