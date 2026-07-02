'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = async () => {
    if (!auth) {
      setMessage('Firebase is not configured yet.');
      return;
    }

    setLoading(true);
    setMessage('');
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setMessage('Authentication successful.');
      router.push('/dashboard');
    } catch (error: any) {
      setMessage(error.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (!auth) {
      setMessage('Firebase is not configured yet.');
      return;
    }

    setLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push('/dashboard');
    } catch (error: any) {
      setMessage(error.message || 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-slate-100">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="mb-6">
          <p className="text-sm text-sky-400">Secure access</p>
          <h1 className="mt-2 text-3xl font-semibold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
          <p className="mt-2 text-sm text-slate-400">Sign in to unlock your smart fitness plan.</p>
        </div>

        <div className="mb-4 flex rounded-full border border-slate-800 bg-slate-950/70 p-1">
          <button onClick={() => setMode('login')} className={`flex-1 rounded-full px-3 py-2 text-sm ${mode === 'login' ? 'bg-sky-600 text-white' : 'text-slate-300'}`}>Login</button>
          <button onClick={() => setMode('signup')} className={`flex-1 rounded-full px-3 py-2 text-sm ${mode === 'signup' ? 'bg-sky-600 text-white' : 'text-slate-300'}`}>Sign up</button>
        </div>

        <div className="space-y-3">
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 outline-none ring-0" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 outline-none ring-0" />
          <Button onClick={handleEmailAuth} className="w-full" disabled={loading}>{loading ? 'Working...' : mode === 'login' ? 'Log in' : 'Create account'}</Button>
          <Button onClick={handleGoogle} variant="secondary" className="w-full">Continue with Google</Button>
        </div>

        {message ? <p className="mt-4 text-sm text-slate-400">{message}</p> : null}

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="text-sky-400">Return home</Link>
        </p>
      </div>
    </main>
  );
}
