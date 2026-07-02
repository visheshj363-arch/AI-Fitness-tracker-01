import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Fitness Coach',
  description: 'Personalized fitness coaching with AI-generated workouts, meals, and progress tracking.',
  keywords: ['fitness', 'AI coach', 'workouts', 'meal planner', 'health'],
  openGraph: {
    title: 'AI Fitness Coach',
    description: 'Get smart coaching for workouts, meals, and habits.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
