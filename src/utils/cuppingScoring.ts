import { CupState, CuppingSample, CuppingSession, DefectType } from '../types/cupping';

export const SCA_SCALE_VALUES: number[] = Array.from({ length: 17 }, (_, i) => 6 + i * 0.25);

export const SAMPLE_MARKER_COLORS = [
  '#C43E22',
  '#0F766E',
  '#B45309',
  '#4338CA',
  '#BE123C',
  '#0369A1',
  '#4D7C0F',
  '#7C3AED',
] as const;

export function getSampleColor(index: number): string {
  return SAMPLE_MARKER_COLORS[index % SAMPLE_MARKER_COLORS.length];
}

export function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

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
  const today = getLocalTodayIso();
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
  const today = getLocalTodayIso();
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
      name: current.name.trim() ? current.name : 'Fahmul Hidayat Hasibuan',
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

export interface CsvImportResult {
  ok: true;
  session: CuppingSession;
  sampleCount: number;
}

export interface CsvImportError {
  ok: false;
  error: string;
}

function parseCsvMatrix(rawText: string): string[][] {
  const text = rawText.replace(/^\uFEFF/, '');
  const firstLineEnd = text.search(/\r\n|\n|\r/);
  const firstLine = firstLineEnd >= 0 ? text.slice(0, firstLineEnd) : text;

  let commaCount = 0;
  let semiCount = 0;
  let headerQuotes = false;
  for (let i = 0; i < firstLine.length; i++) {
    const ch = firstLine[i];
    if (ch === '"') headerQuotes = !headerQuotes;
    else if (!headerQuotes && ch === ',') commaCount++;
    else if (!headerQuotes && ch === ';') semiCount++;
  }
  const delimiter = semiCount > commaCount ? ';' : ',';

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      if (row.some((c) => c.trim() !== '')) {
        rows.push(row);
      }
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  row.push(cell);
  if (row.some((c) => c.trim() !== '')) {
    rows.push(row);
  }

  return rows;
}

function parseRoastLevelValue(raw: string): { value: number | null; valid: boolean } {
  const norm = raw.trim().toLowerCase();
  if (!norm || norm === '-' || norm === '—') return { value: null, valid: true };
  if (norm === '1' || norm === 'light') return { value: 1, valid: true };
  if (norm === '2' || norm === 'medium-light' || norm === 'med-light') return { value: 2, valid: true };
  if (norm === '3' || norm === 'medium') return { value: 3, valid: true };
  if (norm === '4' || norm === 'medium-dark' || norm === 'med-dark') return { value: 4, valid: true };
  if (norm === '5' || norm === 'dark') return { value: 5, valid: true };
  return { value: null, valid: false };
}

function parseQuarterPointScore(raw: string): { value: number | null; valid: boolean } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-' || trimmed === '—') return { value: null, valid: true };
  const num = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(num) || num < 0 || num > 10) return { value: null, valid: false };
  const clamped = Math.min(10, Math.max(6, Math.round(num * 4) / 4));
  return { value: clamped, valid: true };
}

function parseLevelInt(raw: string, min: number, max: number): { value: number | null; valid: boolean } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-' || trimmed === '—') return { value: null, valid: true };
  const num = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(num) || num < min || num > max) return { value: null, valid: false };
  return { value: Math.round(num), valid: true };
}

function parseCupScoreToArray(raw: string): {
  cups: [CupState, CupState, CupState, CupState, CupState];
  valid: boolean;
} {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '-' || trimmed === '—') {
    return { cups: ['none', 'none', 'none', 'none', 'none'], valid: true };
  }
  const num = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(num) || num < 0 || num > 10) {
    return { cups: ['none', 'none', 'none', 'none', 'none'], valid: false };
  }
  const rounded = Math.min(10, Math.max(0, Math.round(num / 2) * 2));
  const passCount = rounded / 2;
  const cups: [CupState, CupState, CupState, CupState, CupState] = [
    'fail',
    'fail',
    'fail',
    'fail',
    'fail',
  ];
  for (let i = 0; i < passCount; i++) {
    cups[i] = 'pass';
  }
  return { cups, valid: true };
}

export function importSessionFromCsv(csvText: string): CsvImportResult | CsvImportError {
  if (!csvText || !csvText.trim()) {
    return { ok: false, error: 'File CSV kosong dan tidak berisi data.' };
  }
  if (csvText.includes('\u0000')) {
    return { ok: false, error: 'Format file tidak valid. Harap pilih file CSV teks yang benar.' };
  }

  const rows = parseCsvMatrix(csvText);
  if (rows.length === 0) {
    return { ok: false, error: 'File CSV tidak memiliki baris yang dapat dibaca.' };
  }
  if (rows.length < 2) {
    return { ok: false, error: 'File CSV hanya berisi header tanpa baris data sampel.' };
  }

  const headerIndex = new Map<string, number>();
  rows[0].forEach((col, idx) => {
    const key = col.trim().toLowerCase().replace(/\s+/g, ' ');
    if (key && !headerIndex.has(key)) {
      headerIndex.set(key, idx);
    }
  });

  const requiredMarkers = [
    'sample no',
    'fragrance/aroma',
    'flavor',
    'aftertaste',
    'acidity',
    'body',
    'uniformity',
    'balance',
    'clean cup',
    'sweetness',
    'overall',
    'final score',
  ];
  const matchedMarkers = requiredMarkers.filter((key) => headerIndex.has(key)).length;
  if (!headerIndex.has('sample no') || matchedMarkers < 3) {
    return {
      ok: false,
      error: 'Format kolom CSV tidak sesuai dengan format ekspor SCA Cupping.',
    };
  }

  const getCell = (row: string[], key: string): string => {
    const idx = headerIndex.get(key);
    return idx !== undefined && idx < row.length ? row[idx].trim() : '';
  };

  let sessionName = '';
  let sessionDate = '';
  let sessionTableNo = '';
  const importedSamples: CuppingSample[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const rowNumber = r + 1;

    const cupperName = getCell(row, 'cupper name');
    const rowDate = getCell(row, 'date');
    const rowTable = getCell(row, 'table no');
    if (!sessionName && cupperName) sessionName = cupperName;
    if (!sessionDate && rowDate) sessionDate = rowDate;
    if (!sessionTableNo && rowTable) sessionTableNo = rowTable;

    const roast = parseRoastLevelValue(getCell(row, 'roast level'));
    if (!roast.valid) {
      return {
        ok: false,
        error: `Nilai Roast Level tidak valid pada baris ke-${rowNumber}.`,
      };
    }

    const fragrance = parseQuarterPointScore(getCell(row, 'fragrance/aroma'));
    const flavor = parseQuarterPointScore(getCell(row, 'flavor'));
    const aftertaste = parseQuarterPointScore(getCell(row, 'aftertaste'));
    const acidity = parseQuarterPointScore(getCell(row, 'acidity'));
    const body = parseQuarterPointScore(getCell(row, 'body'));
    const balance = parseQuarterPointScore(getCell(row, 'balance'));
    const overall = parseQuarterPointScore(getCell(row, 'overall'));

    const scoreChecks: Array<[string, { value: number | null; valid: boolean }]> = [
      ['Fragrance/Aroma', fragrance],
      ['Flavor', flavor],
      ['Aftertaste', aftertaste],
      ['Acidity', acidity],
      ['Body', body],
      ['Balance', balance],
      ['Overall', overall],
    ];
    for (const [colName, res] of scoreChecks) {
      if (!res.valid) {
        return {
          ok: false,
          error: `Nilai skor ${colName} tidak valid pada baris ke-${rowNumber} (harus 6.00 – 10.00).`,
        };
      }
    }

    const dry = parseLevelInt(getCell(row, 'dry intensity'), 1, 5);
    const brk = parseLevelInt(getCell(row, 'break intensity'), 1, 5);
    const acidInt = parseLevelInt(getCell(row, 'acidity intensity'), 1, 5);
    const bodyLvl = parseLevelInt(getCell(row, 'body level'), 1, 5);
    if (!dry.valid || !brk.valid || !acidInt.valid || !bodyLvl.valid) {
      return {
        ok: false,
        error: `Nilai intensitas/level tidak valid pada baris ke-${rowNumber} (harus 1 – 5).`,
      };
    }

    const uniformity = parseCupScoreToArray(getCell(row, 'uniformity'));
    const cleanCup = parseCupScoreToArray(getCell(row, 'clean cup'));
    const sweetness = parseCupScoreToArray(getCell(row, 'sweetness'));
    if (!uniformity.valid || !cleanCup.valid || !sweetness.valid) {
      return {
        ok: false,
        error: `Nilai Uniformity/Clean Cup/Sweetness tidak valid pada baris ke-${rowNumber} (harus 0 – 10).`,
      };
    }

    const defectTypeRaw = getCell(row, 'defect type').toLowerCase();
    let defectType: DefectType = null;
    if (defectTypeRaw === 'taint') defectType = 'taint';
    else if (defectTypeRaw === 'fault') defectType = 'fault';
    else if (defectTypeRaw && defectTypeRaw !== '-' && defectTypeRaw !== '—') {
      return {
        ok: false,
        error: `Defect Type tidak valid pada baris ke-${rowNumber} (harus taint, fault, atau kosong).`,
      };
    }

    const defectCups = parseLevelInt(getCell(row, 'defect cups'), 0, 5);
    const defectIntensity = parseLevelInt(getCell(row, 'defect intensity'), 0, 10);
    if (!defectCups.valid || !defectIntensity.valid) {
      return {
        ok: false,
        error: `Jumlah cangkir/intensitas defect tidak valid pada baris ke-${rowNumber}.`,
      };
    }

    const qualitiesRaw = getCell(row, 'qualities');
    const slashIdx = qualitiesRaw.indexOf(' / ');
    const qualitiesLine1 = slashIdx >= 0 ? qualitiesRaw.slice(0, slashIdx).trim() : qualitiesRaw;
    const qualitiesLine2 = slashIdx >= 0 ? qualitiesRaw.slice(slashIdx + 3).trim() : '';

    importedSamples.push({
      id: createId(),
      sampleNo: getCell(row, 'sample no'),
      roastLevel: roast.value,
      fragranceAroma: fragrance.value,
      dryIntensity: dry.value,
      breakIntensity: brk.value,
      qualitiesLine1,
      qualitiesLine2,
      flavor: flavor.value,
      aftertaste: aftertaste.value,
      acidity: acidity.value,
      acidityIntensity: acidInt.value,
      body: body.value,
      bodyLevel: bodyLvl.value,
      uniformityCups: uniformity.cups,
      balance: balance.value,
      cleanCupCups: cleanCup.cups,
      sweetnessCups: sweetness.cups,
      overall: overall.value,
      defectType,
      defectCups: defectCups.value ?? 0,
      defectIntensity: defectIntensity.value ?? 0,
      notes: getCell(row, 'notes'),
    });
  }

  if (importedSamples.length === 0) {
    return { ok: false, error: 'Tidak ada baris sampel yang dapat diimpor dari file CSV.' };
  }

  const today = getLocalTodayIso();

  return {
    ok: true,
    sampleCount: importedSamples.length,
    session: {
      id: createId(),
      name: sessionName,
      date: sessionDate || today,
      tableNo: sessionTableNo,
      samples: importedSamples,
      updatedAt: new Date().toISOString(),
    },
  };
}

