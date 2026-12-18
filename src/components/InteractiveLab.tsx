import { useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  MUSCOVITE_LAYERS,
  REDOX_SEQUENCE,
  WATER_TENSION_BANDS,
} from '../data/studyGuide';

type LabMode = 'muscovite' | 'redox' | 'water';

export function InteractiveLab() {
  const [mode, setMode] = useState<LabMode>('muscovite');
  const [selectedLayerId, setSelectedLayerId] = useState<string>(MUSCOVITE_LAYERS[0].id);
  const [redoxIndex, setRedoxIndex] = useState<number>(0);
  const [waterIndex, setWaterIndex] = useState<number>(1);

  const activeLayer =
    MUSCOVITE_LAYERS.find((l) => l.id === selectedLayerId) ?? MUSCOVITE_LAYERS[0];
  const activeRedox = REDOX_SEQUENCE[redoxIndex] ?? REDOX_SEQUENCE[0];
  const activeWater = WATER_TENSION_BANDS[waterIndex] ?? WATER_TENSION_BANDS[0];

  return (
    <section id="visual-lab" className="no-print scroll-mt-24 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            Interactive Concept Lab
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-2xl">
            Drill the three highest-yield diagrams and numerical scales in Soil Science-II before writing your paper.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-md self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode('muscovite')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'muscovite'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Muscovite 2:1 Sheet
          </button>
          <button
            type="button"
            onClick={() => setMode('redox')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'redox'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Submerged Redox (Eh)
          </button>
          <button
            type="button"
            onClick={() => setMode('water')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'water'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Soil Water Scale (bar)
          </button>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Zone: Interactive Visual Stage */}
        <div className="lg:col-span-7 p-5 sm:p-7 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200">
          {mode === 'muscovite' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold text-slate-800">
                  2:1 Non-Expanding Layer Cross-Section (Click any atomic plane)
                </span>
                <span className="font-mono tabular-nums">c-spacing ≈ 10 Å</span>
              </div>

              <div className="space-y-1.5">
                {MUSCOVITE_LAYERS.map((layer) => {
                  const isSelected = layer.id === selectedLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`w-full text-left px-4 py-2.5 rounded border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        layer.colorClass
                      } ${
                        isSelected
                          ? 'ring-2 ring-[#155E4B] ring-offset-1 shadow-xs'
                          : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {layer.label}
                      </span>
                      <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0">
                        {layer.atoms}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 text-xs text-slate-500 font-mono">
                Exam Sketch Tip: Label 6(O) → 4(Si) → 4(O),2(OH) → 4(Al) → 4(O),2(OH) → 4(Si) → 6(O) + 1(K⁺)
              </div>
            </div>
          )}

          {mode === 'redox' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Sequential Paddy Reduction Cascade (Select stage or use slider)
                </span>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#155E4B]">
                  Stage {activeRedox.step} / 6
                </span>
              </div>

              {/* Mnemonic Selector Strip */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {REDOX_SEQUENCE.map((stage, idx) => {
                  const isActive = idx === redoxIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setRedoxIndex(idx)}
                      className={`px-2.5 py-2.5 rounded border text-center transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#155E4B] text-white border-[#155E4B]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-xs font-semibold">{stage.mnemonicWord}</div>
                      <div
                        className={`font-mono tabular-nums text-[11px] mt-0.5 ${
                          isActive ? 'text-emerald-100' : 'text-slate-500'
                        }`}
                      >
                        {stage.ehMid > 0 ? `+${stage.ehMid}` : stage.ehMid} mV
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Eh Scale Bar & Slider */}
              <div className="bg-white border border-slate-200 rounded-md p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-600">
                  <span>Oxidized (+600 mV)</span>
                  <span className="font-mono font-semibold text-slate-900">
                    Current Window: {activeRedox.ehRange}
                  </span>
                  <span>Strongly Reduced (−250 mV)</span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={REDOX_SEQUENCE.length - 1}
                  step={1}
                  value={redoxIndex}
                  onChange={(e) => setRedoxIndex(Number(e.target.value))}
                  aria-label="Submerged soil redox stage selector"
                  className="w-full accent-[#155E4B] cursor-pointer"
                />

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    disabled={redoxIndex === 0}
                    onClick={() => setRedoxIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded bg-slate-50 text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Previous Stage</span>
                  </button>

                  <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Flooding progression</span>
                  </span>

                  <button
                    type="button"
                    disabled={redoxIndex === REDOX_SEQUENCE.length - 1}
                    onClick={() =>
                      setRedoxIndex((i) => Math.min(REDOX_SEQUENCE.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded bg-slate-50 text-slate-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {mode === 'water' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Soil Water Atmospheric Tension Spectrum (0 to 10,000 bar)
                </span>
                <span className="font-mono tabular-nums text-xs text-red-700 font-semibold">
                  Ch 5 High Alert
                </span>
              </div>

              <div className="space-y-2">
                {WATER_TENSION_BANDS.map((band, idx) => {
                  const isActive = idx === waterIndex;
                  const isPlantAvailable = band.id === 'cap-avail';
                  return (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setWaterIndex(idx)}
                      className={`w-full text-left px-4 py-3 rounded border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-[#155E4B] text-white border-[#155E4B]'
                          : isPlantAvailable
                            ? 'bg-sky-50/70 text-slate-900 border-sky-200 hover:border-sky-300'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{band.className}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            isActive ? 'text-emerald-100' : 'text-slate-500'
                          }`}
                        >
                          {band.subLabel}
                        </div>
                      </div>
                      <div
                        className={`font-mono tabular-nums text-xs font-semibold whitespace-nowrap shrink-0 ${
                          isActive ? 'text-white' : 'text-slate-700'
                        }`}
                      >
                        {band.barRange}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Zone: Structured Study Breakdown */}
        <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between bg-white">
          {mode === 'muscovite' && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#155E4B]">
                  Chapter 1 · Selected Sheet Details
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                  {activeLayer.label}
                </h3>
              </div>

              <div className="py-3 border-y border-slate-200/80 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Exact Atom Count</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                  {activeLayer.atoms}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">
                  Structural Role: {activeLayer.role}
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{activeLayer.detail}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-700 space-y-1">
                <div className="font-semibold text-slate-900">IHJ Sir Exam Checkpoint</div>
                <p>
                  Remember that Muscovite is <strong>dioctahedral (Al³⁺)</strong> with non-hydrated K⁺ locks, giving it low CEC (10–40 cmol/kg) and non-expanding 10 Å basal spacing.
                </p>
              </div>
            </div>
          )}

          {mode === 'redox' && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#155E4B]">
                  Chapter 4 · Mnemonic Word &ldquo;{activeRedox.mnemonicWord}&rdquo;
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                  {activeRedox.system}
                </h3>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md font-mono text-xs sm:text-sm text-slate-900 overflow-x-auto">
                {activeRedox.equation}
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Redox Potential (Eh)</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 mt-0.5">
                    {activeRedox.ehRange}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Key Microorganisms</dt>
                  <dd className="text-slate-700 mt-0.5">{activeRedox.microbes}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Paddy Soil Impact</dt>
                  <dd className="text-slate-700 mt-0.5 leading-relaxed">{activeRedox.soilEffect}</dd>
                </div>
              </dl>
            </div>
          )}

          {mode === 'water' && (
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#155E4B]">
                  Chapter 5 · Soil Physics Classification
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                  {activeWater.className}
                </h3>
              </div>

              <dl className="divide-y divide-slate-200/80 border-y border-slate-200/80 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Atmospheric Tension</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900">
                    {activeWater.barRange}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Constants Boundary</dt>
                  <dd className="font-mono text-xs text-slate-800 text-right">
                    {activeWater.constantMarker}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Pore Space</dt>
                  <dd className="text-xs font-medium text-slate-800 text-right">
                    {activeWater.poreLocation}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-slate-500">Plant Availability</dt>
                  <dd className="text-xs font-semibold text-slate-900 text-right">
                    {activeWater.availability}
                  </dd>
                </div>
              </dl>

              <p className="text-sm leading-relaxed text-slate-600">{activeWater.description}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
