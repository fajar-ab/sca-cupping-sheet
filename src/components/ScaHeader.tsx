import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ScaHeaderProps {
  name: string;
  date: string;
  tableNo: string;
  onChangeName: (val: string) => void;
  onChangeDate: (val: string) => void;
  onChangeTableNo: (val: string) => void;
}

export const ScaHeader: React.FC<ScaHeaderProps> = ({
  name,
  date,
  tableNo,
  onChangeName,
  onChangeDate,
  onChangeTableNo,
}) => {
  const [showScaleMobile, setShowScaleMobile] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row print:flex-row lg:items-start print:items-start justify-between gap-5 print:gap-4 pb-4 lg:pb-5 print:pb-3">
      {/* Left: SCA Logo + Title + Cupper Info */}
      <div className="flex flex-col sm:flex-row print:flex-row sm:items-start print:items-start gap-4 sm:gap-6 print:gap-4 flex-1 min-w-0">
        {/* SCA Official Logo */}
        <div className="w-[144px] h-[98px] sm:w-[152px] sm:h-[104px] print:w-[138px] print:h-[94px] overflow-hidden shrink-0 select-none bg-white flex items-center justify-center self-center sm:self-start print:self-start">
          <img
            src="/assets/aistudio/download_1b52fac4.jpg"
            alt="Specialty Coffee Association"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain scale-[1.95] origin-center pointer-events-none"
          />
        </div>

        {/* Form Title & Underlined Metadata Fields */}
        <div className="flex-1 max-w-[430px] w-full">
          <h1 className="font-display text-[17px] sm:text-[19px] print:text-[18px] leading-[1.2] font-bold text-[#C43E22] tracking-tight mb-3 text-center sm:text-left print:text-left">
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
                className="flex-1 sm:flex-none sm:w-[230px] print:flex-none print:w-[230px] border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 tabular-nums focus:border-[#C43E22] focus:outline-none"
              />
            </label>
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Table no:</span>
              <input
                type="text"
                value={tableNo}
                onChange={(e) => onChangeTableNo(e.target.value)}
                placeholder="Nomor meja"
                className="flex-1 sm:flex-none sm:w-[230px] print:flex-none print:w-[230px] border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:border-[#C43E22] focus:outline-none"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Toggle for Quality Scale (never shown in print) */}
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

      {/* Right: Quality Scale Reference Box (always visible when printing) */}
      <div
        className={`${
          showScaleMobile ? 'block' : 'hidden lg:block'
        } print:block border-2 border-zinc-900 bg-white px-4 sm:px-5 print:px-4 py-3.5 lg:py-4 print:py-3 shrink-0 w-full lg:w-[495px] print:w-[468px]`}
      >
        <div className="text-[13.5px] font-bold italic text-zinc-900 mb-2 tracking-tight">
          Quality Scale
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-[auto_auto_auto_auto] print:grid-cols-[auto_auto_auto_auto] sm:justify-between print:justify-between gap-x-3 gap-y-2 text-[11px] print:text-[10.5px] leading-[1.45] text-zinc-800 tabular-nums">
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
