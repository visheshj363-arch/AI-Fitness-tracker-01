'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AppShell } from '@/components/layout/AppShell';

export default function CoachPage() {
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<string[]>(['Coach: How can I help you today?']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);
    setError('');
    setHistory((prev) => [...prev, `You: ${message}`]);

    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        throw new Error('Unable to contact your coach.');
      }

      const payload = await response.json();
      setHistory((prev) => [...prev, `Coach: ${payload.reply}`]);
      setMessage('');
    } catch (err: any) {
      setError(err.message || 'Unable to reach the coach.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
            <h1 className="text-3xl font-semibold">AI Chat Coach</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Ask for guidance, motivation, or adjustments to your routine.</p>
          </div>

          <Card className="space-y-3">
            <div className="max-h-[360px] space-y-2 overflow-y-auto">
              {history.map((entry, index) => <div key={`${entry}-${index}`} className="rounded-2xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-800">{entry}</div>)}
            </div>
            {error ? <p className="text-sm text-rose-500">{error}</p> : null}
            <div className="flex gap-3">
              <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask your coach..." className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
              <Button onClick={sendMessage} disabled={loading}>{loading ? 'Thinking...' : 'Send'}</Button>
            </div>
          </Card>
        </div>
      </main>
    </AppShell>
  );
}
