export type PriorityTier = 'must-come' | 'high' | 'medium';

export interface StudyQuestion {
  id: string;
  chapterId: string;
  code: string;
  prompt: string;
  marksLabel: string;
  marksNumeric: number;
  priority: PriorityTier;
  priorityLabel: string;
  note?: string;
  spring2026Tag?: string;
  recallPrompt: string;
  recallPoints: string[];
  formulaOrMnemonic?: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  isHighAlert?: boolean;
  questions: StudyQuestion[];
}

export const EXAM_STRATEGIES = [
  {
    id: 'no-split',
    title: 'No Split Answering',
    detail: 'Answer all sub-parts (a, b, c) of a question together in one continuous place on the script.',
  },
  {
    id: 'chapter-5-alert',
    title: 'Chapter 5 High Alert',
    detail: 'Chapter 5 (Soil Water) was absent from the Spring 2026 index, making it extremely likely to appear in this exam.',
  },
  {
    id: 'soil-temp',
    title: 'Soil Temperature Slides',
    detail: 'Review Soil Temperature lecture slides separately for Q5(b)-type short conceptual or applied questions.',
  },
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch-1',
    number: 1,
    title: 'Silicate Clays',
    subtitle: 'Mineralogy, sheet structures, isomorphous substitution & mica groups',
    questions: [
      {
        id: 'ch1-q1',
        chapterId: 'ch-1',
        code: 'Q1',
        prompt: 'Classify silicate clay (Full hierarchy with examples).',
        marksLabel: '2 Marks',
        marksNumeric: 2,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        spring2026Tag: 'Spring 2026 · Q1(a)',
        note: 'Evergreen short question; appeared as Q1(a) in Spring 2026.',
        recallPrompt: 'What are the 4 main structural groups of layer silicate clays and one example of each?',
        recallPoints: [
          '1:1 Type (Non-expanding): Kaolinite, Halloysite (1 Si tetrahedral : 1 Al octahedral)',
          '2:1 Expanding Type: Smectite group (Montmorillonite), Vermiculite (limited expansion)',
          '2:1 Non-expanding Type: Fine-grained Mica / Illite (Muscovite, Biotite)',
          '2:1:1 (2:2) Type: Chlorite (2:1 layer + Mg/Fe brucite interlayer sheet)',
        ],
      },
      {
        id: 'ch1-q3-q6',
        chapterId: 'ch-1',
        code: 'Q3 / Q6',
        prompt:
          'Sketch the structure of Muscovite clay & mention mica group characteristics OR Describe the basic structural units (Tetrahedral Silica & Octahedral Alumina sheets).',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'IHJ Sir always tests clay structure/diagrams (C3 level). Practice exact atom counts: 6(O), 4(Si), 4(O), 2(OH), 4(Al), 1(K).',
        recallPrompt: 'State the exact vertical atom count sequence from top to bottom across a 2:1 Muscovite unit.',
        recallPoints: [
          'Tetrahedral sheet (top): 6(O) basal plane → 4(Si) [with 1 Si replaced by Al³⁺] → 4(O) + 2(OH) shared apical plane',
          'Octahedral sheet (center): 4(Al) cations coordinated with O and OH',
          'Tetrahedral sheet (bottom): 4(O) + 2(OH) → 4(Si) → 6(O) basal plane',
          'Interlayer bonding: 1(K⁺) non-hydrated potassium ion locked tightly in hexagonal cavities (non-expanding)',
        ],
        formulaOrMnemonic: '6(O) · 4(Si) · 4(O), 2(OH) · 4(Al) · 4(O), 2(OH) · 4(Si) · 6(O) + 1(K⁺)',
      },
      {
        id: 'ch1-q2-q7',
        chapterId: 'ch-1',
        code: 'Q2 & Q7',
        prompt:
          'Why "Kaolinite is called potter\'s clay" + Define Isomorphous Substitution & properties of Kaolinite.',
        marksLabel: '2–4 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 1',
        note: 'Key terms: strong OH–O hydrogen bonding, non-expanding, low plasticity.',
        recallPrompt: 'Why does Kaolinite exhibit minimal swelling and low CEC compared to 2:1 clays?',
        recallPoints: [
          'Strong interlayer H-bonding (OH–O) locks adjacent 1:1 layers tightly together so water cannot enter.',
          'Isomorphous substitution: Replacement of one atom by another of similar ionic radius in a crystal lattice without changing structure (e.g., Al³⁺ for Si⁴⁺ or Mg²⁺ for Al³⁺).',
          'Kaolinite has almost no isomorphous substitution → very low CEC (3–15 cmol(+)/kg) and low plasticity/shrink-swell, ideal for firing pottery.',
        ],
      },
      {
        id: 'ch1-q4',
        chapterId: 'ch-1',
        code: 'Q4',
        prompt: 'Differentiate between Muscovite and Biotite mica.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 2',
        spring2026Tag: 'Spring 2026 · Q5(a)',
        note: 'Appeared as Q5(a) in Spring 2026; easy 5-row comparison table.',
        recallPrompt: 'List 5 comparison points between Muscovite and Biotite.',
        recallPoints: [
          'Color: Muscovite is white/colorless; Biotite is black/dark brown.',
          'Octahedral Sheet: Muscovite is dioctahedral (Al³⁺ dominates); Biotite is trioctahedral (Fe²⁺, Mg²⁺ dominate).',
          'Weathering Resistance: Muscovite is more resistant; Biotite weathers easily.',
          'Chemical Formula: Muscovite KAl₂(AlSi₃O₁₀)(OH)₂ vs. Biotite K(Mg,Fe)₃(AlSi₃O₁₀)(OH)₂.',
          'Nutrient Release: Biotite supplies Fe and Mg upon weathering; Muscovite mainly releases K.',
        ],
      },
      {
        id: 'ch1-q8',
        chapterId: 'ch-1',
        code: 'Q8',
        prompt: 'State the characteristics of Smectite, Vermiculite, and Chlorite.',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'medium',
        priorityLabel: 'Priority 3',
        recallPrompt: 'Contrast expansion behavior, interlayer occupant, and CEC across Smectite, Vermiculite, and Chlorite.',
        recallPoints: [
          'Smectite (2:1): Freely expanding (up to 18 Å), high CEC (80–150 cmol/kg), large surface area, high shrink-swell.',
          'Vermiculite (2:1): Limited expansion (10–15 Å), very high CEC (100–150+ cmol/kg) due to Al³⁺ substitution in tetrahedral sheet, hydrated Mg²⁺ interlayer.',
          'Chlorite (2:1:1): Non-expanding (14 Å), brucite/gibbsite octahedral interlayer sheet, low CEC (10–40 cmol/kg).',
        ],
      },
      {
        id: 'ch1-q5',
        chapterId: 'ch-1',
        code: 'Q5',
        prompt: 'Define clay mineralogy and explain the different meanings of clay (particle, texture, mineral).',
        marksLabel: '2 Marks',
        marksNumeric: 2,
        priority: 'medium',
        priorityLabel: 'Priority 4',
        recallPrompt: 'What are the three distinct soil science meanings of the term "clay"?',
        recallPoints: [
          'Particle size fraction: Mineral particles < 0.002 mm (< 2 µm) equivalent diameter.',
          'Soil textural class: Soil containing ≥ 40% clay-sized particles (USDA triangle).',
          'Mineralogical term: Hydrous aluminosilicate secondary minerals (phyllosilicates) with specific layered structures.',
        ],
      },
    ],
  },
  {
    id: 'ch-2',
    number: 2,
    title: 'Ion-Exchange',
    subtitle: 'CEC significance, nutrient uptake pathways & surface charge mechanisms',
    questions: [
      {
        id: 'ch2-q3',
        chapterId: 'ch-2',
        code: 'Q3',
        prompt: 'Evaluate the significance/importance of Cation Exchange Capacity (CEC) on soil fertility.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        spring2026Tag: 'Spring 2026 · Q2(c)',
        note: 'Core concept of the chapter; appeared as Q2(c) in Spring 2026.',
        recallPrompt: 'Give 4 major agricultural roles of CEC in maintaining soil fertility.',
        recallPoints: [
          'Nutrient Retention: Holds exchangeable cations (Ca²⁺, Mg²⁺, K⁺, NH₄⁺) against leaching losses.',
          'Buffering Against pH Shifts: Resists sudden acidification or alkalinization when fertilizers or rain enter.',
          'Lime & Fertilizer Management: Determines lime requirement and split fertilizer scheduling.',
          'Soil Structure & Toxicity Control: Balances Ca²⁺/Na⁺ ratios (preventing dispersion) and buffers Al³⁺/heavy-metal toxicity.',
        ],
      },
      {
        id: 'ch2-q6',
        chapterId: 'ch-2',
        code: 'Q6',
        prompt: 'Describe the three major mechanisms of nutrient uptake by plants (Root interception, Mass Flow, Diffusion).',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'High-weightage predicted question that did not appear in Spring 2026—very high chance of appearing now.',
        recallPrompt: 'Compare Root Interception, Mass Flow, and Diffusion with key nutrients supplied by each.',
        recallPoints: [
          'Root Interception (<1–2%): Direct physical contact as roots elongate through soil pores (minor contributor, aids Ca²⁺/Mg²⁺).',
          'Mass Flow: Convective transport of dissolved ions in soil water driven by plant transpiration (major supply for NO₃⁻, Ca²⁺, Mg²⁺, SO₄²⁻).',
          'Diffusion: Movement of ions down a concentration gradient from higher soil concentration to depleted root surface zone (primary pathway for P and K⁺).',
        ],
      },
      {
        id: 'ch2-q2',
        chapterId: 'ch-2',
        code: 'Q2',
        prompt: 'Identify the possible factors responsible for CEC / cation exchange reactions (Sources of charge + 4 reaction factors).',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 1',
        recallPrompt: 'What governs the magnitude of soil CEC and the preference of exchange reactions?',
        recallPoints: [
          'Sources of negative charge: Isomorphous substitution (permanent) and broken edges / OH dissociation on clays & humus (pH-dependent).',
          'Factors affecting CEC: Clay content, Clay mineral type (Smectite > Illite > Kaolinite), Organic matter content, and Soil pH.',
          'Exchange reaction factors: Valence (Al³⁺ > Ca²⁺ > K⁺), hydrated ionic radius (Li⁺ vs Cs⁺), concentration/mass action, and complementary ion effect.',
        ],
      },
      {
        id: 'ch2-q1',
        chapterId: 'ch-2',
        code: 'Q1',
        prompt: 'Define Ion-exchange (with equation) and state its types (Cation & Anion exchange).',
        marksLabel: '2 Marks',
        marksNumeric: 2,
        priority: 'high',
        priorityLabel: 'Priority 2',
        recallPrompt: 'Write a balanced reversible cation exchange equation on a soil micelle.',
        recallPoints: [
          'Definition: Reversible stoichiometric exchange of ions between the solid colloidal phase and the surrounding soil solution.',
          'Types: Cation Exchange (negatively charged colloids holding Ca²⁺, Mg²⁺, K⁺, H⁺) and Anion Exchange (positively charged sites at low pH holding H₂PO₄⁻, NO₃⁻, SO₄²⁻).',
        ],
        formulaOrMnemonic: '[Micelle]Ca²⁺ + 2H⁺ ⇌ [Micelle](H⁺)₂ + Ca²⁺',
      },
      {
        id: 'ch2-q5',
        chapterId: 'ch-2',
        code: 'Q5',
        prompt: 'Define CEC and Percentage Base Saturation (with formula); distinguish between basic and acidic cations.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'medium',
        priorityLabel: 'Priority 3',
        recallPrompt: 'State the % Base Saturation formula and classify base vs. acid-forming cations.',
        recallPoints: [
          'CEC: Sum total of exchangeable cations a soil can adsorb at a specific pH, expressed in cmol(+)/kg or meq/100g.',
          'Basic (Non-acid) cations: Ca²⁺, Mg²⁺, K⁺, Na⁺ (raise/maintain soil pH).',
          'Acidic cations: H⁺ and Al³⁺ (lower soil pH through hydrolysis).',
        ],
        formulaOrMnemonic: '%BS = [(Ca²⁺ + Mg²⁺ + K⁺ + Na⁺) / CEC] × 100',
      },
      {
        id: 'ch2-q4',
        chapterId: 'ch-2',
        code: 'Q4',
        prompt: 'Differentiate between Permanent charge and Variable (pH-dependent) charge.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'medium',
        priorityLabel: 'Priority 4',
        recallPrompt: 'How do origin, pH sensitivity, and mineral prevalence differ between permanent and variable charges?',
        recallPoints: [
          'Permanent charge: Originates from isomorphous substitution inside 2:1 silicate sheets; unaffected by soil pH; always negative.',
          'Variable (pH-dependent) charge: Originates from protonation/deprotonation of –OH, –COOH, and phenolic groups on humus, Fe/Al oxides, and broken clay edges; increases negative charge as pH rises.',
        ],
      },
    ],
  },
  {
    id: 'ch-3',
    number: 3,
    title: 'Soil Acidity, Buffering & Liming',
    subtitle: 'Acidity pools, natural soil buffering, correction & liming chemistry',
    questions: [
      {
        id: 'ch3-q2',
        chapterId: 'ch-3',
        code: 'Q2',
        prompt: 'Analyze the major causes of soil acidity and examine the suitable measures to correct soil acidity problem.',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        spring2026Tag: 'Spring 2026 · Q3(b)',
        note: 'Appeared as Q3(b) in Spring 2026. Write at least 6 causes + 6 measures.',
        recallPrompt: 'Recall 6 distinct causes of soil acidity and 6 practical remediation measures.',
        recallPoints: [
          'Causes: (1) Acidic parent material (granite), (2) High rainfall leaching basic cations, (3) Acidifying NH₄⁺ fertilizers (nitrification), (4) Organic matter decomposition / humic & carbonic acids, (5) Acid rain (SO₂/NOₓ), (6) Crop removal of Ca²⁺/Mg²⁺.',
          'Measures: (1) Application of agricultural lime (CaCO₃, CaMg(CO₃)₂), (2) Wood ash / basic slag, (3) Organic matter addition (buffers Al³⁺), (4) Use of non-acidifying nitrate fertilizers, (5) Growing acid-tolerant crops/varieties, (6) Controlled drainage/flooding where appropriate.',
        ],
      },
      {
        id: 'ch3-q5',
        chapterId: 'ch-3',
        code: 'Q5',
        prompt:
          'Define Liming. State the purpose, common liming materials, and effects of liming on soil properties (Chemical, Physical, Biological).',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'Major 5-mark topic skipped in Spring 2026—top candidate to rotate in.',
        recallPrompt: 'Name 4 common liming materials and summarize Chemical, Physical, and Biological effects.',
        recallPoints: [
          'Common materials: Calcite (CaCO₃), Dolomite (CaMg(CO₃)₂), Quicklime (CaO), Slaked lime (Ca(OH)₂), Marl & Basic slag.',
          'Chemical effects: Raises soil pH, precipitates toxic Al³⁺/Mn²⁺, increases P, Ca, Mg, Mo availability, raises %BS.',
          'Physical effects: Promotes flocculation and granulation, improves aeration and infiltration.',
          'Biological effects: Stimulates nitrifying bacteria, Rhizobium N-fixation, earthworms, and organic matter mineralization.',
        ],
        formulaOrMnemonic: 'CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂ → Ca²⁺ + 2OH⁻ (neutralizes H⁺)',
      },
      {
        id: 'ch3-q1',
        chapterId: 'ch-3',
        code: 'Q1',
        prompt: 'Develop a concept: "Soil acts as a natural buffer" (Buffering capacity, mechanism & factors).',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 1',
        recallPrompt: 'Why do clay and organic soils require far more lime than sandy soils at the same pH?',
        recallPoints: [
          'Buffering capacity: Ability of soil to resist abrupt pH changes when acid or base is added.',
          'Mechanism: Dynamic equilibrium between active (solution H⁺) and reserve/exchangeable (H⁺, Al³⁺, hydroxy-Al on colloids) pools.',
          'Factors: Clay content & mineral type (2:1 > 1:1), Organic matter content, CEC, and carbonate/phosphate weak-acid systems.',
        ],
      },
      {
        id: 'ch3-q3',
        chapterId: 'ch-3',
        code: 'Q3',
        prompt: 'Define Soil pH and classify the different types of soil acidity (Active, Exchangeable, Residual, Potential, Organic).',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'high',
        priorityLabel: 'Priority 2',
        recallPrompt: 'Distinguish Active, Exchangeable (Salt-replaceable), and Residual acidity.',
        recallPoints: [
          'Soil pH: Negative logarithm of hydrogen ion activity in the soil solution (pH = −log₁₀[H⁺]).',
          'Active acidity: H⁺ ions freely present in the soil solution (measured directly by pH meter).',
          'Exchangeable acidity: H⁺ and Al³⁺ held on negatively charged colloidal exchange sites (displaced by neutral salts like KCl).',
          'Residual acidity: Non-exchangeable bound H⁺ and Al-hydroxy polymers fixed in clay interlayers/OM (only neutralized by lime).',
          'Potential acidity = Exchangeable + Residual acidity.',
        ],
      },
      {
        id: 'ch3-q4',
        chapterId: 'ch-3',
        code: 'Q4',
        prompt: 'Evaluate the effects/problems of soil acidity on crop growth and soil fertility.',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'medium',
        priorityLabel: 'Priority 3',
        recallPrompt: 'Which toxicities increase and which nutrients become deficient below pH 5.5?',
        recallPoints: [
          'Metal toxicities: Al³⁺ (stunts root elongation), Mn²⁺, and Fe²⁺ reach toxic concentrations.',
          'Nutrient deficiencies: P gets fixed by Fe/Al oxides; Ca²⁺, Mg²⁺, K⁺, and Mo availability drops sharply.',
          'Microbial suppression: Nitrification and symbiotic N₂-fixation slow down while fungal pathogens thrive.',
        ],
      },
    ],
  },
  {
    id: 'ch-4',
    number: 4,
    title: 'Submerged Soil & Soil Solution',
    subtitle: 'Paddy redox sequences, Eh ranges, pH convergence & nutrient dynamics',
    questions: [
      {
        id: 'ch4-q2',
        chapterId: 'ch-4',
        code: 'Q2',
        prompt: 'Analyze the sequence of chemical reactions occurred in a paddy field under submerged condition.',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'The #1 most important question in Chapter 4. Memorize Eh ranges, balanced equations, bacteria names, and mnemonic: "Only Nice Men Find Sweet Corn".',
        recallPrompt: 'Recite the 6 sequential electron acceptors in flooded paddy soil from highest to lowest Eh.',
        recallPoints: [
          '1. O₂ depletion (+600 to +300 mV): Aerobic respiration stops within hours/days.',
          '2. Nitrate reduction (+250 to +200 mV): NO₃⁻ → N₂/N₂O (Denitrification via Pseudomonas, Bacillus).',
          '3. Manganese reduction (+200 mV): MnO₂ (Mn⁴⁺) → Mn²⁺ (soluble).',
          '4. Iron reduction (+120 to +100 mV): Fe(OH)₃ (Fe³⁺) → Fe²⁺ (gley/blue-grey color).',
          '5. Sulfate reduction (−150 mV): SO₄²⁻ → H₂S (Desulfovibrio, rotten egg odor).',
          '6. Methanogenesis (−250 mV): CO₂ / acetate → CH₄ (Methanogenic archaea).',
        ],
        formulaOrMnemonic: '"Only Nice Men Find Sweet Corn" → O₂ · NO₃⁻ · Mn⁴⁺ · Fe³⁺ · SO₄²⁻ · CO₂',
      },
      {
        id: 'ch4-q4',
        chapterId: 'ch-4',
        code: 'Q4',
        prompt: 'Explain the characteristics, pH changes (acidic vs. alkaline soils), and nutrient availability changes in submerged soil.',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'Very high probability predicted question covering soil chemistry changes after flooding.',
        recallPrompt: 'Why do both acidic and alkaline soils converge toward pH 6.5–7.2 after submergence?',
        recallPoints: [
          'Acid soils increase in pH: Reduction of Fe(OH)₃ and MnO₂ consumes H⁺ ions (Fe(OH)₃ + 3H⁺ + e⁻ → Fe²⁺ + 3H₂O).',
          'Alkaline/calcareous soils decrease in pH: Accumulation of respiratory CO₂ forms carbonic acid (H₂CO₃) which lowers pH.',
          'Nutrient availability shifts: P availability increases (Fe³⁺-P reduced to soluble Fe²⁺-P), NH₄⁺ accumulates, Fe²⁺ & Mn²⁺ increase, while Zn²⁺ and NO₃⁻ availability decrease.',
        ],
      },
      {
        id: 'ch4-q1',
        chapterId: 'ch-4',
        code: 'Q1',
        prompt: 'Briefly describe the process of ammonia accumulation and denitrification in submerged soil (include equations & bacteria: Bacillus, Pseudomonas).',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 1',
        recallPrompt: 'Why does mineralization stop at NH₄⁺ in submerged soil while NO₃⁻ is lost?',
        recallPoints: [
          'Ammonia accumulation: Heterotrophic mineralization of organic N continues anaerobically, but nitrification (NH₄⁺ → NO₃⁻) halts without O₂, causing NH₄⁺ to accumulate.',
          'Denitrification: Facultative anaerobes (Bacillus, Pseudomonas, Paracoccus) reduce NO₃⁻ → NO₂⁻ → NO → N₂O → N₂ gas when O₂ is depleted.',
        ],
        formulaOrMnemonic: '4NO₃⁻ + 5CH₂O + 4H⁺ → 2N₂↑ + 5CO₂ + 7H₂O',
      },
      {
        id: 'ch4-q3',
        chapterId: 'ch-4',
        code: 'Q3',
        prompt: 'Define submerged soils, classify kinds (Waterlogged, Marsh, Paddy, Subaquatic), and describe its characteristic profile.',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'high',
        priorityLabel: 'Priority 2',
        recallPrompt: 'What are the 4 types of submerged soils and the two distinct zones in a paddy soil profile?',
        recallPoints: [
          'Kinds: Waterlogged soils, Marsh/swamp soils, Paddy (rice) soils, Subaquatic/sediment soils.',
          'Profile differentiation: Thin oxidized surface layer (0–1 cm, brown/reddish, aerobic, NO₃⁻ stable) over a thick reduced plow layer (blue-grey/gley, anaerobic, Fe²⁺ & NH₄⁺ stable).',
        ],
      },
      {
        id: 'ch4-q6',
        chapterId: 'ch-4',
        code: 'Q6',
        prompt: 'Define Soil Solution, state its composition, and evaluate its importance.',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'medium',
        priorityLabel: 'Priority 3',
        recallPrompt: 'What makes the soil solution the immediate dynamic medium for plant nutrition?',
        recallPoints: [
          'Definition: Aqueous liquid phase of soil containing dissolved inorganic ions, organic solutes, and dissolved gases.',
          'Composition: Major cations (Ca²⁺, Mg²⁺, K⁺, Na⁺, NH₄⁺), anions (NO₃⁻, SO₄²⁻, Cl⁻, HCO₃⁻, H₂PO₄⁻), silicic acid, and dissolved O₂/CO₂.',
          'Importance: Sole immediate source of nutrients for root uptake, governs osmotic potential, mediates weathering and leaching.',
        ],
      },
      {
        id: 'ch4-q5',
        chapterId: 'ch-4',
        code: 'Q5',
        prompt: 'Define Redox Potential (Eh) with the Nernst equation and list factors affecting soil reduction.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'medium',
        priorityLabel: 'Priority 4',
        recallPrompt: 'Write the Nernst equation for Eh and list 4 factors controlling how fast Eh drops.',
        recallPoints: [
          'Redox Potential (Eh): Quantitative measure (in mV) of electron availability / tendency of a soil to accept or donate electrons.',
          'Factors affecting reduction: (1) Presence of readily decomposable organic matter, (2) Nature and amount of electron acceptors (NO₃⁻, Mn⁴⁺, Fe³⁺), (3) Soil temperature (microbial speed), (4) Submergence duration & pH.',
        ],
        formulaOrMnemonic: 'Eh = E₀ + (RT / nF) ln([Ox] / [Red])',
      },
    ],
  },
  {
    id: 'ch-5',
    number: 5,
    title: 'Soil Water',
    subtitle: 'High Alert — Unasked in Spring 2026',
    isHighAlert: true,
    questions: [
      {
        id: 'ch5-q2',
        chapterId: 'ch-5',
        code: 'Q2',
        prompt:
          'Classify soil water with atmospheric tension (bar) and pore-space percentages, and describe each class (Vapour, Hygroscopic, Capillary, Gravitational).',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        note: 'Core Soil Physics classification table—essential to memorize exact bar values (0–1/3, 1/3–15, 15–31, 31–1000, 1000–10000).',
        recallPrompt: 'Match the 4 physical classes of soil water with their exact bar tension ranges.',
        recallPoints: [
          'Gravitational (Free) water: 0 to 1/3 bar (0 to 0.33 atm) — drains rapidly from macropores under gravity; largely unavailable.',
          'Capillary water: 1/3 to 31 bar (available fraction: 1/3 to 15 bar; unavailable outer/inner film: 15 to 31 bar) — held in micropores; primary plant-available water.',
          'Hygroscopic water: 31 to 10,000 bar (31–1000 bar inner film + up to 10,000 bar at oven dry) — tightly adsorbed to clay surfaces; non-liquid & unavailable.',
          'Water Vapour: Present in soil air pores (>31 bar equilibrium); moves via vapor pressure gradients.',
        ],
        formulaOrMnemonic: '0–1/3 (Grav) · 1/3–15 (Avail Cap) · 15–31 (Unavail Cap) · 31–1000 / 1000–10000 (Hygro)',
      },
      {
        id: 'ch5-q3',
        chapterId: 'ch-5',
        code: 'Q3',
        prompt:
          'Define the Soil Water Constants (Saturation, Field capacity, Wilting point, Hygroscopic coefficient, Air/Oven dry) and list methods of measuring soil water.',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'must-come',
        priorityLabel: 'Must Come',
        recallPrompt: 'State the tension (bar) at each moisture constant and 4 soil moisture measurement methods.',
        recallPoints: [
          'Maximum Water Holding Capacity (Saturation): 0 bar — all macro and micropores filled with water.',
          'Field Capacity (FC): 1/3 bar (0.33 bar) — moisture remaining 2–3 days after thorough wetting and free drainage.',
          'Permanent Wilting Point (PWP): 15 bar — moisture at which plants wilt permanently and cannot recover overnight.',
          'Hygroscopic Coefficient: 31 bar — water adsorbed from a saturated atmosphere (98% RH).',
          'Air-dry (~1,000 bar) & Oven-dry (~10,000 bar at 105 °C for 24 h).',
          'Measurement methods: Gravimetric (oven-dry), Tensiometer, Gypsum/resistance block, Neutron scattering probe, TDR.',
        ],
      },
      {
        id: 'ch5-q6',
        chapterId: 'ch-5',
        code: 'Q6',
        prompt: 'Explain ET, PET, AET, and Crop Factor (Kc). Mention factors affecting ET and methods of ET determination (Direct & Indirect).',
        marksLabel: '5 Marks',
        marksNumeric: 5,
        priority: 'high',
        priorityLabel: 'Priority 1',
        recallPrompt: 'Define the relationship between AET, PET, and Kc, plus direct vs. indirect measurement.',
        recallPoints: [
          'ET (Evapotranspiration): Combined water loss via soil surface evaporation (E) and plant transpiration (T).',
          'PET vs. AET: PET is maximum ET under non-limiting soil moisture; AET is actual ET under prevailing moisture/crop stress.',
          'Crop Factor (Kc): Ratio AET / PET (or ETc / ETo) varying with crop growth stage.',
          'Direct methods: Lysimeter, Soil moisture depletion, Field plot water balance; Indirect: Blaney-Criddle, Thornthwaite, Penman-Monteith, Pan evaporation.',
        ],
        formulaOrMnemonic: 'ETc = Kc × ETo',
      },
      {
        id: 'ch5-q5',
        chapterId: 'ch-5',
        code: 'Q5',
        prompt: 'Define Soil Water Potential (ψ) and explain its components (ψm, ψg, ψo, ψp).',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'high',
        priorityLabel: 'Priority 2',
        recallPrompt: 'Write the total soil water potential equation and indicate the sign (+ or −) of each component.',
        recallPoints: [
          'Matric potential (ψm): Always negative in unsaturated soils; caused by capillary and adsorptive forces.',
          'Gravitational potential (ψg): Positive or negative depending on reference elevation.',
          'Osmotic/Solute potential (ψo): Negative; caused by dissolved salts lowering free energy.',
          'Pressure/Submergence potential (ψp): Positive under saturated hydrostatic head below a water table.',
        ],
        formulaOrMnemonic: 'ψt = ψm + ψg + ψo + ψp',
      },
      {
        id: 'ch5-q4',
        chapterId: 'ch-5',
        code: 'Q4',
        prompt: 'Analyze the factors affecting soil water retention (Texture, Structure, OM, Density, Temp, Salt, Depth, Clay type).',
        marksLabel: '4 Marks',
        marksNumeric: 4,
        priority: 'medium',
        priorityLabel: 'Priority 3',
        recallPrompt: 'How do Texture, Organic Matter, Compaction (Bulk Density), and Temperature alter water retention?',
        recallPoints: [
          'Texture & Clay type: Clayey soils retain more water than sandy soils; 2:1 Smectite > 1:1 Kaolinite.',
          'Structure & OM: Granular aggregation and high organic matter boost porosity and available water capacity.',
          'Bulk Density: Compaction destroys macropores (reduces saturation/drainage) while slightly shifting micropore fraction.',
          'Temperature & Salts: Higher temperature lowers surface tension (less retention); salts alter osmotic retention.',
        ],
      },
      {
        id: 'ch5-q1',
        chapterId: 'ch-5',
        code: 'Q1',
        prompt: 'Define soil water. List the sources and losses of soil water.',
        marksLabel: '3 Marks',
        marksNumeric: 3,
        priority: 'medium',
        priorityLabel: 'Priority 4',
        recallPrompt: 'Enumerate 4 primary sources and 4 primary pathways of water loss from the root zone.',
        recallPoints: [
          'Sources: Precipitation (rain/snow), Irrigation, Capillary rise from shallow water table, Condensation/vapour sorption.',
          'Losses: Evaporation (E), Transpiration (T), Deep percolation / drainage, Surface runoff.',
        ],
      },
    ],
  },
];

export interface MuscoviteLayer {
  id: string;
  label: string;
  atoms: string;
  role: string;
  detail: string;
  colorClass: string;
}

export const MUSCOVITE_LAYERS: MuscoviteLayer[] = [
  {
    id: 'top-basal',
    label: 'Upper Tetrahedral Basal Plane',
    atoms: '6(O)',
    role: 'Siloxane basal oxygen plane',
    detail: 'Six oxygen atoms form hexagonal rings facing the interlayer space. Carries net negative charge from Si⁴⁺ → Al³⁺ substitution below.',
    colorClass: 'bg-sky-50 border-sky-300 text-sky-900',
  },
  {
    id: 'top-si',
    label: 'Upper Tetrahedral Cation Plane',
    atoms: '4(Si) [~1 Al³⁺ substitution]',
    role: 'SiO₄ tetrahedral network',
    detail: 'Four silicon cations (with 1 in 4 substituted by Al³⁺). This tetrahedral isomorphous substitution sits close to the surface, locking K⁺ strongly.',
    colorClass: 'bg-sky-100/80 border-sky-400 text-sky-950',
  },
  {
    id: 'top-apical',
    label: 'Upper Apical O / OH Junction',
    atoms: '4(O), 2(OH)',
    role: 'Shared tetrahedral–octahedral interface',
    detail: 'Four apical oxygens link the silica tetrahedra to the central alumina octahedra, alongside two unshared hydroxyl (OH⁻) groups.',
    colorClass: 'bg-teal-50 border-teal-300 text-teal-900',
  },
  {
    id: 'oct-al',
    label: 'Central Dioctahedral Alumina Sheet',
    atoms: '4(Al)',
    role: 'Octahedral core (2/3 sites filled)',
    detail: 'Four Al³⁺ ions occupy 2 out of every 3 octahedral cavities (dioctahedral arrangement typical of Muscovite, unlike trioctahedral Biotite).',
    colorClass: 'bg-emerald-50 border-emerald-400 text-emerald-950',
  },
  {
    id: 'bot-apical',
    label: 'Lower Apical O / OH Junction',
    atoms: '4(O), 2(OH)',
    role: 'Shared octahedral–tetrahedral interface',
    detail: 'Symmetric mirror plane connecting the central Al sheet to the lower silica tetrahedral sheet.',
    colorClass: 'bg-teal-50 border-teal-300 text-teal-900',
  },
  {
    id: 'bot-si',
    label: 'Lower Tetrahedral Cation Plane',
    atoms: '4(Si)',
    role: 'SiO₄ tetrahedral network',
    detail: 'Inverted lower silica sheet completing the 2:1 (two silica, one alumina) structural unit (~10 Å c-spacing).',
    colorClass: 'bg-sky-100/80 border-sky-400 text-sky-950',
  },
  {
    id: 'bot-basal',
    label: 'Lower Tetrahedral Basal Plane',
    atoms: '6(O)',
    role: 'Siloxane basal oxygen plane',
    detail: 'Hexagonal oxygen rings align directly opposite the next 2:1 layer’s basal plane to trap K⁺ ions.',
    colorClass: 'bg-sky-50 border-sky-300 text-sky-900',
  },
  {
    id: 'interlayer-k',
    label: 'Interlayer Potassium Bridge',
    atoms: '1(K⁺)',
    role: 'Non-expanding electrostatic key',
    detail: 'Un-hydrated K⁺ ion fits snugly into the 12-coordinated hexagonal oxygen pockets of adjacent 2:1 layers, preventing water entry and swelling.',
    colorClass: 'bg-amber-50 border-amber-400 text-amber-950',
  },
];

export interface RedoxStage {
  step: number;
  mnemonicWord: string;
  system: string;
  ehRange: string;
  ehMid: number;
  equation: string;
  microbes: string;
  soilEffect: string;
}

export const REDOX_SEQUENCE: RedoxStage[] = [
  {
    step: 1,
    mnemonicWord: 'Only',
    system: 'Oxygen Depletion (O₂ → H₂O)',
    ehRange: '+600 to +300 mV',
    ehMid: 450,
    equation: 'O₂ + 4H⁺ + 4e⁻ → 2H₂O',
    microbes: 'Obligate aerobes (exhausted within hours/days of flooding)',
    soilEffect: 'Aerobic respiration halts; soil switches from oxic to anoxic conditions.',
  },
  {
    step: 2,
    mnemonicWord: 'Nice',
    system: 'Nitrate Reduction / Denitrification (NO₃⁻ → N₂)',
    ehRange: '+250 to +200 mV',
    ehMid: 225,
    equation: '2NO₃⁻ + 12H⁺ + 10e⁻ → N₂↑ + 6H₂O',
    microbes: 'Facultative anaerobes: Pseudomonas, Bacillus, Paracoccus',
    soilEffect: 'Nitrate fertilizer is lost rapidly as N₂/N₂O gas; NH₄⁺ becomes the preferred paddy N source.',
  },
  {
    step: 3,
    mnemonicWord: 'Men',
    system: 'Manganese Reduction (Mn⁴⁺ → Mn²⁺)',
    ehRange: '+200 to +150 mV',
    ehMid: 180,
    equation: 'MnO₂ + 4H⁺ + 2e⁻ → Mn²⁺ + 2H₂O',
    microbes: 'Facultative manganese-reducing bacteria',
    soilEffect: 'Insoluble dark Mn(IV) oxides dissolve into plant-available (and potentially excessive) Mn²⁺.',
  },
  {
    step: 4,
    mnemonicWord: 'Find',
    system: 'Iron Reduction (Fe³⁺ → Fe²⁺)',
    ehRange: '+120 to +100 mV',
    ehMid: 110,
    equation: 'Fe(OH)₃ + 3H⁺ + e⁻ → Fe²⁺ + 3H₂O',
    microbes: 'Anaerobic iron-reducing bacteria (Geobacter, Shewanella)',
    soilEffect: 'Consumes H⁺ (raising acid soil pH toward ~6.8), releases occluded P, and turns soil grey-blue (gleying).',
  },
  {
    step: 5,
    mnemonicWord: 'Sweet',
    system: 'Sulfate Reduction (SO₄²⁻ → H₂S)',
    ehRange: '−100 to −150 mV',
    ehMid: -150,
    equation: 'SO₄²⁻ + 10H⁺ + 8e⁻ → H₂S↑ + 4H₂O',
    microbes: 'Obligate anaerobes: Desulfovibrio, Desulfotomaculum',
    soilEffect: 'Produces H₂S (rotten-egg odor), can cause rice root toxicity (akiochi) or precipitate ZnS/FeS.',
  },
  {
    step: 6,
    mnemonicWord: 'Corn',
    system: 'Methanogenesis (CO₂ → CH₄)',
    ehRange: '−200 to −250 mV',
    ehMid: -250,
    equation: 'CO₂ + 8H⁺ + 8e⁻ → CH₄↑ + 2H₂O',
    microbes: 'Methanogenic archaea (Methanobacterium, Methanosarcina)',
    soilEffect: 'Final reduction stage in strongly anaerobic paddy soils; generates methane emissions.',
  },
];

export interface WaterTensionBand {
  id: string;
  className: string;
  subLabel: string;
  barRange: string;
  constantMarker: string;
  availability: string;
  poreLocation: string;
  description: string;
}

export const WATER_TENSION_BANDS: WaterTensionBand[] = [
  {
    id: 'grav',
    className: 'Gravitational (Free) Water',
    subLabel: 'Saturation to Field Capacity',
    barRange: '0 – 1/3 bar',
    constantMarker: '0 bar (Saturation) → 0.33 bar (Field Capacity)',
    availability: 'Largely unavailable (drains out in 24–72 h)',
    poreLocation: 'Macropores (> 0.06 mm)',
    description: 'Moves downward freely under gravity. Excess retention displaces soil air and causes oxygen stress to roots.',
  },
  {
    id: 'cap-avail',
    className: 'Available Capillary Water',
    subLabel: 'Field Capacity to Permanent Wilting Point',
    barRange: '1/3 – 15 bar',
    constantMarker: '0.33 bar (FC) → 15 bar (PWP)',
    availability: 'Readily plant-available water',
    poreLocation: 'Micropores (0.0002 – 0.06 mm)',
    description: 'Held against gravity by surface tension and matric forces. Represents the core reservoir for crop transpiration.',
  },
  {
    id: 'cap-unavail',
    className: 'Unavailable Capillary Water',
    subLabel: 'Wilting Point to Hygroscopic Coefficient',
    barRange: '15 – 31 bar',
    constantMarker: '15 bar (PWP) → 31 bar (Hygroscopic Coeff.)',
    availability: 'Unavailable to most crops',
    poreLocation: 'Finest micropores & thin outer films',
    description: 'Tension exceeds root suction capacity (~15 bar), so plants permanently wilt and cannot recover even in humid air.',
  },
  {
    id: 'hygro-inner',
    className: 'Hygroscopic Water (Inner Film)',
    subLabel: 'Hygroscopic Coefficient to Air-Dry',
    barRange: '31 – 1,000 bar',
    constantMarker: '31 bar → ~1,000 bar (Air-Dry)',
    availability: 'Unavailable · Non-liquid adsorbed film',
    poreLocation: 'Clay & humus colloid surfaces',
    description: 'Adsorbed electrostatically as a tightly bound monomolecular/bimolecular layer; moves primarily as vapor.',
  },
  {
    id: 'hygro-oven',
    className: 'Residual Hygroscopic / Vapour',
    subLabel: 'Air-Dry to Oven-Dry',
    barRange: '1,000 – 10,000 bar',
    constantMarker: '~1,000 bar (Air-Dry) → 10,000 bar (Oven-Dry 105 °C)',
    availability: 'Unavailable · Removed only at 105 °C for 24 h',
    poreLocation: 'Adsorbed directly on mineral exchange surfaces',
    description: 'Driven off only during laboratory gravimetric oven drying at 105 °C to establish dry soil reference weight.',
  },
];
