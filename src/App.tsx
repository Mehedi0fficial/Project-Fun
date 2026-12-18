import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { CHAPTERS, EXAM_STRATEGIES } from './data/studyGuide';
import { Header } from './components/Header';
import { ChapterList } from './components/ChapterList';
import { InteractiveLab } from './components/InteractiveLab';
import { ExamSimulator } from './components/ExamSimulator';

const STORAGE_KEY = 'soil_science_ii_revised_v1';

function loadSavedIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return new Set();
}

export default function App() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadSavedIds());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // Ignore storage write errors
    }
  }, [completedIds]);

  const allQuestions = useMemo(
    () => CHAPTERS.flatMap((chapter) => chapter.questions),
    []
  );

  const stats = useMemo(() => {
    const totalCount = allQuestions.length;
    const revisedCount = allQuestions.filter((q) => completedIds.has(q.id)).length;
    const mustComeQuestions = allQuestions.filter((q) => q.priority === 'must-come');
    const mustComeRevised = mustComeQuestions.filter((q) =>
      completedIds.has(q.id)
    ).length;
    const totalMarks = allQuestions.reduce((sum, q) => sum + q.marksNumeric, 0);
    const revisedMarks = allQuestions
      .filter((q) => completedIds.has(q.id))
      .reduce((sum, q) => sum + q.marksNumeric, 0);
    const pct = totalCount > 0 ? Math.round((revisedCount / totalCount) * 100) : 0;

    return {
      totalCount,
      revisedCount,
      mustComeTotal: mustComeQuestions.length,
      mustComeRevised,
      totalMarks,
      revisedMarks,
      pct,
    };
  }, [allQuestions, completedIds]);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedIds(new Set());
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Header onPrint={handlePrint} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-14">
        {/* Hero & Overview Section */}
        <section id="overview" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="space-y-3 max-w-3xl">
              <div className="text-xs sm:text-sm font-medium text-slate-500 flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold text-[#155E4B]">0813-2207</span>
                <span aria-hidden="true">·</span>
                <span>Spring 2026 Exam Pattern</span>
                <span aria-hidden="true">·</span>
                <span>Total: 40 Marks (5 × 8 Marks)</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-slate-900 leading-[1.15] [text-wrap:balance]">
                Soil Science-II Final Exam Priority Guide
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Prioritized revision roadmap across all five chapters—combining Spring 2026 question patterns, high-probability unasked topics, interactive diagrams, and quick-recall answer keys.
              </p>
            </div>

            {/* Revision Progress Summary */}
            <div className="no-print bg-white border border-slate-200 rounded-lg p-5 w-full lg:w-80 shrink-0 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Revision Progress
                </span>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#155E4B]">
                  {stats.pct}% Complete
                </span>
              </div>

              <div
                className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={stats.pct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Overall revision progress"
              >
                <div
                  className="h-full bg-[#155E4B] transition-[width] duration-200"
                  style={{ width: `${stats.pct}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                <div>
                  <div className="text-slate-500">Topics</div>
                  <div className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {stats.revisedCount}/{stats.totalCount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Must Come</div>
                  <div className="font-mono tabular-nums font-semibold text-red-700 mt-0.5">
                    {stats.mustComeRevised}/{stats.mustComeTotal}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">Bank Marks</div>
                  <div className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {stats.revisedMarks}/{stats.totalMarks}
                  </div>
                </div>
              </div>

              {stats.revisedCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="w-full pt-2 border-t border-slate-100 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Revision Checklist</span>
                </button>
              )}
            </div>
          </div>

          {/* Exam Strategy Reminder Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EXAM_STRATEGIES.map((item) => (
              <div
                key={item.id}
                className={`rounded-lg border p-4 sm:p-5 ${
                  item.id === 'chapter-5-alert'
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="text-xs font-semibold text-slate-900">
                  {item.title}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapter-by-Chapter Interactive Priority Checklist */}
        <ChapterList
          chapters={CHAPTERS}
          completedIds={completedIds}
          onToggleComplete={toggleComplete}
        />

        {/* Interactive Visual Study Lab */}
        <InteractiveLab />

        {/* 40-Mark Practice Paper Simulator */}
        <ExamSimulator />
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            Soil Science-II (0813-2207) · Final Exam Priority Revision Guide
          </div>
          <div className="flex items-center gap-5">
            <a href="#overview" className="hover:text-slate-900 transition-colors">
              Back to Top
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Print / Save PDF
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
