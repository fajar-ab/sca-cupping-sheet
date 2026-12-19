import React from 'react';
import { Trash2, Copy } from 'lucide-react';
import { CuppingSample, DefectType } from '../types/cupping';
import { calculateSampleScores, formatScore, getSampleColor } from '../utils/cuppingScoring';
import { ScaleRuler } from './ScaleRuler';
import { VerticalScale } from './VerticalScale';
import { FiveCupBoxes } from './FiveCupBoxes';
import { MobileSampleCard } from './MobileSampleCard';

interface SampleBlockProps {
  sample: CuppingSample;
  index: number;
  canDelete: boolean;
  forceDesktopSheet?: boolean;
  onChange: (updated: CuppingSample) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

const ROAST_TILES = [
  { level: 1, color: '#B4B6B9', label: 'Light' },
  { level: 2, color: '#8E9093', label: 'Medium-Light' },
  { level: 3, color: '#696A6D', label: 'Medium' },
  { level: 4, color: '#4B4C4E', label: 'Medium-Dark' },
  { level: 5, color: '#2B2B2D', label: 'Dark' },
];

export const SampleBlock: React.FC<SampleBlockProps> = ({
  sample,
  index,
  canDelete,
  forceDesktopSheet = false,
  onChange,
  onDelete,
  onDuplicate,
}) => {
  const scores = calculateSampleScores(sample);
  const accentColor = getSampleColor(index);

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
    <div className="sample-block-print">
      {/* Mobile Optimized Card View (hidden on lg+ or when printing or when full-sheet mode active) */}
      {!forceDesktopSheet && (
        <div className="no-print lg:hidden print:hidden">
          <MobileSampleCard
            sample={sample}
            index={index}
            canDelete={canDelete}
            onChange={onChange}
            onDelete={onDelete}
            onDuplicate={onDuplicate}
          />
        </div>
      )}

      {/* Desktop & Print Exact Symmetrical SCA Sheet Grid */}
      <div
        className={`${
          forceDesktopSheet ? 'block' : 'hidden lg:block print:block'
        } pl-[5px] print:pl-0`}
      >
        {/* Per-sample utility bar (hidden in print) */}
        <div className="no-print flex items-center justify-between mb-1 px-0.5">
          <div className="flex items-center gap-2 text-[11px] text-zinc-500 tabular-nums">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-[2px] shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span className="font-semibold text-zinc-700">
              Sampel {index + 1}
            </span>
            <span aria-hidden="true">·</span>
            <span>{scores.scoredCount}/10 atribut terisi</span>
            {scores.finalScore !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-zinc-700">
                  {scores.classification}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onDuplicate}
              title="Duplikat baris sampel"
              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>Duplikat</span>
            </button>
            {canDelete && (
              <button
                type="button"
                onClick={onDelete}
                title="Hapus baris sampel"
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-zinc-500 hover:text-[#C43E22] hover:bg-red-50 rounded transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Hapus</span>
              </button>
            )}
          </div>
        </div>

        {/* Unified 11-track Symmetrical Grid: Col 1..9 + gap + Right Score Column */}
        <div className="relative">
          {/* Web-only left-edge color marker attached flush outside the sample box */}
          <span
            aria-hidden="true"
            className="no-print pointer-events-none absolute -left-[5px] top-0 bottom-0 w-[5px]"
            style={{ backgroundColor: accentColor }}
          />
          <div className="grid grid-cols-[68px_56px_1.15fr_1fr_1fr_1fr_1fr_1fr_1fr_10px_62px] print:grid-cols-[56px_50px_1.12fr_1fr_1fr_1fr_1fr_1fr_1fr_8px_54px] grid-rows-[88px_88px_40px] print:grid-rows-[86px_86px_38px] bg-white">
          {/* Col 1 (Row 1-3): Sample No. */}
          <div className="row-span-3 border-t-2 border-r-2 border-b-2 border-l-0 print:border-l-2 border-zinc-900 flex flex-col p-1.5 print:p-1">
            <div className="text-[11px] print:text-[10px] font-bold text-zinc-900 leading-tight">
              Sample
              <br />
              No.
            </div>
            <textarea
              aria-label={`Sample ${index + 1} Number`}
              value={sample.sampleNo}
              onChange={(e) => patch({ sampleNo: e.target.value })}
              placeholder={`#${index + 1}`}
              className="mt-2 flex-1 w-full resize-none bg-transparent text-center font-mono-num text-[12px] print:text-[11px] leading-snug font-bold text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:outline-none focus:bg-amber-50/40 rounded-sm p-0.5"
            />
          </div>

          {/* Col 2 (Row 1-2): Roast Level of Sample */}
          <div className="row-span-2 border-t-2 border-r border-zinc-900 flex flex-col items-center justify-between py-2 px-1">
            <div className="text-[9.5px] print:text-[9px] font-semibold text-zinc-900 text-center leading-[1.2]">
              Roast
              <br />
              Level
              <br />
              of
              <br />
              Sample
            </div>

            <div
              className="w-[44px] print:w-[40px] border border-zinc-900"
              role="radiogroup"
              aria-label="Roast Level of Sample"
            >
              {ROAST_TILES.map((tile) => {
                const isSelected = sample.roastLevel === tile.level;
                return (
                  <button
                    key={tile.level}
                    type="button"
                    onClick={() =>
                      patch({
                        roastLevel: isSelected ? null : tile.level,
                      })
                    }
                    title={`Roast Level ${tile.level}: ${tile.label}`}
                    className={`relative grid grid-cols-2 w-full h-[15px] border-b last:border-b-0 border-zinc-900 cursor-pointer focus:outline-none ${
                      isSelected ? 'outline-2 outline-[#C43E22] -outline-offset-1 z-10' : ''
                    }`}
                  >
                    <span
                      className="block h-full border-r border-zinc-800/50"
                      style={{ backgroundColor: tile.color }}
                    />
                    <span
                      className="block h-full"
                      style={{ backgroundColor: tile.color }}
                    />
                    {isSelected && (
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ROW 1 (Top 7 Columns + Gap + Total Score Box) */}
          <div className="border-t-2 border-r border-b border-zinc-900">
            <ScaleRuler
              label="Fragrance/Aroma"
              value={sample.fragranceAroma}
              onChange={(val) => patch({ fragranceAroma: val })}
            />
          </div>

          <div className="border-t-2 border-r border-b border-zinc-900">
            <ScaleRuler
              label="Flavor"
              value={sample.flavor}
              onChange={(val) => patch({ flavor: val })}
            />
          </div>

          <div className="border-t-2 border-r border-b border-zinc-900">
            <ScaleRuler
              label="Acidity"
              value={sample.acidity}
              onChange={(val) => patch({ acidity: val })}
            />
          </div>

          <div className="border-t-2 border-r border-b border-zinc-900">
            <ScaleRuler
              label="Body"
              value={sample.body}
              onChange={(val) => patch({ body: val })}
            />
          </div>

          <div className="border-t-2 border-r border-b border-zinc-900">
            <FiveCupBoxes
              label="Uniformity"
              cups={sample.uniformityCups}
              onChange={(cups) => patch({ uniformityCups: cups })}
            />
          </div>

          <div className="border-t-2 border-r border-b border-zinc-900">
            <FiveCupBoxes
              label="Clean Cup"
              cups={sample.cleanCupCups}
              onChange={(cups) => patch({ cleanCupCups: cups })}
            />
          </div>

          <div className="border-t-2 border-r-2 border-b border-zinc-900">
            <ScaleRuler
              label="Overall"
              value={sample.overall}
              onChange={(val) => patch({ overall: val })}
            />
          </div>

          {/* Track 10: 10px gap */}
          <div aria-hidden="true" />

          {/* Track 11: Total Score Box aligned with Final Score value box */}
          <div className="flex items-start">
            <div className="w-full h-[54px] border-2 border-zinc-900 bg-white flex flex-col items-center justify-center px-1">
              <span
                className={`text-[9px] font-medium text-zinc-500 leading-tight text-center ${
                  scores.totalScore === null ? 'no-print' : ''
                }`}
              >
                Total
                <br />
                Score
              </span>
              {scores.totalScore !== null && (
                <span className="font-mono-num text-[12px] font-bold text-zinc-900 mt-0.5">
                  {formatScore(scores.totalScore)}
                </span>
              )}
            </div>
          </div>

          {/* ROW 2 (Bottom 6 Columns + Defects spanning Tracks 9..11) */}
          <div className="border-r border-zinc-900 grid grid-cols-[34px_1fr_34px] print:grid-cols-[30px_1fr_30px] px-1 py-1 gap-1 print:gap-0.5 items-stretch">
            <VerticalScale
              title="Dry"
              value={sample.dryIntensity}
              onChange={(val) => patch({ dryIntensity: val })}
            />
            <div className="flex flex-col justify-between py-1 min-w-0">
              <div className="text-[10px] font-semibold text-zinc-900 text-center leading-tight">
                Qualities
              </div>
              <div className="space-y-2.5 my-auto pb-2">
                <input
                  type="text"
                  aria-label="Aroma Qualities Dry"
                  value={sample.qualitiesLine1}
                  onChange={(e) => patch({ qualitiesLine1: e.target.value })}
                  placeholder="Floral, Fruity..."
                  className="w-full border-b border-zinc-800 bg-transparent text-[10px] print:text-[9px] text-center text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:border-[#C43E22] focus:outline-none pb-0.5"
                />
                <input
                  type="text"
                  aria-label="Aroma Qualities Break"
                  value={sample.qualitiesLine2}
                  onChange={(e) => patch({ qualitiesLine2: e.target.value })}
                  placeholder="Caramel, Nutty..."
                  className="w-full border-b border-zinc-800 bg-transparent text-[10px] print:text-[9px] text-center text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:border-[#C43E22] focus:outline-none pb-0.5"
                />
              </div>
            </div>
            <VerticalScale
              title="Break"
              value={sample.breakIntensity}
              onChange={(val) => patch({ breakIntensity: val })}
            />
          </div>

          <div className="border-r border-zinc-900">
            <ScaleRuler
              label="Aftertaste"
              value={sample.aftertaste}
              onChange={(val) => patch({ aftertaste: val })}
            />
          </div>

          <div className="border-r border-zinc-900 py-1 px-2">
            <VerticalScale
              title="Intensity"
              value={sample.acidityIntensity}
              onChange={(val) => patch({ acidityIntensity: val })}
              topLabel="High"
              bottomLabel="Low"
            />
          </div>

          <div className="border-r border-zinc-900 py-1 px-2">
            <VerticalScale
              title="Level"
              value={sample.bodyLevel}
              onChange={(val) => patch({ bodyLevel: val })}
              topLabel="Heavy"
              bottomLabel="Thin"
            />
          </div>

          <div className="border-r border-zinc-900">
            <ScaleRuler
              label="Balance"
              value={sample.balance}
              onChange={(val) => patch({ balance: val })}
            />
          </div>

          <div className="border-r border-zinc-900">
            <FiveCupBoxes
              label="Sweetness"
              cups={sample.sweetnessCups}
              onChange={(cups) => patch({ sweetnessCups: cups })}
            />
          </div>

          {/* Defects (subtract) spanning Tracks 9..11 so = sits cleanly in the gap channel and the total box aligns flush with Total Score and Final Score */}
          <div className="col-span-3 pl-1.5 print:pl-1 py-1.5 flex flex-col justify-between">
            <div className="text-[10.5px] font-semibold text-zinc-900 leading-tight">
              Defects <span className="font-normal">(subtract)</span>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_10px_62px] print:grid-cols-[minmax(0,1fr)_8px_54px] items-end">
              {/* Left: Taint/Fault + # of cups x intensity */}
              <div className="flex items-end justify-between gap-1 print:gap-1 pr-0.5 min-w-0">
                <div className="flex flex-col gap-0.5 text-[9.5px] print:text-[8.5px] shrink-0">
                  <button
                    type="button"
                    onClick={() => handleDefectTypeToggle('taint')}
                    className={`w-[50px] print:w-auto text-left px-1 print:px-1 py-0.5 font-medium rounded-[2px] whitespace-nowrap transition-colors cursor-pointer ${
                      sample.defectType === 'taint'
                        ? 'bg-zinc-900 text-white'
                        : 'text-zinc-800 hover:bg-zinc-100'
                    }`}
                  >
                    Taint - 2
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDefectTypeToggle('fault')}
                    className={`w-[50px] print:w-auto text-left px-1 print:px-1 py-0.5 font-medium rounded-[2px] whitespace-nowrap transition-colors cursor-pointer ${
                      sample.defectType === 'fault'
                        ? 'bg-[#C43E22] text-white'
                        : 'text-zinc-800 hover:bg-zinc-100'
                    }`}
                  >
                    Fault - 4
                  </button>
                </div>

                <div className="flex items-end gap-0.5 shrink-0">
                  <div className="flex flex-col items-center">
                    <span className="text-[7.5px] print:text-[7px] text-zinc-700 leading-none mb-1 whitespace-nowrap">
                      # of cups
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={5}
                      aria-label="Defect number of cups"
                      value={sample.defectCups || ''}
                      placeholder="0"
                      onChange={(e) => {
                        const val = Math.min(
                          5,
                          Math.max(0, parseInt(e.target.value || '0', 10))
                        );
                        patch({ defectCups: Number.isNaN(val) ? 0 : val });
                      }}
                      className="w-[26px] print:w-[23px] h-[25px] print:h-[22px] border border-zinc-900 bg-white text-center font-mono-num text-[11px] font-semibold text-zinc-900 print:placeholder:text-transparent focus:outline-2 focus:outline-[#C43E22] focus:-outline-offset-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>

                  <span className="h-[25px] print:h-[22px] flex items-center justify-center text-[11px] print:text-[10px] font-bold text-zinc-900 select-none">
                    ×
                  </span>

                  <div className="flex flex-col items-center">
                    <span className="text-[7.5px] print:text-[7px] text-zinc-700 leading-none mb-1 whitespace-nowrap">
                      intensity
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      aria-label="Defect intensity"
                      value={sample.defectIntensity || ''}
                      placeholder="0"
                      onChange={(e) => {
                        const val = Math.max(
                          0,
                          parseInt(e.target.value || '0', 10)
                        );
                        patch({ defectIntensity: Number.isNaN(val) ? 0 : val });
                      }}
                      className="w-[26px] print:w-[23px] h-[25px] print:h-[22px] border border-zinc-900 bg-white text-center font-mono-num text-[11px] font-semibold text-zinc-900 print:placeholder:text-transparent focus:outline-2 focus:outline-[#C43E22] focus:-outline-offset-1 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                  </div>
                </div>
              </div>

              {/* = sign centered strictly inside the Track 10 gap channel */}
              <div className="flex items-center justify-center h-[25px] print:h-[22px] text-[12px] print:text-[10.5px] font-bold text-zinc-900 select-none overflow-visible">
                =
              </div>

              {/* Defect total box aligned precisely to the right without changing size or border */}
              <div className="flex justify-end">
                <div
                  className="w-[42px] print:w-[36px] h-[25px] print:h-[22px] border border-zinc-900 bg-white flex items-center justify-center font-mono-num text-[11px] font-bold text-zinc-900"
                  title="Total Defect Subtracted"
                >
                  {scores.defects > 0 ? scores.defects : ''}
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Notes + Peach Final Score Label (Tracks 2..10) */}
          <div className="col-start-2 col-span-9 border-t-2 border-b-2 border-r-2 border-zinc-900 flex items-stretch">
            <div className="flex-1 flex items-center gap-2 px-2">
              <span className="text-[11px] font-bold text-zinc-900 shrink-0">
                Notes:
              </span>
              <input
                type="text"
                aria-label={`Sample ${index + 1} Notes`}
                value={sample.notes}
                onChange={(e) => patch({ notes: e.target.value })}
                placeholder="Catatan rasa, karakteristik seduhan, atau observasi cupping..."
                className="flex-1 bg-transparent text-[11.5px] print:text-[11px] text-zinc-900 placeholder:text-zinc-300 print:placeholder:text-transparent focus:outline-none"
              />
            </div>

            <div className="w-[96px] print:w-[88px] shrink-0 border-l border-zinc-900 bg-[#F5D5CE] flex items-center justify-center px-2">
              <span className="text-[12px] print:text-[11.5px] font-bold text-zinc-900 whitespace-nowrap">
                Final Score
              </span>
            </div>
          </div>

          {/* ROW 3, Track 11: Final Score Value Box (flush with Notes/Final Score row and Total Score column) */}
          <div className="border-t-2 border-b-2 border-r-2 border-zinc-900 bg-white flex items-center justify-center px-1">
            <span
              className={`font-mono-num text-[13px] font-bold ${
                scores.finalScore !== null ? 'text-zinc-900' : 'text-zinc-300 no-print'
              }`}
            >
              {scores.finalScore !== null ? formatScore(scores.finalScore) : '—'}
            </span>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};
