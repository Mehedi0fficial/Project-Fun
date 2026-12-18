import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { CHAPTERS } from '../data/studyGuide';

interface MockQuestionBlock {
  number: number;
  chapterTitle: string;
  parts: {
    part: string;
    prompt: string;
    marks: number;
    sourceNote: string;
  }[];
}

const EXAM_VARIANTS: MockQuestionBlock[][] = [
  [
    {
      number: 1,
      chapterTitle: 'Chapter 1: Silicate Clays',
      parts: [
        {
          part: '(a)',
          prompt: 'Classify silicate clay with full hierarchy and examples.',
          marks: 2,
          sourceNote: 'Spring 2026 anchor · Must Come',
        },
        {
          part: '(b)',
          prompt:
            'Sketch the structure of Muscovite clay with exact atom counts and mention mica group characteristics.',
          marks: 4,
          sourceNote: 'Must Come · IHJ diagram focus',
        },
        {
          part: '(c)',
          prompt: 'Why is Kaolinite called potter’s clay? State two key properties.',
          marks: 2,
          sourceNote: 'Chapter 1 Priority 1',
        },
      ],
    },
    {
      number: 2,
      chapterTitle: 'Chapter 2: Ion-Exchange',
      parts: [
        {
          part: '(a)',
          prompt:
            'Describe the three major mechanisms of nutrient uptake by plants (Root interception, Mass Flow, Diffusion).',
          marks: 5,
          sourceNote: 'Must Come · High-weightage prediction',
        },
        {
          part: '(b)',
          prompt: 'Evaluate the significance of Cation Exchange Capacity (CEC) on soil fertility.',
          marks: 3,
          sourceNote: 'Must Come · Spring 2026 Q2(c)',
        },
      ],
    },
    {
      number: 3,
      chapterTitle: 'Chapter 3: Soil Acidity, Buffering & Liming',
      parts: [
        {
          part: '(a)',
          prompt:
            'Define Liming. State its purpose, common liming materials, and Chemical, Physical & Biological effects on soil.',
          marks: 5,
          sourceNote: 'Must Come · Rotated back in',
        },
        {
          part: '(b)',
          prompt: 'Develop the concept: "Soil acts as a natural buffer" (mechanism & factors).',
          marks: 3,
          sourceNote: 'Chapter 3 Priority 1',
        },
      ],
    },
    {
      number: 4,
      chapterTitle: 'Chapter 4: Submerged Soil & Soil Solution',
      parts: [
        {
          part: '(a)',
          prompt:
            'Analyze the sequence of chemical reactions occurred in a paddy field under submerged condition (with Eh & bacteria).',
          marks: 5,
          sourceNote: 'Must Come · #1 Ch 4 question',
        },
        {
          part: '(b)',
          prompt:
            'Briefly describe ammonia accumulation and denitrification in submerged soil with equations.',
          marks: 3,
          sourceNote: 'Chapter 4 Priority 1',
        },
      ],
    },
    {
      number: 5,
      chapterTitle: 'Chapter 5: Soil Water & Soil Temperature',
      parts: [
        {
          part: '(a)',
          prompt:
            'Classify soil water with atmospheric tension (bar) and pore-space percentages, and describe each class.',
          marks: 5,
          sourceNote: 'Must Come · High Alert unasked in Spring 2026',
        },
        {
          part: '(b)',
          prompt:
            'Explain Soil Temperature regulation & factors affecting soil heat absorption (review Soil Temperature slides separately).',
          marks: 3,
          sourceNote: 'Strategy Alert · Q5(b) reminder',
        },
      ],
    },
  ],
  [
    {
      number: 1,
      chapterTitle: 'Chapter 1: Silicate Clays',
      parts: [
        {
          part: '(a)',
          prompt:
            'Describe the basic structural units of silicate clays (Tetrahedral Silica & Octahedral Alumina sheets).',
          marks: 4,
          sourceNote: 'Must Come · Structural focus',
        },
        {
          part: '(b)',
          prompt: 'Differentiate between Muscovite and Biotite mica in a tabular form.',
          marks: 3,
          sourceNote: 'Priority 2 · Spring 2026 Q5(a)',
        },
        {
          part: '(c)',
          prompt: 'Define Isomorphous Substitution with one tetrahedral and one octahedral example.',
          marks: 1,
          sourceNote: 'Chapter 1 core term',
        },
      ],
    },
    {
      number: 2,
      chapterTitle: 'Chapter 2: Ion-Exchange',
      parts: [
        {
          part: '(a)',
          prompt: 'Define Ion-exchange with a balanced chemical equation and state its two types.',
          marks: 2,
          sourceNote: 'Chapter 2 Priority 2',
        },
        {
          part: '(b)',
          prompt:
            'Identify the sources of negative charge and 4 reaction factors governing cation exchange.',
          marks: 3,
          sourceNote: 'Chapter 2 Priority 1',
        },
        {
          part: '(c)',
          prompt:
            'Define Percentage Base Saturation (%BS) with formula; distinguish basic and acidic cations.',
          marks: 3,
          sourceNote: 'Chapter 2 Priority 3',
        },
      ],
    },
    {
      number: 3,
      chapterTitle: 'Chapter 3: Soil Acidity, Buffering & Liming',
      parts: [
        {
          part: '(a)',
          prompt:
            'Analyze the major causes of soil acidity (at least 6) and examine suitable corrective measures.',
          marks: 5,
          sourceNote: 'Must Come · Spring 2026 Q3(b)',
        },
        {
          part: '(b)',
          prompt: 'Classify the different types of soil acidity (Active, Exchangeable, Residual, Potential).',
          marks: 3,
          sourceNote: 'Chapter 3 Priority 2',
        },
      ],
    },
    {
      number: 4,
      chapterTitle: 'Chapter 4: Submerged Soil & Soil Solution',
      parts: [
        {
          part: '(a)',
          prompt:
            'Explain characteristics, pH convergence (acidic vs. alkaline soils), and nutrient availability shifts in submerged soil.',
          marks: 5,
          sourceNote: 'Must Come · Predicted Ch 4 anchor',
        },
        {
          part: '(b)',
          prompt: 'Define Redox Potential (Eh) with the Nernst equation and list factors affecting reduction.',
          marks: 3,
          sourceNote: 'Chapter 4 Priority 4',
        },
      ],
    },
    {
      number: 5,
      chapterTitle: 'Chapter 5: Soil Water',
      parts: [
        {
          part: '(a)',
          prompt:
            'Define Soil Water Constants (Saturation, Field Capacity, Wilting Point, Hygroscopic Coefficient) and list measurement methods.',
          marks: 4,
          sourceNote: 'Must Come · High Alert',
        },
        {
          part: '(b)',
          prompt:
            'Explain ET, PET, AET, and Crop Factor (Kc) along with direct and indirect determination methods.',
          marks: 4,
          sourceNote: 'Chapter 5 Priority 1',
        },
      ],
    },
  ],
];

export function ExamSimulator() {
  const [variantIdx, setVariantIdx] = useState(0);

  const paper = useMemo(() => EXAM_VARIANTS[variantIdx] ?? EXAM_VARIANTS[0], [variantIdx]);

  const totalMarks = useMemo(
    () =>
      paper.reduce(
        (sum, q) => sum + q.parts.reduce((pSum, part) => pSum + part.marks, 0),
        0
      ),
    [paper]
  );

  const mustComeCount = useMemo(
    () =>
      CHAPTERS.reduce(
        (acc, ch) => acc + ch.questions.filter((q) => q.priority === 'must-come').length,
        0
      ),
    []
  );

  return (
    <section id="mock-paper" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Predicted 40-Mark Exam Paper
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Simulated 5 × 8-mark layout incorporating the {mustComeCount} Must-Come anchors, Chapter 5 (Soil Water), and the Soil Temperature Q5(b) reminder.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVariantIdx((i) => (i + 1) % EXAM_VARIANTS.length)}
          className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Switch Set (Set {variantIdx + 1} / {EXAM_VARIANTS.length})</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="font-medium text-slate-700">
            Course: <span className="font-mono font-semibold text-slate-900">0813-2207</span> · Answer all sub-parts (a, b, c) together without splitting
          </div>
          <div className="font-mono tabular-nums font-semibold text-slate-900">
            Total: {totalMarks} Marks (5 × 8)
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {paper.map((block) => (
            <div key={block.number} className="print-break-avoid p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold text-slate-900">
                  Question {block.number} · {block.chapterTitle}
                </h3>
                <span className="font-mono tabular-nums text-xs font-semibold text-slate-600">
                  8 Marks
                </span>
              </div>

              <div className="space-y-2.5 pl-1">
                {block.parts.map((part) => (
                  <div
                    key={part.part}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-sm"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono font-semibold text-slate-700 shrink-0">
                        {part.part}
                      </span>
                      <div>
                        <span className="text-slate-800 leading-relaxed">{part.prompt}</span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                          {part.sourceNote}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 self-end sm:self-baseline">
                      [{part.marks} Marks]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
