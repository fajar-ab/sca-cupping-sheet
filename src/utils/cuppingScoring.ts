import { CupState, CuppingSample, CuppingSession } from '../types/cupping';

export const SCA_SCALE_VALUES: number[] = Array.from({ length: 17 }, (_, i) => 6 + i * 0.25);

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createEmptySample(sampleNo = ''): CuppingSample {
  return {
    id: createId(),
    sampleNo,
    roastLevel: null,
    fragranceAroma: null,
    dryIntensity: null,
    breakIntensity: null,
    qualitiesLine1: '',
    qualitiesLine2: '',
    flavor: null,
    aftertaste: null,
    acidity: null,
    acidityIntensity: null,
    body: null,
    bodyLevel: null,
    uniformityCups: ['none', 'none', 'none', 'none', 'none'],
    balance: null,
    cleanCupCups: ['none', 'none', 'none', 'none', 'none'],
    sweetnessCups: ['none', 'none', 'none', 'none', 'none'],
    overall: null,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: '',
  };
}

export function createEmptySession(): CuppingSession {
  const today = new Date().toISOString().split('T')[0];
  return {
    id: createId(),
    name: '',
    date: today,
    tableNo: '',
    samples: [createEmptySample(''), createEmptySample('')],
    updatedAt: new Date().toISOString(),
  };
}

const DEMO_SAMPLE_TEMPLATES: Array<Omit<CuppingSample, 'id'>> = [
  {
    sampleNo: 'GAYO-WASH-01',
    roastLevel: 2,
    fragranceAroma: 8.5,
    dryIntensity: 4,
    breakIntensity: 4,
    qualitiesLine1: 'Floral, Jasmine, Brown Sugar',
    qualitiesLine2: 'Sweet Lime, Cocoa Nib',
    flavor: 8.5,
    aftertaste: 8.25,
    acidity: 8.5,
    acidityIntensity: 4,
    body: 8.25,
    bodyLevel: 3,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.5,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.5,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: 'Bright citrus acidity with clean silky mouthfeel and lingering sweet caramel finish.',
  },
  {
    sampleNo: 'FLORES-NAT-02',
    roastLevel: 3,
    fragranceAroma: 8.25,
    dryIntensity: 4,
    breakIntensity: 5,
    qualitiesLine1: 'Ripe Jackfruit, Berry Jam',
    qualitiesLine2: 'Dark Chocolate, Spice',
    flavor: 8.25,
    aftertaste: 8.0,
    acidity: 8.0,
    acidityIntensity: 3,
    body: 8.5,
    bodyLevel: 4,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.0,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'fail'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.25,
    defectType: 'taint',
    defectCups: 1,
    defectIntensity: 2,
    notes: 'Syrupy heavy body with tropical fruit sweetness; slight ferment phenol taint in cup 5.',
  },
  {
    sampleNo: 'TORAJA-HNY-03',
    roastLevel: 2,
    fragranceAroma: 8.25,
    dryIntensity: 3,
    breakIntensity: 4,
    qualitiesLine1: 'Molasses, Red Plum, Clove',
    qualitiesLine2: 'Roasted Almond, Honey',
    flavor: 8.5,
    aftertaste: 8.25,
    acidity: 8.25,
    acidityIntensity: 3,
    body: 8.5,
    bodyLevel: 4,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.25,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.5,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: 'Structured sweetness with creamy body and balanced stone fruit acidity.',
  },
  {
    sampleNo: 'JAVA-PRE-04',
    roastLevel: 3,
    fragranceAroma: 8.0,
    dryIntensity: 3,
    breakIntensity: 3,
    qualitiesLine1: 'Lemon Tea, Cane Sugar',
    qualitiesLine2: 'Milk Chocolate, Cedar',
    flavor: 8.0,
    aftertaste: 7.75,
    acidity: 8.0,
    acidityIntensity: 3,
    body: 8.0,
    bodyLevel: 3,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.0,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.0,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: 'Clean and approachable cup with mild black tea and cocoa notes.',
  },
  {
    sampleNo: 'KINTAMANI-05',
    roastLevel: 2,
    fragranceAroma: 8.5,
    dryIntensity: 4,
    breakIntensity: 4,
    qualitiesLine1: 'Tangerine, Orange Blossom',
    qualitiesLine2: 'Honeycomb, Green Apple',
    flavor: 8.5,
    aftertaste: 8.5,
    acidity: 8.75,
    acidityIntensity: 4,
    body: 8.0,
    bodyLevel: 2,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.5,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.5,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: 'Vibrant mandarin orange brightness with crisp malic clarity.',
  },
  {
    sampleNo: 'WAMENA-06',
    roastLevel: 2,
    fragranceAroma: 8.75,
    dryIntensity: 5,
    breakIntensity: 4,
    qualitiesLine1: 'Bergamot, White Peach',
    qualitiesLine2: 'Vanilla Bean, Caramel',
    flavor: 8.75,
    aftertaste: 8.5,
    acidity: 8.5,
    acidityIntensity: 4,
    body: 8.5,
    bodyLevel: 3,
    uniformityCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    balance: 8.75,
    cleanCupCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    sweetnessCups: ['pass', 'pass', 'pass', 'pass', 'pass'],
    overall: 8.75,
    defectType: null,
    defectCups: 0,
    defectIntensity: 0,
    notes: 'High-clarity floral aromatics with velvety texture and long sweet finish.',
  },
];

export function isSampleEmpty(sample: CuppingSample): boolean {
  const hasCups =
    sample.uniformityCups.some((c) => c !== 'none') ||
    sample.cleanCupCups.some((c) => c !== 'none') ||
    sample.sweetnessCups.some((c) => c !== 'none');

  return (
    !sample.sampleNo.trim() &&
    sample.roastLevel === null &&
    sample.fragranceAroma === null &&
    sample.dryIntensity === null &&
    sample.breakIntensity === null &&
    !sample.qualitiesLine1.trim() &&
    !sample.qualitiesLine2.trim() &&
    sample.flavor === null &&
    sample.aftertaste === null &&
    sample.acidity === null &&
    sample.acidityIntensity === null &&
    sample.body === null &&
    sample.bodyLevel === null &&
    sample.balance === null &&
    sample.overall === null &&
    !hasCups &&
    sample.defectCups === 0 &&
    sample.defectIntensity === 0 &&
    !sample.notes.trim()
  );
}

function cloneDemoTemplate(templateIndex: number, existingId?: string): CuppingSample {
  const tpl = DEMO_SAMPLE_TEMPLATES[templateIndex % DEMO_SAMPLE_TEMPLATES.length];
  const cycle = Math.floor(templateIndex / DEMO_SAMPLE_TEMPLATES.length);
  return {
    ...tpl,
    id: existingId ?? createId(),
    sampleNo: cycle > 0 ? `${tpl.sampleNo}-${cycle + 1}` : tpl.sampleNo,
    uniformityCups: [...tpl.uniformityCups] as CuppingSample['uniformityCups'],
    cleanCupCups: [...tpl.cleanCupCups] as CuppingSample['cleanCupCups'],
    sweetnessCups: [...tpl.sweetnessCups] as CuppingSample['sweetnessCups'],
  };
}

export function populateDemoIntoSession(current: CuppingSession): {
  session: CuppingSession;
  filledCount: number;
  appended: boolean;
} {
  const today = new Date().toISOString().split('T')[0];
  const usedNos = new Set(
    current.samples.map((s) => s.sampleNo.trim().toUpperCase()).filter(Boolean)
  );

  let nextTemplateCursor = 0;
  const pickNextTemplateIndex = () => {
    for (let tries = 0; tries < DEMO_SAMPLE_TEMPLATES.length * 3; tries++) {
      const idx = nextTemplateCursor++;
      const candidate = cloneDemoTemplate(idx).sampleNo.toUpperCase();
      if (!usedNos.has(candidate)) {
        usedNos.add(candidate);
        return idx;
      }
    }
    return nextTemplateCursor++;
  };

  let filledCount = 0;
  const nextSamples = current.samples.map((sample) => {
    if (isSampleEmpty(sample)) {
      filledCount++;
      return cloneDemoTemplate(pickNextTemplateIndex(), sample.id);
    }
    return sample;
  });

  let appended = false;
  if (filledCount === 0) {
    nextSamples.push(cloneDemoTemplate(pickNextTemplateIndex()));
    appended = true;
  }

  return {
    session: {
      ...current,
      name: current.name.trim() ? current.name : 'Raka Pratama (Q-Grader)',
      date: current.date || today,
      tableNo: current.tableNo.trim() ? current.tableNo : 'T-01',
      samples: nextSamples,
      updatedAt: new Date().toISOString(),
    },
    filledCount,
    appended,
  };
}

export function calculateCupArrayScore(cups: [CupState, CupState, CupState, CupState, CupState]): number | null {
  const hasAnyMarked = cups.some((c) => c !== 'none');
  if (!hasAnyMarked) {
    return null;
  }
  return cups.reduce((sum, cup) => sum + (cup === 'pass' ? 2 : 0), 0);
}

export interface SampleScoreBreakdown {
  fragranceAroma: number | null;
  flavor: number | null;
  aftertaste: number | null;
  acidity: number | null;
  body: number | null;
  uniformity: number | null;
  balance: number | null;
  cleanCup: number | null;
  sweetness: number | null;
  overall: number | null;
  defects: number;
  totalScore: number | null;
  finalScore: number | null;
  scoredCount: number;
  isComplete: boolean;
  classification: string;
}

export function getClassificationLabel(finalScore: number | null): string {
  if (finalScore === null) return 'Belum Dinilai';
  if (finalScore >= 90) return 'Outstanding (Specialty)';
  if (finalScore >= 85) return 'Excellent (Specialty)';
  if (finalScore >= 80) return 'Very Good (Specialty)';
  return 'Below Specialty';
}

export function calculateSampleScores(sample: CuppingSample): SampleScoreBreakdown {
  const uniformity = calculateCupArrayScore(sample.uniformityCups);
  const cleanCup = calculateCupArrayScore(sample.cleanCupCups);
  const sweetness = calculateCupArrayScore(sample.sweetnessCups);

  const parts = [
    sample.fragranceAroma,
    sample.flavor,
    sample.aftertaste,
    sample.acidity,
    sample.body,
    uniformity,
    sample.balance,
    cleanCup,
    sweetness,
    sample.overall,
  ];

  const scoredValues = parts.filter((v): v is number => v !== null && !Number.isNaN(v));
  const scoredCount = scoredValues.length;
  const isComplete = scoredCount === 10;

  const totalScore =
    scoredCount > 0 ? Math.round(scoredValues.reduce((acc, v) => acc + v, 0) * 100) / 100 : null;

  const defects = Math.max(0, (sample.defectCups || 0) * (sample.defectIntensity || 0));
  const finalScore =
    totalScore !== null ? Math.round((totalScore - defects) * 100) / 100 : null;

  return {
    fragranceAroma: sample.fragranceAroma,
    flavor: sample.flavor,
    aftertaste: sample.aftertaste,
    acidity: sample.acidity,
    body: sample.body,
    uniformity,
    balance: sample.balance,
    cleanCup,
    sweetness,
    overall: sample.overall,
    defects,
    totalScore,
    finalScore,
    scoredCount,
    isComplete,
    classification: isComplete ? getClassificationLabel(finalScore) : scoredCount > 0 ? 'Sebagian Terisi' : 'Belum Dinilai',
  };
}

export function formatScore(val: number | null): string {
  if (val === null || Number.isNaN(val)) return '';
  return val.toFixed(2);
}

export function roastLevelLabel(level: number | null): string {
  switch (level) {
    case 1:
      return 'Light';
    case 2:
      return 'Medium-Light';
    case 3:
      return 'Medium';
    case 4:
      return 'Medium-Dark';
    case 5:
      return 'Dark';
    default:
      return '-';
  }
}

export function exportSessionToCsv(session: CuppingSession): string {
  const headers = [
    'Cupper Name',
    'Date',
    'Table No',
    'Sample No',
    'Roast Level',
    'Fragrance/Aroma',
    'Dry Intensity',
    'Break Intensity',
    'Qualities',
    'Flavor',
    'Aftertaste',
    'Acidity',
    'Acidity Intensity',
    'Body',
    'Body Level',
    'Uniformity',
    'Balance',
    'Clean Cup',
    'Sweetness',
    'Overall',
    'Total Score',
    'Defect Type',
    'Defect Cups',
    'Defect Intensity',
    'Defects Subtract',
    'Final Score',
    'Classification',
    'Notes',
  ];

  const escapeCsv = (val: string | number | null | undefined): string => {
    const str = val === null || val === undefined ? '' : String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = session.samples.map((sample) => {
    const s = calculateSampleScores(sample);
    const qualities = [sample.qualitiesLine1, sample.qualitiesLine2].filter(Boolean).join(' / ');
    return [
      session.name,
      session.date,
      session.tableNo,
      sample.sampleNo,
      roastLevelLabel(sample.roastLevel),
      formatScore(s.fragranceAroma),
      sample.dryIntensity ?? '',
      sample.breakIntensity ?? '',
      qualities,
      formatScore(s.flavor),
      formatScore(s.aftertaste),
      formatScore(s.acidity),
      sample.acidityIntensity ?? '',
      formatScore(s.body),
      sample.bodyLevel ?? '',
      formatScore(s.uniformity),
      formatScore(s.balance),
      formatScore(s.cleanCup),
      formatScore(s.sweetness),
      formatScore(s.overall),
      formatScore(s.totalScore),
      sample.defectType ?? '',
      sample.defectCups,
      sample.defectIntensity,
      s.defects,
      formatScore(s.finalScore),
      s.classification,
      sample.notes,
    ].map(escapeCsv).join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}
