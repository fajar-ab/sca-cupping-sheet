import React from 'react';
import { Copy, Trash2, Minus, Plus } from 'lucide-react';
import { CupState, CuppingSample, DefectType } from '../types/cupping';
import {
  SCA_SCALE_VALUES,
  calculateCupArrayScore,
  calculateSampleScores,
  formatScore,
} from '../utils/cuppingScoring';

interface MobileSampleCardProps {
  sample: CuppingSample;
  index: number;
  canDelete: boolean;
  onChange: (updated: CuppingSample) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

const ROAST_TILES = [
  { level: 1, color: '#B4B6B9', label: 'Light' },
  { level: 2, color: '#8E9093', label: 'Med-Light' },
  { level: 3, color: '#696A6D', label: 'Medium' },
  { level: 4, color: '#4B4C4E', label: 'Med-Dark' },
  { level: 5, color: '#2B2B2D', label: 'Dark' },
];

interface MobileRulerFieldProps {
  label: string;
  value: number | null;
  onChange: (val: number | null) => void;
}

const MobileRulerField: React.FC<MobileRulerFieldProps> = ({
  label,
  value,
  onChange,
}) => {
  const step = (delta: number) => {
    if (value === null) {
      onChange(delta > 0 ? 7.5 : 7.0);
      return;
    }
    const next = Math.min(10, Math.max(6, Math.round((value + delta) * 4) / 4));
    onChange(next);
  };

  return (
    <div className="py-3 border-b border-zinc-200 last:border-b-0">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[13px] font-semibold text-zinc-900">{label}</span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => step(-0.25)}
            aria-label={`Kurangi ${label}`}
            className="w-9 h-9 border border-zinc-300 bg-zinc-50 flex items-center justify-center text-zinc-700 active:bg-zinc-200 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <div className="w-[58px] h-9 border border-zinc-800 bg-white flex items-center justify-center font-mono-num text-[13px] font-bold text-zinc-900">
            {value !== null ? value.toFixed(2) : '—'}
          </div>
          <button
            type="button"
            onClick={() => step(0.25)}
            aria-label={`Tambah ${label}`}
            className="w-9 h-9 border border-zinc-300 bg-zinc-50 flex items-center justify-center text-zinc-700 active:bg-zinc-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Tick Bar */}
      <div className="grid grid-cols-[repeat(17,minmax(0,1fr))] border border-zinc-300 bg-zinc-50/60 h-9">
        {SCA_SCALE_VALUES.map((tickVal) => {
          const isSelected = value !== null && Math.abs(value - tickVal) < 0.01;
          const isMajor = Number.isInteger(tickVal);
          return (
            <button
              key={tickVal}
              type="button"
              onClick={() => onChange(isSelected ? null : tickVal)}
              aria-label={`${label} ${tickVal.toFixed(2)}`}
              className={`relative flex flex-col items-center justify-end pb-1 border-r last:border-r-0 border-zinc-200 cursor-pointer ${
                isSelected ? 'bg-[#C43E22]/15' : 'active:bg-zinc-200'
              }`}
            >
              <span
                className={`block ${
                  isMajor ? 'h-4 w-[1.5px]' : 'h-2.5 w-[1px]'
                } ${isSelected ? 'bg-[#C43E22] w-[2px]' : 'bg-zinc-600'}`}
              />
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] font-semibold text-zinc-500 tabular-nums mt-1 px-0.5">
        <span>6.00</span>
        <span>7.00</span>
        <span>8.00</span>
        <span>9.00</span>
        <span>10.00</span>
      </div>
    </div>
  );
};

interface MobileLevelStripProps {
  title: string;
  value: number | null;
  onChange: (val: number | null) => void;
  lowLabel?: string;
  highLabel?: string;
}

const MobileLevelStrip: React.FC<MobileLevelStripProps> = ({
  title,
  value,
  onChange,
  lowLabel = 'Low',
  highLabel = 'High',
}) => {
  return (
    <div className="mt-2.5">
      <div className="flex items-center justify-between text-[11px] font-medium text-zinc-600 mb-1.5">
        <span>{title}</span>
        <span className="tabular-nums text-zinc-500">
          {lowLabel} – {highLabel}
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((lvl) => {
          const active = value === lvl;
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onChange(active ? null : lvl)}
              className={`h-9 border text-xs font-mono-num font-semibold transition-colors cursor-pointer ${
                active
                  ? 'border-[#C43E22] bg-[#C43E22] text-white'
                  : 'border-zinc-300 bg-white text-zinc-700'
              }`}
            >
              {lvl}
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface MobileCupRowProps {
  label: string;
  cups: [CupState, CupState, CupState, CupState, CupState];
  onChange: (cups: [CupState, CupState, CupState, CupState, CupState]) => void;
}

const MobileCupRow: React.FC<MobileCupRowProps> = ({ label, cups, onChange }) => {
  const score = calculateCupArrayScore(cups);

  const toggleCup = (idx: number) => {
    const next = [...cups] as [CupState, CupState, CupState, CupState, CupState];
    if (next[idx] === 'none') next[idx] = 'pass';
    else if (next[idx] === 'pass') next[idx] = 'fail';
    else next[idx] = 'none';
    onChange(next);
  };

  const setAllTen = () => {
    if (cups.every((c) => c === 'pass')) {
      onChange(['none', 'none', 'none', 'none', 'none']);
    } else {
      onChange(['pass', 'pass', 'pass', 'pass', 'pass']);
    }
  };

  return (
    <div className="py-3 border-b border-zinc-200 last:border-b-0">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-zinc-900">{label}</span>
          <button
            type="button"
            onClick={setAllTen}
            className="px-2 py-1 text-[11px] font-medium border border-zinc-300 text-zinc-700 bg-zinc-50 cursor-pointer"
          >
            {cups.every((c) => c === 'pass') ? 'Reset' : 'Semua 10'}
          </button>
        </div>
        <div className="w-[54px] h-9 border border-zinc-800 bg-white flex items-center justify-center font-mono-num text-[13px] font-bold text-zinc-900">
          {score !== null ? score.toFixed(0) : '—'}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {cups.map((state, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleCup(idx)}
            className={`h-11 border-[1.5px] flex items-center justify-center text-sm font-bold cursor-pointer ${
              state === 'pass'
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : state === 'fail'
                ? 'border-[#C43E22] bg-[#C43E22]/10 text-[#C43E22]'
                : 'border-zinc-800 bg-white text-zinc-400'
            }`}
          >
            {state === 'pass' ? '✓' : state === 'fail' ? '✕' : `${idx + 1}`}
          </button>
        ))}
      </div>
    </div>
  );
};

const SAMPLE_MARKER_COLORS = [
  '#C43E22',
  '#0F766E',
  '#B45309',
  '#4338CA',
  '#BE123C',
  '#0369A1',
  '#4D7C0F',
  '#7C3AED',
];

export const MobileSampleCard: React.FC<MobileSampleCardProps> = ({
  sample,
  index,
  canDelete,
  onChange,
  onDelete,
  onDuplicate,
}) => {
  const scores = calculateSampleScores(sample);
  const accentColor = SAMPLE_MARKER_COLORS[index % SAMPLE_MARKER_COLORS.length];

  const patch = (partial: Partial<CuppingSample>) => {
    onChange({ ...sample, ...partial });
  };

  const handleDefectTypeToggle = (type: DefectType) => {
    if (sample.defectType === type) {
      patch({ defectType: null, defectIntensity: 0, defectCups: 0 });
    } else {
      patch({
        defectType: type,
        defectIntensity: type === 'taint' ? 2 : 4,
        defectCups: sample.defectCups > 0 ? sample.defectCups : 1,
      });
    }
  };

  return (
    <div className="relative pl-[5px]">
      <span
        aria-hidden="true"
        className="no-print pointer-events-none absolute left-0 top-0 bottom-0 w-[5px]"
        style={{ backgroundColor: accentColor }}
      />
      <div className="border-t-[1.5px] border-r-[1.5px] border-b-[1.5px] border-l-0 border-zinc-900 bg-white">
        {/* Card Top Bar: Sample No + Actions */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-[1.5px] border-zinc-900 bg-zinc-50">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-[2px] shrink-0"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-xs font-bold text-zinc-900 whitespace-nowrap">
            Sample No.
          </span>
          <input
            type="text"
            value={sample.sampleNo}
            onChange={(e) => patch({ sampleNo: e.target.value })}
            placeholder={`#${index + 1}`}
            className="w-full max-w-[160px] h-9 px-2.5 border border-zinc-800 bg-white font-mono-num text-sm font-bold text-zinc-900 focus:border-[#C43E22] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onDuplicate}
            aria-label="Duplikat sampel"
            className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:text-zinc-900 border border-zinc-200 bg-white cursor-pointer"
          >
            <Copy className="w-4 h-4" />
          </button>
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              aria-label="Hapus sampel"
              className="w-9 h-9 flex items-center justify-center text-zinc-500 hover:text-[#C43E22] border border-zinc-200 bg-white cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 py-2 divide-y divide-zinc-200">
        {/* Roast Level */}
        <div className="py-3">
          <div className="text-[13px] font-semibold text-zinc-900 mb-2">
            Roast Level of Sample
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {ROAST_TILES.map((tile) => {
              const active = sample.roastLevel === tile.level;
              return (
                <button
                  key={tile.level}
                  type="button"
                  onClick={() =>
                    patch({ roastLevel: active ? null : tile.level })
                  }
                  className={`flex flex-col items-center border p-1 cursor-pointer ${
                    active
                      ? 'border-[#C43E22] ring-1 ring-[#C43E22]'
                      : 'border-zinc-300'
                  }`}
                >
                  <span
                    className="w-full h-4 block"
                    style={{ backgroundColor: tile.color }}
                  />
                  <span className="text-[10px] font-medium text-zinc-700 mt-1 truncate max-w-full">
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fragrance/Aroma + Dry/Break/Qualities */}
        <div className="py-3">
          <MobileRulerField
            label="Fragrance/Aroma"
            value={sample.fragranceAroma}
            onChange={(val) => patch({ fragranceAroma: val })}
          />
          <div className="grid grid-cols-2 gap-3 mt-1">
            <MobileLevelStrip
              title="Dry"
              value={sample.dryIntensity}
              onChange={(val) => patch({ dryIntensity: val })}
            />
            <MobileLevelStrip
              title="Break"
              value={sample.breakIntensity}
              onChange={(val) => patch({ breakIntensity: val })}
            />
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              value={sample.qualitiesLine1}
              onChange={(e) => patch({ qualitiesLine1: e.target.value })}
              placeholder="Qualities (Dry): Floral, Berry..."
              className="h-9 px-2.5 border border-zinc-300 bg-white text-xs text-zinc-900 focus:border-[#C43E22] focus:outline-none"
            />
            <input
              type="text"
              value={sample.qualitiesLine2}
              onChange={(e) => patch({ qualitiesLine2: e.target.value })}
              placeholder="Qualities (Break): Caramel, Spice..."
              className="h-9 px-2.5 border border-zinc-300 bg-white text-xs text-zinc-900 focus:border-[#C43E22] focus:outline-none"
            />
          </div>
        </div>

        {/* Flavor & Aftertaste */}
        <MobileRulerField
          label="Flavor"
          value={sample.flavor}
          onChange={(val) => patch({ flavor: val })}
        />
        <MobileRulerField
          label="Aftertaste"
          value={sample.aftertaste}
          onChange={(val) => patch({ aftertaste: val })}
        />

        {/* Acidity & Intensity */}
        <div className="py-3">
          <MobileRulerField
            label="Acidity"
            value={sample.acidity}
            onChange={(val) => patch({ acidity: val })}
          />
          <MobileLevelStrip
            title="Acidity Intensity"
            value={sample.acidityIntensity}
            onChange={(val) => patch({ acidityIntensity: val })}
            lowLabel="Low"
            highLabel="High"
          />
        </div>

        {/* Body & Level */}
        <div className="py-3">
          <MobileRulerField
            label="Body"
            value={sample.body}
            onChange={(val) => patch({ body: val })}
          />
          <MobileLevelStrip
            title="Body Level"
            value={sample.bodyLevel}
            onChange={(val) => patch({ bodyLevel: val })}
            lowLabel="Thin"
            highLabel="Heavy"
          />
        </div>

        {/* Uniformity & Balance */}
        <MobileCupRow
          label="Uniformity"
          cups={sample.uniformityCups}
          onChange={(cups) => patch({ uniformityCups: cups })}
        />
        <MobileRulerField
          label="Balance"
          value={sample.balance}
          onChange={(val) => patch({ balance: val })}
        />

        {/* Clean Cup & Sweetness */}
        <MobileCupRow
          label="Clean Cup"
          cups={sample.cleanCupCups}
          onChange={(cups) => patch({ cleanCupCups: cups })}
        />
        <MobileCupRow
          label="Sweetness"
          cups={sample.sweetnessCups}
          onChange={(cups) => patch({ sweetnessCups: cups })}
        />

        {/* Overall */}
        <MobileRulerField
          label="Overall"
          value={sample.overall}
          onChange={(val) => patch({ overall: val })}
        />

        {/* Defects */}
        <div className="py-3">
          <div className="text-[13px] font-semibold text-zinc-900 mb-2">
            Defects <span className="font-normal text-zinc-500">(subtract)</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleDefectTypeToggle('taint')}
                className={`h-10 px-3 border text-xs font-semibold cursor-pointer ${
                  sample.defectType === 'taint'
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-300 bg-white text-zinc-800'
                }`}
              >
                Taint - 2
              </button>
              <button
                type="button"
                onClick={() => handleDefectTypeToggle('fault')}
                className={`h-10 px-3 border text-xs font-semibold cursor-pointer ${
                  sample.defectType === 'fault'
                    ? 'border-[#C43E22] bg-[#C43E22] text-white'
                    : 'border-zinc-300 bg-white text-zinc-800'
                }`}
              >
                Fault - 4
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                max={5}
                aria-label="Defect cups"
                value={sample.defectCups || ''}
                placeholder="Cups"
                onChange={(e) => {
                  const val = Math.min(
                    5,
                    Math.max(0, parseInt(e.target.value || '0', 10))
                  );
                  patch({ defectCups: Number.isNaN(val) ? 0 : val });
                }}
                className="w-12 h-10 border border-zinc-800 text-center font-mono-num text-xs font-bold"
              />
              <span className="text-xs font-bold">×</span>
              <input
                type="number"
                min={0}
                max={10}
                aria-label="Defect intensity"
                value={sample.defectIntensity || ''}
                placeholder="Int"
                onChange={(e) => {
                  const val = Math.max(0, parseInt(e.target.value || '0', 10));
                  patch({ defectIntensity: Number.isNaN(val) ? 0 : val });
                }}
                className="w-12 h-10 border border-zinc-800 text-center font-mono-num text-xs font-bold"
              />
              <span className="text-xs font-bold">=</span>
              <div className="w-12 h-10 border border-zinc-800 bg-zinc-50 flex items-center justify-center font-mono-num text-xs font-bold">
                {scores.defects}
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="py-3">
          <label className="block text-[13px] font-semibold text-zinc-900 mb-1.5">
            Notes:
          </label>
          <textarea
            rows={2}
            value={sample.notes}
            onChange={(e) => patch({ notes: e.target.value })}
            placeholder="Catatan rasa, karakteristik seduhan..."
            className="w-full p-2.5 border border-zinc-300 bg-white text-xs text-zinc-900 focus:border-[#C43E22] focus:outline-none"
          />
        </div>
      </div>

      {/* Bottom Total & Final Score Summary */}
      <div className="grid grid-cols-2 border-t-[1.5px] border-zinc-900">
        <div className="px-4 py-3 border-r border-zinc-900 flex items-center justify-between bg-zinc-50">
          <span className="text-xs font-semibold text-zinc-600">Total Score</span>
          <span className="font-mono-num text-sm font-bold text-zinc-900">
            {scores.totalScore !== null ? formatScore(scores.totalScore) : '—'}
          </span>
        </div>
        <div className="px-4 py-3 flex items-center justify-between bg-[#F5D5CE]">
          <span className="text-xs font-bold text-zinc-900">Final Score</span>
          <span className="font-mono-num text-base font-bold text-zinc-900">
            {scores.finalScore !== null ? formatScore(scores.finalScore) : '—'}
          </span>
        </div>
      </div>
      </div>
    </div>
  );
};
