import { Printer } from 'lucide-react';

interface HeaderProps {
  onPrint: () => void;
}

export function Header({ onPrint }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#overview"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] rounded-sm"
        >
          Soil Science-II
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Overview
          </a>
          <a
            href="#chapters"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Chapters
          </a>
          <a
            href="#visual-lab"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Visual Lab
          </a>
          <a
            href="#mock-paper"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 transition-colors"
          >
            Mock Paper
          </a>
        </nav>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#155E4B] hover:bg-[#104A3B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] focus-visible:ring-offset-2"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print PDF</span>
        </button>
      </div>
    </header>
  );
}
