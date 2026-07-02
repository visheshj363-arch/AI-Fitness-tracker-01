'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { AppShell } from '@/components/layout/AppShell';

export default function WorkoutsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<any>(null);
  const [form, setForm] = useState({ age: '28', weight: '72', height: '176', goal: 'fat loss', equipment: 'dumbbells' });

  const generatePlan = async (event?: FormEvent) => {
    event?.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/workout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
          weight: Number(form.weight),
          height: Number(form.height),
        }),
      });

      if (!response.ok) {
        throw new Error('Workout generation failed.');
      }

      const payload = await response.json();
      setPlan(payload);
    } catch (err: any) {
      setError(err.message || 'Unable to generate workout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
            <h1 className="text-3xl font-semibold">AI Workout Generator</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Create a personalized routine from your profile and available equipment.</p>
            <form onSubmit={generatePlan} className="mt-6 grid gap-3 md:grid-cols-2">
              <input value={form.age} onChange={(e) => setForm((current) => ({ ...current, age: e.target.value }))} placeholder="Age" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <input value={form.weight} onChange={(e) => setForm((current) => ({ ...current, weight: e.target.value }))} placeholder="Weight (kg)" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <input value={form.height} onChange={(e) => setForm((current) => ({ ...current, height: e.target.value }))} placeholder="Height (cm)" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <input value={form.goal} onChange={(e) => setForm((current) => ({ ...current, goal: e.target.value }))} placeholder="Goal" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
              <input value={form.equipment} onChange={(e) => setForm((current) => ({ ...current, equipment: e.target.value }))} placeholder="Equipment" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900 md:col-span-2" />
              <Button type="submit" className="md:col-span-2" disabled={loading}>{loading ? 'Generating...' : 'Generate workout'}</Button>
            </form>
            {error ? <p className="mt-4 text-sm text-rose-500">{error}</p> : null}
          </div>

          <Section title="Your plan" description="A detailed plan tailored to your goals.">
            {plan ? (
              <Card className="space-y-3">
                <h3 className="text-xl font-semibold">{plan.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{plan.summary}</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Duration: {plan.duration || '30 minutes'}</p>
                <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
                  {plan.exercises?.map((item: string) => <li key={item}>{item}</li>)}
                </ul>
              </Card>
            ) : (
              <Card className="text-sm text-slate-600 dark:text-slate-400">No workout generated yet. Fill out the form and generate one.</Card>
            )}
          </Section>
        </div>
      </main>
    </AppShell>
  );
}
