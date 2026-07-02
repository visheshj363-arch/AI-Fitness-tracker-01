import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <div className="max-w-md rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 text-center">
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-slate-400">The page you are looking for does not exist or may have moved.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white">Back home</Link>
      </div>
    </main>
  );
}
