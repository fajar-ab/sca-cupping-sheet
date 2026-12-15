import React from 'react';
import { CupState } from '../types/cupping';
import { calculateCupArrayScore } from '../utils/cuppingScoring';

interface FiveCupBoxesProps {
  label: string;
  cups: [CupState, CupState, CupState, CupState, CupState];
  onChange: (cups: [CupState, CupState, CupState, CupState, CupState]) => void;
}

export const FiveCupBoxes: React.FC<FiveCupBoxesProps> = ({
  label,
  cups,
  onChange,
}) => {
  const score = calculateCupArrayScore(cups);

  const toggleCup = (idx: number) => {
    const next = [...cups] as [CupState, CupState, CupState, CupState, CupState];
    const current = next[idx];
    if (current === 'none') next[idx] = 'pass';
    else if (current === 'pass') next[idx] = 'fail';
    else next[idx] = 'none';
    onChange(next);
  };

  const setAllPass = () => {
    const allPass = cups.every((c) => c === 'pass');
    if (allPass) {
      onChange(['none', 'none', 'none', 'none', 'none']);
    } else {
      onChange(['pass', 'pass', 'pass', 'pass', 'pass']);
    }
  };

  const handleScoreChange = (raw: string) => {
    if (!raw.trim()) {
      onChange(['none', 'none', 'none', 'none', 'none']);
      return;
    }
    const num = parseFloat(raw);
    if (Number.isNaN(num)) return;
    const clamped = Math.min(10, Math.max(0, Math.round(num / 2) * 2));
    const passCount = clamped / 2;
    const next: [CupState, CupState, CupState, CupState, CupState] = [
      'fail',
      'fail',
      'fail',
      'fail',
      'fail',
    ];
    for (let i = 0; i < passCount; i++) {
      next[i] = 'pass';
    }
    onChange(next);
  };

  return (
    <div className="flex flex-col justify-between h-full px-1.5 print:px-1 pt-1 pb-2.5">
      {/* Header Row matching ScaleRuler top row height */}
      <div className="flex items-start justify-between gap-1 h-[24px]">
        <div className="flex items-center gap-1 pt-0.5 min-w-0">
          <span className="text-[10.5px] print:text-[10px] font-semibold text-zinc-900 leading-tight whitespace-nowrap">
            {label}
          </span>
          <button
            type="button"
            onClick={setAllPass}
            title="Tandai semua 5 cangkir sempurna (10)"
            className="no-print text-[9px] font-medium px-1 py-0.5 border border-zinc-300 text-zinc-500 hover:border-[#C43E22] hover:text-[#C43E22] transition-colors leading-none cursor-pointer shrink-0"
          >
            {cups.every((c) => c === 'pass') ? '×' : '10'}
          </button>
        </div>

        <input
          type="text"
          inputMode="numeric"
          aria-label={`${label} Score`}
          value={score !== null ? score.toFixed(0) : ''}
          placeholder="Score"
          onChange={(e) => handleScoreChange(e.target.value)}
          className={`w-[42px] print:w-[38px] h-[22px] print:h-[20px] shrink-0 border border-zinc-900 bg-white text-center text-[11px] print:text-[10.5px] font-mono-num font-semibold text-zinc-900 placeholder:text-[9px] placeholder:font-sans placeholder:font-normal placeholder:text-zinc-400 print:placeholder:text-transparent focus:outline-2 focus:outline-[#C43E22] focus:-outline-offset-1 ${
            score !== null ? 'bg-amber-50/50' : ''
          }`}
        />
      </div>

      {/* 5 Uniform Square Cup Boxes (20x20, 19x19 in print, 1px crisp border) */}
      <div className="flex items-center justify-center gap-1">
        {cups.map((state, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => toggleCup(idx)}
            title={`Cup ${idx + 1}: ${
              state === 'pass'
                ? 'Bagus (+2)'
                : state === 'fail'
                ? 'Cacat (0)'
                : 'Belum diisi (klik untuk tandai)'
            }`}
            className={`w-[20px] h-[20px] print:w-[19px] print:h-[19px] shrink-0 border flex items-center justify-center text-[11px] font-bold transition-colors cursor-pointer focus:outline-2 focus:outline-[#C43E22] focus:-outline-offset-1 ${
              state === 'pass'
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : state === 'fail'
                ? 'border-[#C43E22] bg-[#C43E22]/10 text-[#C43E22]'
                : 'border-zinc-900 bg-white text-transparent hover:border-[#C43E22]'
            }`}
          >
            {state === 'pass' ? '✓' : state === 'fail' ? '✕' : ''}
          </button>
        ))}
      </div>
    </div>
  );
};
