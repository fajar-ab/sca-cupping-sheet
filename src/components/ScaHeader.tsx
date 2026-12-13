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
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-4 lg:pb-5">
      {/* Left: SCA Mark + Title + Cupper Info */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 flex-1 min-w-0">
        {/* Authentic SCA-inspired Geometric Monogram */}
        <div className="flex items-center gap-2.5 shrink-0 select-none pt-0.5">
          <svg
            width="54"
            height="54"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Specialty Coffee Association Emblem"
            className="w-11 h-11 sm:w-[54px] sm:h-[54px]"
          >
            <path
              d="M32 6L10 56"
              stroke="#3F3F46"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M32 6L54 56"
              stroke="#3F3F46"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M37 22C34 19.5 27 20 26.5 24.5C26 28.5 36.5 28.5 36.5 33.5C36.5 38 29 39.5 25.5 36.5"
              stroke="#3F3F46"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M44 43.5C41.2 48.2 36.4 51 31 51C22.7 51 16 44.3 16 36C16 28.5 21.5 22.2 28.7 21.2"
              stroke="#3F3F46"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          </svg>
          <div className="text-[11px] leading-[1.2] font-medium text-zinc-700 tracking-tight">
            <div>Specialty</div>
            <div>Coffee</div>
            <div>Association</div>
          </div>
        </div>

        {/* Form Title & Underlined Metadata Fields */}
        <div className="flex-1 max-w-[430px]">
          <h1 className="font-display text-[17px] sm:text-[19px] leading-[1.2] font-bold text-[#C43E22] tracking-tight mb-3">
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
                className="flex-1 min-w-0 border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 placeholder:text-zinc-300 focus:border-[#C43E22] focus:outline-none"
              />
            </label>
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Date:</span>
              <input
                type="date"
                value={date}
                onChange={(e) => onChangeDate(e.target.value)}
                className="flex-1 sm:flex-none sm:w-[230px] border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 tabular-nums focus:border-[#C43E22] focus:outline-none"
              />
            </label>
            <label className="flex items-end gap-2">
              <span className="shrink-0 font-medium w-[64px]">Table no:</span>
              <input
                type="text"
                value={tableNo}
                onChange={(e) => onChangeTableNo(e.target.value)}
                placeholder="Nomor meja"
                className="flex-1 sm:flex-none sm:w-[230px] border-b border-zinc-800 bg-transparent px-1 py-0.5 text-[13px] font-medium text-zinc-900 placeholder:text-zinc-300 focus:border-[#C43E22] focus:outline-none"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Toggle for Quality Scale */}
      <div className="lg:hidden">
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

      {/* Right: Quality Scale Reference Box */}
      <div
        className={`${
          showScaleMobile ? 'block' : 'hidden lg:block'
        } border-[1.5px] border-zinc-900 bg-white px-4 sm:px-5 py-3 shrink-0 w-full lg:w-[480px]`}
      >
        <div className="text-[13.5px] font-bold italic text-zinc-900 mb-2 tracking-tight">
          Quality Scale
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-[11px] leading-[1.45] text-zinc-800 tabular-nums">
          <div>
            <div className="font-semibold">6.00 - GOOD</div>
            <div>6.25</div>
            <div>6.50</div>
            <div>6.75</div>
          </div>
          <div>
            <div className="font-semibold">7.00 - VERY GOOD</div>
            <div>7.25</div>
            <div>7.50</div>
            <div>7.75</div>
          </div>
          <div>
            <div className="font-semibold">8.00 - EXCELLENT</div>
            <div>8.25</div>
            <div>8.50</div>
            <div>8.75</div>
          </div>
          <div>
            <div className="font-semibold">9.00 - OUTSTANDING</div>
            <div>9.25</div>
            <div>9.50</div>
            <div>9.75</div>
          </div>
        </div>
      </div>
    </div>
  );
};
