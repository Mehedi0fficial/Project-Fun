import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Search,
  X,
} from 'lucide-react';
import type { Chapter, PriorityTier, StudyQuestion } from '../data/studyGuide';

type PriorityFilter = 'all' | PriorityTier | 'unrevised';

interface ChapterListProps {
  chapters: Chapter[];
  completedIds: Set<string>;
  onToggleComplete: (id: string) => void;
}

function getPriorityStyle(priority: PriorityTier): {
  labelColor: string;
  markerText: string;
} {
  switch (priority) {
    case 'must-come':
      return {
        labelColor: 'text-red-700 font-semibold',
        markerText: 'Must Come',
      };
    case 'high':
      return {
        labelColor: 'text-amber-700 font-semibold',
        markerText: 'High Priority',
      };
    case 'medium':
      return {
        labelColor: 'text-blue-700 font-medium',
        markerText: 'Medium Priority',
      };
  }
}

interface QuestionRowProps {
  question: StudyQuestion;
  isCompleted: boolean;
  isExpanded: boolean;
  selfTestMode: boolean;
  onToggleComplete: () => void;
  onToggleExpand: () => void;
}

function QuestionRow({
  question,
  isCompleted,
  isExpanded,
  selfTestMode,
  onToggleComplete,
  onToggleExpand,
}: QuestionRowProps) {
  const [revealedInSelfTest, setRevealedInSelfTest] = useState(false);
  const style = getPriorityStyle(question.priority);
  const showAnswerBody = !selfTestMode || revealedInSelfTest;

  return (
    <div
      className={`print-break-avoid px-5 sm:px-6 py-5 transition-colors ${
        isCompleted
          ? 'bg-slate-50/70'
          : question.priority === 'must-come'
            ? 'bg-red-50/25'
            : 'bg-white'
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          type="button"
          onClick={onToggleComplete}
          aria-pressed={isCompleted}
          aria-label={`Mark ${question.code} as ${isCompleted ? 'unrevised' : 'revised'}`}
          className={`no-print mt-0.5 w-11 h-11 -ml-2 shrink-0 flex items-center justify-center rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B]`}
        >
          <span
            className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
              isCompleted
                ? 'bg-[#155E4B] border-[#155E4B] text-white'
                : 'bg-white border-slate-300 hover:border-slate-400'
            }`}
          >
            {isCompleted && <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />}
          </span>
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <span className={style.labelColor}>
                {question.priority === 'must-come'
                  ? 'Must Come'
                  : question.priorityLabel}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-mono font-medium text-slate-700">
                {question.code}
              </span>
              {question.spring2026Tag && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500">{question.spring2026Tag}</span>
                </>
              )}
              {isCompleted && (
                <>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#155E4B] font-semibold">Revised</span>
                </>
              )}
            </div>

            <span className="font-mono tabular-nums text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              {question.marksLabel}
            </span>
          </div>

          <p
            className={`text-[15px] sm:text-base leading-relaxed font-medium ${
              isCompleted ? 'text-slate-500 line-through decoration-slate-300' : 'text-slate-900'
            }`}
          >
            {question.prompt}
          </p>

          {question.note && (
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
              {question.note}
            </p>
          )}

          <div className="no-print mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155E4B] hover:text-[#104A3B] py-1.5 pr-2 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155E4B] rounded"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  <span>Hide Revision Key</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  <span>Quick Recall &amp; Key Points</span>
                </>
              )}
            </button>
          </div>

          {isExpanded && (
            <div className="mt-3 pt-3 border-t border-slate-200/80">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="text-xs font-semibold text-slate-800">
                  Self-Check Prompt: {question.recallPrompt}
                </p>
                {selfTestMode && (
                  <button
                    type="button"
                    onClick={() => setRevealedInSelfTest((prev) => !prev)}
                    className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-200 bg-white px-2.5 py-1 rounded cursor-pointer whitespace-nowrap"
                  >
                    {revealedInSelfTest ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hide Answer</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reveal Answer</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {showAnswerBody ? (
                <div className="space-y-2">
                  <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                    {question.recallPoints.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                  {question.formulaOrMnemonic && (
                    <div className="mt-2.5 px-3 py-2 bg-slate-100 rounded border border-slate-200 font-mono text-xs text-slate-800 overflow-x-auto">
                      {question.formulaOrMnemonic}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-500 italic py-2">
                  Answer hidden in Self-Test Mode. Recall the key points aloud, then click &ldquo;Reveal Answer&rdquo;.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ChapterList({
  chapters,
  completedIds,
  onToggleComplete,
}: ChapterListProps) {
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [selfTestMode, setSelfTestMode] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    return chapters
      .filter((ch) => chapterFilter === 'all' || ch.id === chapterFilter)
      .map((ch) => {
        const filteredQuestions = ch.questions.filter((q) => {
          if (priorityFilter === 'unrevised' && completedIds.has(q.id)) {
            return false;
          }
          if (
            priorityFilter !== 'all' &&
            priorityFilter !== 'unrevised' &&
            q.priority !== priorityFilter
          ) {
            return false;
          }
          if (normalizedQuery) {
            const haystack = `${q.code} ${q.prompt} ${q.note ?? ''} ${q.recallPoints.join(' ')} ${q.formulaOrMnemonic ?? ''}`.toLowerCase();
            if (!haystack.includes(normalizedQuery)) return false;
          }
          return true;
        });
        return { ...ch, questions: filteredQuestions };
      })
      .filter((ch) => ch.questions.length > 0);
  }, [chapters, chapterFilter, priorityFilter, completedIds, normalizedQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    const allVisible = filteredChapters.flatMap((c) => c.questions.map((q) => q.id));
    setExpandedIds(new Set(allVisible));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  return (
    <section id="chapters" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Chapter Priority Checklist
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Organized from Must-Come exam anchors down to medium-priority theory. Tick topics off as you revise, or open Quick Recall keys to test yourself.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelfTestMode((prev) => !prev)}
            aria-pressed={selfTestMode}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selfTestMode
                ? 'bg-[#155E4B] text-white border-[#155E4B]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {selfTestMode ? 'Self-Test Mode: On' : 'Self-Test Mode: Off'}
          </button>
          <button
            type="button"
            onClick={expandedIds.size > 0 ? collapseAll : expandAllVisible}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {expandedIds.size > 0 ? 'Collapse All Keys' : 'Expand All Keys'}
          </button>
        </div>
      </div>

      {/* Interactive Filter & Search Toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Segmented Priority Filter */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
            {(
              [
                { id: 'all', label: 'All Topics' },
                { id: 'must-come', label: 'Must Come' },
                { id: 'high', label: 'High Priority' },
                { id: 'medium', label: 'Medium' },
                { id: 'unrevised', label: 'Unrevised' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPriorityFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  priorityFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Keyword Search */}
          <div className="relative flex-1 md:max-w-xs">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter keywords (Muscovite, Eh, bar...)"
              aria-label="Filter study guide questions"
              className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#155E4B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Chapter Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              chapterFilter === 'all'
                ? 'bg-[#155E4B]/10 text-[#155E4B] font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All 5 Chapters
          </button>
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterFilter(ch.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                chapterFilter === ch.id
                  ? 'bg-[#155E4B]/10 text-[#155E4B] font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Ch {ch.number}: {ch.title}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Cards */}
      {filteredChapters.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
          <p className="text-sm font-medium text-slate-800">
            No questions match your current filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing the keyword search or switching back to All Topics.
          </p>
          <button
            type="button"
            onClick={() => {
              setPriorityFilter('all');
              setChapterFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#155E4B] hover:bg-[#104A3B] rounded-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredChapters.map((chapter) => {
            const chapterDone = chapter.questions.filter((q) =>
              completedIds.has(q.id)
            ).length;
            const mustComeQuestions = chapter.questions.filter(
              (q) => q.priority === 'must-come'
            );
            const otherQuestions = chapter.questions.filter(
              (q) => q.priority !== 'must-come'
            );

            return (
              <article
                key={chapter.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden"
              >
                <header className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                        Chapter {chapter.number}: {chapter.title}
                      </h3>
                      {chapter.isHighAlert && (
                        <span className="text-xs font-semibold text-red-700">
                          · High Alert (Unasked in Spring 2026)
                        </span>
                      )}
                    </div>
                    {chapter.subtitle && !chapter.isHighAlert && (
                      <p className="text-xs text-slate-500 mt-0.5">{chapter.subtitle}</p>
                    )}
                  </div>

                  <div className="font-mono tabular-nums text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
                    {chapterDone} / {chapter.questions.length} Revised
                  </div>
                </header>

                {mustComeQuestions.length > 0 && (
                  <div>
                    <div className="px-5 sm:px-6 py-2.5 bg-red-50/40 border-b border-slate-200/80 text-xs font-semibold text-red-800">
                      Must-Come Questions (Top {mustComeQuestions.length})
                    </div>
                    <div className="divide-y divide-slate-200/80">
                      {mustComeQuestions.map((q) => (
                        <QuestionRow
                          key={q.id}
                          question={q}
                          isCompleted={completedIds.has(q.id)}
                          isExpanded={expandedIds.has(q.id)}
                          selfTestMode={selfTestMode}
                          onToggleComplete={() => onToggleComplete(q.id)}
                          onToggleExpand={() => toggleExpand(q.id)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {otherQuestions.length > 0 && (
                  <div className={mustComeQuestions.length > 0 ? 'border-t border-slate-200' : ''}>
                    <div className="px-5 sm:px-6 py-2.5 bg-slate-50/60 border-b border-slate-200/80 text-xs font-semibold text-slate-700">
                      Other Questions in Priority Order
                    </div>
                    <div className="divide-y divide-slate-200/80">
                      {otherQuestions.map((q) => (
                        <QuestionRow
                          key={q.id}
                          question={q}
                          isCompleted={completedIds.has(q.id)}
                          isExpanded={expandedIds.has(q.id)}
                          selfTestMode={selfTestMode}
                          onToggleComplete={() => onToggleComplete(q.id)}
                          onToggleExpand={() => toggleExpand(q.id)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
