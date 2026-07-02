import type { ReactNode } from 'react';
import Link from 'next/link';
import { Activity, Brain, Home, Sparkles, Utensils } from 'lucide-react';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/workouts', label: 'Workouts', icon: Activity },
  { href: '/meals', label: 'Meals', icon: Utensils },
  { href: '/coach', label: 'Coach', icon: Brain },
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <nav className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 text-white"><Sparkles size={16} /></span>
            AI Fitness Coach
          </Link>
          <div className="flex items-center gap-2">
            {links.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className="rounded-full px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2"><Icon size={16} />{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}
