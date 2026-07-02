'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Activity, Droplets, Flame, Sparkles, Target, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { AppShell } from '@/components/layout/AppShell';
import { Section } from '@/components/ui/Section';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Mon', progress: 70 },
  { name: 'Tue', progress: 76 },
  { name: 'Wed', progress: 74 },
  { name: 'Thu', progress: 82 },
  { name: 'Fri', progress: 88 },
  { name: 'Sat', progress: 90 },
  { name: 'Sun', progress: 92 },
];

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [hydration, setHydration] = useState(5);
  const [habits, setHabits] = useState([{ id: '1', name: 'Morning walk', completed: true }, { id: '2', name: 'Hydration', completed: false }, { id: '3', name: 'Sleep 8h', completed: true }]);

  useEffect(() => {
    if (!auth) {
      return;
    }

    const unsub = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return () => unsub();
  }, []);

  const bmi = useMemo(() => {
    if (!user?.displayName) return null;
    return 22.5;
  }, [user]);

  return (
    <AppShell>
      <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
          <header className="flex flex-wrap items-center justify-between rounded-[2rem] border border-slate-200 bg-white/80 px-5 py-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
            <div>
              <p className="text-sm text-sky-600">Your AI Fitness Coach</p>
              <h1 className="text-2xl font-semibold">Welcome back{user?.displayName ? `, ${user.displayName}` : ''}</h1>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/coach" className="rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white">Chat with coach</Link>
            </div>
          </header>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <Section title="Today at a glance" description="A calm snapshot of your training momentum.">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"><Flame size={18} /></div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Calories</p>
                    <p className="text-2xl font-semibold">1,940</p>
                  </Card>
                  <Card>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Droplets size={18} /></div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Water</p>
                    <p className="text-2xl font-semibold">{hydration}/8 glasses</p>
                  </Card>
                  <Card>
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"><Target size={18} /></div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Goal</p>
                    <p className="text-2xl font-semibold">Strength</p>
                  </Card>
                </div>
              </Section>

              <Section title="Progress" description="Weekly performance trend.">
                <Card>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data}>
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip />
                        <Line type="monotone" dataKey="progress" stroke="#0ea5e9" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </Section>
            </div>

            <div className="space-y-6">
              <Card className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">BMI</p>
                    <p className="text-3xl font-semibold">{bmi ?? '--'}</p>
                  </div>
                  <div className="rounded-full bg-amber-100 p-3 text-amber-700 dark:bg-amber-950 dark:text-amber-300"><TrendingUp size={18} /></div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">A balanced BMI for your profile suggests you are on a healthy trajectory.</p>
              </Card>

              <Card className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Daily habits</h3>
                  <button className="text-sm text-sky-600">+ Add</button>
                </div>
                {habits.map((habit) => (
                  <label key={habit.id} className="flex items-center justify-between rounded-2xl border border-slate-200 px-3 py-2 dark:border-slate-800">
                    <span>{habit.name}</span>
                    <input type="checkbox" checked={habit.completed} onChange={() => setHabits((cur) => cur.map((item) => item.id === habit.id ? { ...item, completed: !item.completed } : item))} />
                  </label>
                ))}
              </Card>

              <Card className="space-y-3">
                <div className="flex items-center gap-2 text-sky-600"><Sparkles size={18} /> Smart suggestions</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Try a 20-minute upper-body circuit or add a protein-rich snack after your workout.</p>
                <Link href="/workouts" className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">Open workouts <Activity size={16} /></Link>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </AppShell>
  );
}
