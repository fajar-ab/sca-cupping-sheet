import React, { useState, useEffect } from 'react';
import { SCA_SCALE_VALUES } from '../utils/cuppingScoring';

interface ScaleRulerProps {
  label: string;
  value: number | null;
  onChange: (val: number | null) => void;
}

export const ScaleRuler: React.FC<ScaleRulerProps> = ({
  label,
  value,
  onChange,
}) => {
  const [inputValue, setInputValue] = useState<string>(
    value !== null ? value.toFixed(2) : ''
  );
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setInputValue(value !== null ? value.toFixed(2) : '');
  }, [value]);

  const handleInputBlur = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      onChange(null);
      return;
    }
    const parsed = parseFloat(trimmed.replace(',', '.'));
    if (Number.isNaN(parsed)) {
      setInputValue(value !== null ? value.toFixed(2) : '');
      return;
    }
    const clamped = Math.min(10, Math.max(6, Math.round(parsed * 4) / 4));
    onChange(clamped);
    setInputValue(clamped.toFixed(2));
  };

  const handleTickClick = (tickVal: number) => {
    if (value === tickVal && !isDragging) {
      onChange(null);
    } else {
      onChange(tickVal);
    }
  };

  return (
    <div className="relative flex flex-col justify-between h-full px-1.5 print:px-1 pt-1 pb-1.5">
      {/* Top Row: Attribute Label + Score Box (uniform 1px border across all cells) */}
      <div className="flex items-start justify-between gap-1 h-[24px]">
        <span className="text-[10.5px] print:text-[10px] font-semibold text-zinc-900 leading-tight pt-0.5 whitespace-nowrap">
          {label}
        </span>
        <input
          type="text"
          inputMode="decimal"
          aria-label={`${label} Score`}
          value={inputValue}
          placeholder="Score"
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={handleInputBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.currentTarget.blur();
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              const next = value === null ? 6 : Math.min(10, value + 0.25);
              onChange(next);
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              const prev = value === null ? 6 : Math.max(6, value - 0.25);
              onChange(prev);
            }
          }}
          className={`w-[42px] print:w-[38px] h-[22px] print:h-[20px] shrink-0 border border-zinc-900 bg-white text-center text-[11px] print:text-[10.5px] font-mono-num font-semibold text-zinc-900 placeholder:text-[9px] placeholder:font-sans placeholder:font-normal placeholder:text-zinc-400 print:placeholder:text-transparent focus:outline-2 focus:outline-[#C43E22] focus:-outline-offset-1 ${
            value !== null ? 'bg-amber-50/50' : ''
          }`}
        />
      </div>

      {/* Bottom: 6 - 10 Quarter-Point Ruler */}
      <div
        className="select-none"
        onMouseLeave={() => setIsDragging(false)}
        onMouseUp={() => setIsDragging(false)}
      >
        <div className="relative flex items-end justify-between border-b border-zinc-900 px-0.5 h-[28px]">
          {SCA_SCALE_VALUES.map((tickVal) => {
            const isMajor = Number.isInteger(tickVal);
            const isHalf = Math.abs((tickVal % 1) - 0.5) < 0.001;
            const isSelected = value !== null && Math.abs(value - tickVal) < 0.01;

            const tickHeightClass = isMajor
              ? 'h-[24px] w-[2px]'
              : isHalf
              ? 'h-[16px] w-[1px]'
              : 'h-[10px] w-[1px]';

            return (
              <button
                key={tickVal}
                type="button"
                title={`${label}: ${tickVal.toFixed(2)}`}
                onMouseDown={() => {
                  setIsDragging(true);
                  handleTickClick(tickVal);
                }}
                onMouseEnter={() => {
                  if (isDragging) {
                    onChange(tickVal);
                  }
                }}
                className="group relative flex flex-col items-center justify-end h-full flex-1 cursor-pointer focus:outline-none"
              >
                <span className="absolute inset-0 group-hover:bg-[#C43E22]/10 transition-colors" />

                {/* Uniform selected indicator regardless of tick height */}
                {isSelected && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none"
                    aria-hidden="true"
                  >
                    <span className="w-[8px] h-[8px] rounded-full bg-[#C43E22] border border-white shadow-xs mb-[14px]" />
                    <span className="absolute bottom-0 w-[2px] h-[22px] bg-[#C43E22]" />
                  </span>
                )}

                <span
                  className={`relative z-0 block transition-colors ${tickHeightClass} ${
                    isSelected
                      ? 'bg-[#C43E22]'
                      : 'bg-zinc-900 group-hover:bg-[#C43E22]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[9px] font-semibold text-zinc-800 tabular-nums mt-1 px-0.5 leading-none">
          <span>6</span>
          <span>7</span>
          <span>8</span>
          <span>9</span>
          <span>10</span>
        </div>
      </div>
    </div>
  );
};
