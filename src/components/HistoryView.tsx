import React, { useState } from 'react';
import { Download, Upload, FolderOpen, Trash2, Search } from 'lucide-react';
import { CuppingSession } from '../types/cupping';
import { calculateSampleScores, formatScore } from '../utils/cuppingScoring';

interface HistoryViewProps {
  sessions: CuppingSession[];
  activeSessionId: string;
  onLoadSession: (session: CuppingSession) => void;
  onDeleteSession: (id: string) => void;
  onExportCsv: (session: CuppingSession) => void;
  onImportCsv?: () => void;
  onCreateNew: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  sessions,
  activeSessionId,
  onLoadSession,
  onDeleteSession,
  onExportCsv,
  onImportCsv,
  onCreateNew,
}) => {
  const [query, setQuery] = useState('');

  const filtered = sessions.filter((s) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const sampleMatch = s.samples.some((smp) =>
      smp.sampleNo.toLowerCase().includes(q) || smp.notes.toLowerCase().includes(q)
    );
    return (
      s.name.toLowerCase().includes(q) ||
      s.tableNo.toLowerCase().includes(q) ||
      s.date.toLowerCase().includes(q) ||
      sampleMatch
    );
  });

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200 pb-5 mb-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Riwayat Sesi Tersimpan
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Sesi yang Anda simpan tersimpan otomatis di browser ini dan dapat dibuka kembali atau diekspor kapan saja.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, sampel, meja..."
              className="pl-8 pr-3 py-2 text-xs bg-white border border-zinc-300 rounded-md w-full sm:w-[220px] focus:border-[#C43E22] focus:outline-none"
            />
          </div>
          {onImportCsv && (
            <button
              type="button"
              onClick={onImportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Impor CSV</span>
            </button>
          )}
          <button
            type="button"
            onClick={onCreateNew}
            className="px-4 py-2 text-xs font-semibold text-white bg-zinc-900 rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sesi Baru
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-zinc-200 p-12 text-center">
          <h3 className="text-base font-semibold text-zinc-900">
            {sessions.length === 0
              ? 'Belum ada sesi cupping tersimpan'
              : 'Tidak ada sesi yang cocok dengan pencarian'}
          </h3>
          <p className="text-sm text-zinc-500 mt-1 max-w-md mx-auto">
            {sessions.length === 0
              ? 'Isi formulir SCA Arabica Cupping lalu klik "Simpan Sesi" pada toolbar untuk menyimpan catatan cupping Anda.'
              : 'Coba kata kunci lain atau kosongkan kolom pencarian.'}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 divide-y divide-zinc-200">
          {filtered.map((s) => {
            const topScore = s.samples.reduce<number | null>((max, smp) => {
              const fs = calculateSampleScores(smp).finalScore;
              if (fs === null) return max;
              return max === null || fs > max ? fs : max;
            }, null);
            const isActive = s.id === activeSessionId;

            return (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-zinc-50/70 transition-colors"
              >
                <div className="min-w-[260px]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-zinc-900">
                      {s.name || 'Sesi Tanpa Nama'}
                    </span>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#C43E22]">
                        · Sedang Dibuka
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mt-1 tabular-nums">
                    <span>{s.date || 'Tanpa tanggal'}</span>
                    <span aria-hidden="true">·</span>
                    <span>Meja {s.tableNo || '-'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{s.samples.length} sampel</span>
                    {topScore !== null && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-zinc-700">
                          Skor tertinggi {formatScore(topScore)}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onExportCsv(s)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoadSession(s)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 rounded-md hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Buka Formulir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteSession(s.id)}
                    title="Hapus sesi"
                    className="inline-flex items-center justify-center p-1.5 text-zinc-400 hover:text-[#C43E22] hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
