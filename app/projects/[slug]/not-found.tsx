import Link from 'next/link';
import { ArrowLeft, FolderX } from 'lucide-react';

export default function ProjectNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20 relative">
      <div className="text-center max-w-md space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 mx-auto">
          <FolderX className="w-7 h-7" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white">Project Not Found</h2>
        <p className="text-sm text-slate-300">
          The project you are looking for does not exist or has been relocated.
        </p>

        <div className="pt-2">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors shadow-lg shadow-purple-900/30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
