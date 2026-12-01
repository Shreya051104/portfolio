import Link from 'next/link';
import { Home, ArrowLeft, Terminal } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 relative">
      <div className="text-center max-w-lg space-y-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Terminal className="w-4 h-4 text-purple-400" />
          <span>Error 404 &bull; Page Not Found</span>
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">
          404
        </h1>

        <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
          The requested page or route does not exist. It might have been moved or removed.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-900/30 transition-all text-sm"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-700 hover:border-purple-500/40 transition-all text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
