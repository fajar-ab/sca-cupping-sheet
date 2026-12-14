import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ScaHeaderProps {
  name: string;
  date: string;
  tableNo: string;
  forceDesktopSheet?: boolean;
  hideDateOnPrint?: boolean;
  onChangeName: (val: string) => void;
  onChangeDate: (val: string) => void;
  onChangeTableNo: (val: string) => void;
}

function formatPrintDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  if (!trimmed) return '\u00A0';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (match) {
    return `${match[3]}/${match[2]}/${match[1]}`;
  }
  return trimmed;
}

export const ScaHeader: React.FC<ScaHeaderProps> = ({
  name,
  date,
  tableNo,
  forceDesktopSheet = false,
  hideDateOnPrint = false,
  onChangeName,
  onChangeDate,
  onChangeTableNo,
}) => {
  const [showScaleMobile, setShowScaleMobile] = useState(false);

  return (
    <div
      className={`flex justify-between gap-5 print:flex-row print:items-start print:gap-4 print:pb-6 ${
        forceDesktopSheet
          ? 'flex-row items-start pb-5'
          : 'flex-col lg:flex-row lg:items-start pb-4 lg:pb-5'
      }`}
    >
      {/* Left: SCA Logo + Title + Cupper Info */}
      <div
        className={`flex flex-1 min-w-0 print:flex-row print:items-start print:gap-4 ${
          forceDesktopSheet
            ? 'flex-row items-start gap-6'
            : 'flex-col sm:flex-row sm:items-start gap-4 sm:gap-6'
        }`}
      >
        {/* SCA Official Logo */}
        <div
          className={`overflow-hidden shrink-0 select-none bg-white flex items-center justify-center print:w-[138px] print:h-[94px] print:self-start ${
            forceDesktopSheet
              ? 'w-[152px] h-[104px] self-start'
              : 'w-[144px] h-[98px] sm:w-[152px] sm:h-[104px] self-center sm:self-start'
          }`}
        >
          <img
            src="/assets/sca-logo.png"
            alt="Specialty Coffee Association"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>

        {/* Form Title & Underlined Metadata Fields */}
        <div className="flex-1 max-w-[430px] w-full">
          <h1
            className={`font-display leading-[1.2] font-bold text-[#C43E22] tracking-tight mb-3 print:text-[18px] print:text-left ${
              forceDesktopSheet
                ? 'text-[19px] text-left'
                : 'text-[17px] sm:text-[19px] text-center sm:text-left'
            }`}
          >
            Specialty Coffee Association
            <br />
            Arabica Cupping Form
          </h1>

          <div className="space-y-1.5 text-[13px] text-zinc-800">
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Name:</span>
              <input
                type="text"
                value={name}
                onChange={(e) => onChangeName(e.target.value)}
                placeholder="Nama cupper / panelis"
                className="flex-1 min-w-0 border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:border-[#C43E22] focus:outline-none"
              />
            </label>
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Date:</span>
              <input
                type="date"
                value={date}
                onChange={(e) => onChangeDate(e.target.value)}
                className={`print:hidden border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 tabular-nums focus:border-[#C43E22] focus:outline-none ${
                  forceDesktopSheet
                    ? 'flex-none w-[230px]'
                    : 'flex-1 sm:flex-none sm:w-[230px]'
                }`}
              />
              <span
                aria-hidden="true"
                className="print-only-date hidden print:block flex-none w-[230px] border-b border-zinc-800 px-1 py-0.5 text-[13px] font-medium text-zinc-900 tabular-nums"
              >
                {hideDateOnPrint ? '\u00A0' : formatPrintDate(date)}
              </span>
            </label>
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Table no:</span>
              <input
                type="text"
                value={tableNo}
                onChange={(e) => onChangeTableNo(e.target.value)}
                placeholder="Nomor meja"
                className={`border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:border-[#C43E22] focus:outline-none print:flex-none print:w-[230px] ${
                  forceDesktopSheet
                    ? 'flex-none w-[230px]'
                    : 'flex-1 sm:flex-none sm:w-[230px]'
                }`}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Toggle for Quality Scale (hidden in paper-sheet mode and in print) */}
      {!forceDesktopSheet && (
        <div className="lg:hidden print:hidden no-print">
          <button
            type="button"
            onClick={() => setShowScaleMobile((v) => !v)}
            className="w-full flex items-center justify-between px-3 py-2 border border-zinc-300 bg-zinc-50 text-xs font-semibold text-zinc-800 cursor-pointer"
          >
            <span className="italic font-bold">Quality Scale (6.00 – 9.75)</span>
            {showScaleMobile ? (
              <ChevronUp className="w-4 h-4 text-zinc-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-zinc-500" />
            )}
          </button>
        </div>
      )}

      {/* Right: Quality Scale Reference Box (always visible in paper-sheet mode & print) */}
      <div
        className={`${
          forceDesktopSheet || showScaleMobile ? 'block' : 'hidden lg:block'
        } print:block border-2 border-zinc-900 bg-white shrink-0 print:px-4 print:py-3 print:w-[468px] ${
          forceDesktopSheet
            ? 'px-5 py-4 w-[495px]'
            : 'px-4 sm:px-5 py-3.5 lg:py-4 w-full lg:w-[495px]'
        }`}
      >
        <div className="text-[13.5px] font-bold italic text-zinc-900 mb-2 tracking-tight">
          Quality Scale
        </div>
        <div
          className={`grid gap-x-3 gap-y-2 text-[11px] print:text-[10.5px] leading-[1.45] text-zinc-800 tabular-nums print:grid-cols-[auto_auto_auto_auto] print:justify-between ${
            forceDesktopSheet
              ? 'grid-cols-[auto_auto_auto_auto] justify-between'
              : 'grid-cols-2 sm:grid-cols-[auto_auto_auto_auto] sm:justify-between'
          }`}
        >
          <div>
            <div className="font-semibold whitespace-nowrap">6.00 - GOOD</div>
            <div>6.25</div>
            <div>6.50</div>
            <div>6.75</div>
          </div>
          <div>
            <div className="font-semibold whitespace-nowrap">7.00 - VERY GOOD</div>
            <div>7.25</div>
            <div>7.50</div>
            <div>7.75</div>
          </div>
          <div>
            <div className="font-semibold whitespace-nowrap">8.00 - EXCELLENT</div>
            <div>8.25</div>
            <div>8.50</div>
            <div>8.75</div>
          </div>
          <div>
            <div className="font-semibold whitespace-nowrap">9.00 - OUTSTANDING</div>
            <div>9.25</div>
            <div>9.50</div>
            <div>9.75</div>
          </div>
        </div>
      </div>
    </div>
  );
};
