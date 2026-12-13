import React from 'react';

interface VerticalScaleProps {
  title: string;
  value: number | null; // 1 (bottom) to 5 (top)
  onChange: (val: number | null) => void;
  topLabel?: string;
  bottomLabel?: string;
}

export const VerticalScale: React.FC<VerticalScaleProps> = ({
  title,
  value,
  onChange,
  topLabel,
  bottomLabel,
}) => {
  const levels = [5, 4, 3, 2, 1];

  return (
    <div className="flex flex-col items-center justify-between h-full py-1 px-1 select-none">
      <div className="text-[10px] font-semibold text-zinc-900 leading-tight text-center">
        {title}
      </div>

      <div className="flex items-center justify-center gap-2 flex-1 w-full">
        <div className="relative flex flex-col justify-between items-center h-[56px]">
          <div
            className="absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-[1px] bg-zinc-900 pointer-events-none"
            aria-hidden="true"
          />
          {levels.map((lvl) => {
            const isSelected = value === lvl;
            return (
              <button
                key={lvl}
                type="button"
                title={`${title} Level ${lvl}/5`}
                onClick={() => onChange(isSelected ? null : lvl)}
                className="relative z-10 flex items-center justify-center w-7 h-[11px] cursor-pointer group focus:outline-none"
              >
                <span
                  className={`block w-6 transition-colors ${
                    isSelected
                      ? 'bg-[#C43E22] h-[2px]'
                      : 'bg-zinc-900 h-[1px] group-hover:bg-[#C43E22]'
                  }`}
                />
                {isSelected && (
                  <span
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full border-2 border-[#C43E22] bg-white"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {(topLabel || bottomLabel) && (
          <div className="flex flex-col justify-between h-[56px] text-[10px] font-medium text-zinc-800 leading-none py-0.5">
            <span>{topLabel}</span>
            <span>{bottomLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};
