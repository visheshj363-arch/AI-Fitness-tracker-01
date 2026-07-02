'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { AppShell } from '@/components/layout/AppShell';

export default function MealsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<any>(null);
  const [goal, setGoal] = useState('fat loss');

  const generatePlan = async (event?: FormEvent) => {
    event?.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/meal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal }),
      });

      if (!response.ok) {
        throw new Error('Meal generation failed.');
      }

      const payload = await response.json();
      setPlan(payload);
    } catch (err: any) {
      setError(err.message || 'Unable to generate meal plan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
            <h1 className="text-3xl font-semibold">AI Meal Planner</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Generate a meal plan aligned with your nutrition goals.</p>
            <form onSubmit={generatePlan} className="mt-6 flex flex-col gap-3 md:flex-row">
              <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Goal (e.g. muscle gain)" className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <Button type="submit" disabled={loading}>{loading ? 'Planning...' : 'Generate meal plan'}</Button>
            </form>
            {error ? <p className="mt-4 text-sm text-rose-500">{error}</p> : null}
          </div>

          <Section title="Your meal plan" description="A simple plan you can follow today.">
            {plan ? (
              <Card className="space-y-3">
                <h3 className="text-xl font-semibold">{plan.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{plan.summary}</p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
                  {plan.meals?.map((item: string) => <li key={item}>{item}</li>)}
                </ul>
              </Card>
            ) : (
              <Card className="text-sm text-slate-600 dark:text-slate-400">No meal plan generated yet.</Card>
            )}
          </Section>
        </div>
      </main>
    </AppShell>
  );
}
