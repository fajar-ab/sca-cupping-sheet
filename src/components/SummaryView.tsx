import React from 'react';
import { CuppingSession } from '../types/cupping';
import {
  calculateSampleScores,
  formatScore,
  roastLevelLabel,
} from '../utils/cuppingScoring';

interface SummaryViewProps {
  session: CuppingSession;
  onGoToForm: () => void;
}

const RADAR_AXES = [
  { key: 'fragranceAroma', label: 'Fragrance' },
  { key: 'flavor', label: 'Flavor' },
  { key: 'aftertaste', label: 'Aftertaste' },
  { key: 'acidity', label: 'Acidity' },
  { key: 'body', label: 'Body' },
  { key: 'balance', label: 'Balance' },
  { key: 'overall', label: 'Overall' },
] as const;

const SERIES_COLORS = [
  '#C43E22',
  '#18181B',
  '#0F766E',
  '#B45309',
  '#4338CA',
  '#BE123C',
  '#0369A1',
  '#4D7C0F',
];

export const SummaryView: React.FC<SummaryViewProps> = ({ session, onGoToForm }) => {
  const evaluated = session.samples.map((sample, idx) => ({
    sample,
    index: idx,
    scores: calculateSampleScores(sample),
    color: SERIES_COLORS[idx % SERIES_COLORS.length],
  }));

  const samplesWithAnyScore = evaluated.filter((item) => item.scores.scoredCount > 0);
  const completedSamples = evaluated.filter((item) => item.scores.isComplete);
  const rankableSamples = evaluated.filter((item) => item.scores.finalScore !== null);

  const highestSample = rankableSamples.reduce<(typeof evaluated)[0] | null>(
    (best, cur) =>
      !best || (cur.scores.finalScore ?? 0) > (best.scores.finalScore ?? 0) ? cur : best,
    null
  );

  // SVG Radar Geometry
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 104;
  const rings = [6, 7, 8, 9, 10];

  const getPoint = (axisIdx: number, scoreVal: number) => {
    const angle = (Math.PI * 2 * axisIdx) / RADAR_AXES.length - Math.PI / 2;
    const normalized = Math.max(0, Math.min(1, (scoreVal - 5.5) / 4.5));
    const r = normalized * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Header Summary Strip */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Ringkasan Skor Sesi Cupping
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 mt-1">
            <span>{session.name || 'Cupper belum diisi'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{session.date || 'Tanggal belum diisi'}</span>
            <span aria-hidden="true">·</span>
            <span>Meja {session.tableNo || '-'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{session.samples.length} sampel</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToForm}
          className="px-4 py-2 text-xs font-semibold text-zinc-900 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Kembali ke Formulir
        </button>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-zinc-200 p-5">
          <div className="text-xs font-medium text-zinc-500">Sampel Skor Tertinggi</div>
          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="font-display text-xl font-bold text-zinc-900 truncate">
              {highestSample
                ? highestSample.sample.sampleNo || `Sampel #${highestSample.index + 1}`
                : '—'}
            </span>
            <span className="font-mono-num text-xl font-bold text-[#C43E22]">
              {highestSample?.scores.finalScore !== null && highestSample
                ? formatScore(highestSample.scores.finalScore)
                : '—'}
            </span>
          </div>
          <div className="text-xs text-zinc-500 mt-1">
            {highestSample
              ? highestSample.scores.classification
              : 'Isi skor pada formulir untuk melihat peringkat'}
          </div>
        </div>

        <div className="bg-white border border-zinc-200 p-5">
          <div className="text-xs font-medium text-zinc-500">Rata-rata Final Score</div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-zinc-900">
            {rankableSamples.length > 0
              ? (
                  rankableSamples.reduce((acc, x) => acc + (x.scores.finalScore ?? 0), 0) /
                  rankableSamples.length
                ).toFixed(2)
              : '—'}
          </div>
          <div className="text-xs text-zinc-500 mt-1 tabular-nums">
            {samplesWithAnyScore.length} dari {session.samples.length} sampel sudah memiliki skor
          </div>
        </div>

        <div className="bg-white border border-zinc-200 p-5">
          <div className="text-xs font-medium text-zinc-500">Sampel Lolos Specialty (80+)</div>
          <div className="mt-2 font-mono-num text-2xl font-bold text-zinc-900">
            {completedSamples.filter((x) => (x.scores.finalScore ?? 0) >= 80).length} /{' '}
            {session.samples.length}
          </div>
          <div className="text-xs text-zinc-500 mt-1 tabular-nums">
            {completedSamples.length} sampel dinilai lengkap (10/10 atribut)
          </div>
        </div>
      </div>

      {/* Main Content Grid: Full 10-Attribute Comparison Table + Sensory Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* Comparison Table covering all 10 SCA attributes + Total + Defect + Final */}
        <div className="bg-white border border-zinc-200 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 text-[11px] font-semibold text-zinc-500 bg-zinc-50">
                <th className="py-3 px-3 whitespace-nowrap">Sample No.</th>
                <th className="py-3 px-2 whitespace-nowrap">Roast</th>
                <th className="py-3 px-2 text-right">Frag</th>
                <th className="py-3 px-2 text-right">Flav</th>
                <th className="py-3 px-2 text-right">After</th>
                <th className="py-3 px-2 text-right">Acid</th>
                <th className="py-3 px-2 text-right">Body</th>
                <th className="py-3 px-2 text-right">Unif</th>
                <th className="py-3 px-2 text-right">Bal</th>
                <th className="py-3 px-2 text-right">Clean</th>
                <th className="py-3 px-2 text-right">Sweet</th>
                <th className="py-3 px-2 text-right">Over</th>
                <th className="py-3 px-2 text-right">Total</th>
                <th className="py-3 px-2 text-right">Def</th>
                <th className="py-3 px-3 text-right">Final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-[12px]">
              {evaluated.map(({ sample, index, scores, color }) => (
                <tr key={sample.id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-3 px-3 font-semibold text-zinc-900">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                      <span className="truncate max-w-[110px]">
                        {sample.sampleNo || `Sampel #${index + 1}`}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-[11px] text-zinc-600 whitespace-nowrap">
                    {roastLevelLabel(sample.roastLevel)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.fragranceAroma) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.flavor) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.aftertaste) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.acidity) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.body) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {scores.uniformity !== null ? scores.uniformity.toFixed(0) : '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.balance) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {scores.cleanCup !== null ? scores.cleanCup.toFixed(0) : '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {scores.sweetness !== null ? scores.sweetness.toFixed(0) : '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-700">
                    {formatScore(scores.overall) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num font-medium text-zinc-900">
                    {formatScore(scores.totalScore) || '—'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono-num text-zinc-600">
                    {scores.defects > 0 ? `-${scores.defects}` : '0'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono-num font-bold text-zinc-900 bg-[#E7B5AA]/25">
                    {formatScore(scores.finalScore) || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sensory Profile Radar Chart (supports both complete & partially scored samples) */}
        <div className="bg-white border border-zinc-200 p-5">
          <div className="text-sm font-semibold text-zinc-900 mb-1">
            Profil Sensorik Atribut (6.00 – 10.00)
          </div>
          <p className="text-xs text-zinc-500 mb-3">
            Perbandingan tujuh atribut skala 6–10 antar sampel.
          </p>

          <div className="flex justify-center">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
              {/* Concentric rings */}
              {rings.map((ringVal) => {
                const pts = RADAR_AXES.map((_, idx) => {
                  const p = getPoint(idx, ringVal);
                  return `${p.x},${p.y}`;
                }).join(' ');
                return (
                  <polygon
                    key={ringVal}
                    points={pts}
                    fill="none"
                    stroke="#E4E4E7"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Axis spokes and labels */}
              {RADAR_AXES.map((axis, idx) => {
                const outer = getPoint(idx, 10);
                const angle = (Math.PI * 2 * idx) / RADAR_AXES.length - Math.PI / 2;
                const lx = cx + (maxR + 24) * Math.cos(angle);
                const ly = cy + (maxR + 24) * Math.sin(angle);
                return (
                  <g key={axis.key}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={outer.x}
                      y2={outer.y}
                      stroke="#E4E4E7"
                      strokeWidth="1"
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-zinc-600 text-[10px] font-medium"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              {/* Sample polygons (full polygon if all 7 filled; dashed polygon + dots if partial >= 2) */}
              {evaluated.map(({ sample, scores, color }) => {
                const filledEntries = RADAR_AXES.map((a, idx) => ({
                  idx,
                  val: scores[a.key],
                })).filter((entry): entry is { idx: number; val: number } => entry.val !== null);

                if (filledEntries.length === 0) return null;

                const isFull = filledEntries.length === RADAR_AXES.length;
                const pts = filledEntries
                  .map(({ idx, val }) => {
                    const p = getPoint(idx, val);
                    return `${p.x},${p.y}`;
                  })
                  .join(' ');

                return (
                  <g key={sample.id}>
                    {filledEntries.length >= 2 && (
                      <polygon
                        points={pts}
                        fill={isFull ? color : 'none'}
                        fillOpacity={isFull ? 0.14 : 0}
                        stroke={color}
                        strokeWidth="2"
                        strokeDasharray={isFull ? undefined : '4 3'}
                      />
                    )}
                    {filledEntries.map(({ idx, val }) => {
                      const p = getPoint(idx, val);
                      return (
                        <circle
                          key={idx}
                          cx={p.x}
                          cy={p.y}
                          r={isFull ? 2.5 : 3.5}
                          fill={color}
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-wrap gap-3 text-xs text-zinc-700">
            {evaluated.map(({ sample, index, scores, color }) => (
              <div key={sample.id} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="truncate max-w-[130px]">
                  {sample.sampleNo || `Sampel #${index + 1}`}
                </span>
                <span className="text-[11px] text-zinc-400 tabular-nums">
                  ({scores.scoredCount}/10)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
