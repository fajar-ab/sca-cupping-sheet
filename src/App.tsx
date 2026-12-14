import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Save,
  FileSpreadsheet,
  Upload,
  RotateCcw,
  Printer,
  Sparkles,
  Check,
  AlertCircle,
  X,
} from 'lucide-react';
import { CuppingSample, CuppingSession } from './types/cupping';
import {
  createEmptySample,
  createEmptySession,
  createId,
  exportSessionToCsv,
  importSessionFromCsv,
  isSampleEmpty,
  populateDemoIntoSession,
} from './utils/cuppingScoring';
import { ScaHeader } from './components/ScaHeader';
import { SampleBlock } from './components/SampleBlock';
import { SummaryView } from './components/SummaryView';
import { HistoryView } from './components/HistoryView';

type ActiveTab = 'form' | 'summary' | 'history';

const DRAFT_STORAGE_KEY = 'sca_cupping_active_draft_v1';
const HISTORY_STORAGE_KEY = 'sca_cupping_saved_sessions_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('form');
  const [session, setSession] = useState<CuppingSession>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CuppingSession;
        if (parsed && Array.isArray(parsed.samples) && parsed.samples.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore storage read error
    }
    return createEmptySession();
  });

  const [savedSessions, setSavedSessions] = useState<CuppingSession[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CuppingSession[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read error
    }
    return [];
  });

  type NoticeState = { type: 'success' | 'error'; message: string } | null;
  const [notice, setNotice] = useState<NoticeState>(null);
  const [forceDesktopSheet, setForceDesktopSheet] = useState(false);
  const [dateManuallySet, setDateManuallySet] = useState(false);
  const csvInputRef = useRef<HTMLInputElement | null>(null);

  const isFormCompletelyEmpty =
    !session.name.trim() &&
    !session.tableNo.trim() &&
    session.samples.every(isSampleEmpty);

  // Auto-save active draft & keep matching saved history entry in sync
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore storage quota errors
    }

    setSavedSessions((prev) => {
      const idx = prev.findIndex((item) => item.id === session.id);
      if (idx < 0) return prev;
      if (prev[idx].updatedAt === session.updatedAt) return prev;
      const next = [...prev];
      next[idx] = session;
      return next;
    });
  }, [session]);

  // Persist history list
  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(savedSessions));
    } catch {
      // ignore storage quota errors
    }
  }, [savedSessions]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    const nextNotice: NoticeState = { type, message };
    setNotice(nextNotice);
    setTimeout(() => {
      setNotice((prev) => (prev === nextNotice ? null : prev));
    }, type === 'error' ? 5500 : 2800);
  };

  const updateSample = (index: number, updated: CuppingSample) => {
    setSession((prev) => {
      const nextSamples = [...prev.samples];
      nextSamples[index] = updated;
      return {
        ...prev,
        samples: nextSamples,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const addSample = () => {
    const nextCount = session.samples.length + 1;
    setSession((prev) => ({
      ...prev,
      samples: [...prev.samples, createEmptySample('')],
      updatedAt: new Date().toISOString(),
    }));
    showToast(`Sampel ke-${nextCount} ditambahkan`);
  };

  const duplicateSample = (index: number) => {
    const sourceSample = session.samples[index];
    if (!sourceSample) return;

    setSession((prev) => {
      const source = prev.samples[index];
      if (!source) return prev;
      const clone: CuppingSample = {
        ...source,
        id: createId(),
        sampleNo: source.sampleNo ? `${source.sampleNo}-COPY` : '',
        uniformityCups: [...source.uniformityCups] as CuppingSample['uniformityCups'],
        cleanCupCups: [...source.cleanCupCups] as CuppingSample['cleanCupCups'],
        sweetnessCups: [...source.sweetnessCups] as CuppingSample['sweetnessCups'],
      };
      const next = [...prev.samples];
      next.splice(index + 1, 0, clone);
      return {
        ...prev,
        samples: next,
        updatedAt: new Date().toISOString(),
      };
    });

    const label = sourceSample.sampleNo.trim()
      ? `Sampel "${sourceSample.sampleNo.trim()}"`
      : `Sampel ke-${index + 1}`;
    showToast(`${label} diduplikat`);
  };

  const deleteSample = (index: number) => {
    if (session.samples.length <= 1) {
      showToast('Minimal harus ada 1 sampel pada formulir', 'error');
      return;
    }

    const targetSample = session.samples[index];
    if (!targetSample) return;

    setSession((prev) => {
      if (prev.samples.length <= 1) return prev;
      return {
        ...prev,
        samples: prev.samples.filter((_, idx) => idx !== index),
        updatedAt: new Date().toISOString(),
      };
    });

    const label = targetSample.sampleNo.trim()
      ? `Sampel "${targetSample.sampleNo.trim()}"`
      : `Sampel ke-${index + 1}`;
    showToast(`${label} dihapus`);
  };

  const handleSaveToHistory = () => {
    const stamped: CuppingSession = {
      ...session,
      updatedAt: new Date().toISOString(),
    };
    setSavedSessions((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === stamped.id);
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = stamped;
        return next;
      }
      return [stamped, ...prev];
    });
    showToast('Sesi berhasil disimpan ke riwayat');
  };

  const handleExportCsv = (target: CuppingSession = session) => {
    const csv = exportSessionToCsv(target);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const cleanPart = (val: string) =>
      val
        .trim()
        .replace(/[\\/:*?"<>|]+/g, '-')
        .replace(/\s+/g, ' ');
    const parts = [
      'SCA-Cupping',
      cleanPart(target.name),
      cleanPart(target.tableNo),
      cleanPart(target.date) || 'undated',
    ].filter(Boolean);
    a.href = url;
    a.download = `${parts.join(' ')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('File CSV berhasil diunduh');
  };

  const handleTriggerImportCsv = () => {
    csvInputRef.current?.click();
  };

  const handleImportCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const isCsvExt = file.name.toLowerCase().endsWith('.csv');
      const isCsvMime =
        !file.type ||
        file.type.includes('csv') ||
        file.type === 'text/plain' ||
        file.type === 'application/vnd.ms-excel';

      if (!isCsvExt && !isCsvMime) {
        showToast('Gagal mengimpor CSV: Pilih file dengan ekstensi .csv.', 'error');
        return;
      }

      if (file.size === 0) {
        showToast('Gagal mengimpor CSV: File yang dipilih kosong.', 'error');
        return;
      }

      const content = await file.text();
      const result = importSessionFromCsv(content);
      if (!result.ok) {
        showToast(`Gagal mengimpor CSV: ${result.error}`, 'error');
        return;
      }

      setSession(result.session);
      setActiveTab('form');
      showToast(
        `Berhasil mengimpor ${result.sampleCount} sampel dari "${file.name}".`,
        'success'
      );
    } catch {
      showToast('Gagal mengimpor CSV: Terjadi kesalahan saat membaca file.', 'error');
    } finally {
      e.target.value = '';
    }
  };

  const handleLoadDemo = () => {
    const { session: nextSession, filledCount, appended } = populateDemoIntoSession(session);
    setSession(nextSession);
    setActiveTab('form');
    if (appended) {
      showToast('1 contoh sampel ditambahkan tanpa menghapus data Anda');
    } else {
      showToast(`${filledCount} slot sampel kosong diisi contoh`);
    }
  };

  const handleResetForm = () => {
    setSession(createEmptySession());
    setDateManuallySet(false);
    setActiveTab('form');
    showToast('Formulir baru siap diisi');
  };

  const handlePrint = () => {
    if (activeTab !== 'form') {
      setActiveTab('form');
      setTimeout(() => window.print(), 150);
    } else {
      window.print();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-100 text-zinc-900 print:block print:min-h-0 print:bg-white">
      {/* Top Bar Contract: Brand Wordmark — 3 Concise Nav Links — 1 Primary Action */}
      <header className="no-print print:hidden md:sticky md:top-0 z-30 bg-white border-b border-zinc-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className="font-display text-sm sm:text-base font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="sm:hidden">SCA Cupping</span>
            <span className="hidden sm:inline">SCA Cupping Sheet</span>
          </button>

          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveTab('form')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeTab === 'form'
                  ? 'border-[#C43E22] text-zinc-900 font-semibold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Formulir
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('summary')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeTab === 'summary'
                  ? 'border-[#C43E22] text-zinc-900 font-semibold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <span className="sm:hidden">Skor</span>
              <span className="hidden sm:inline">Ringkasan Skor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeTab === 'history'
                  ? 'border-[#C43E22] text-zinc-900 font-semibold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900'
              }`}
            >
              Riwayat ({savedSessions.length})
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Cetak / PDF"
              title="Cetak / PDF"
              className="inline-flex items-center justify-center gap-2 p-2 sm:px-4 sm:py-2 text-xs font-semibold text-white bg-[#C43E22] hover:bg-[#AA331A] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Cetak / PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hidden CSV file picker */}
      <input
        ref={csvInputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={handleImportCsvFile}
        className="hidden"
        aria-hidden="true"
      />

      {/* Main Content */}
      <main className="flex-1 print:block">
        {activeTab === 'form' && (
          <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-4 sm:py-5 print:max-w-none print:px-0 print:py-0">
            {/* Workspace Action Toolbar (Hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={addSample}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Sampel</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveToHistory}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-300 hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Sesi</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportCsv(session)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-300 hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Ekspor CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleTriggerImportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-300 hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Impor CSV</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setForceDesktopSheet((v) => !v)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{forceDesktopSheet ? 'Mode Mobile' : 'Lihat Format Kertas'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 bg-white border border-zinc-300 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Isi Contoh</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 bg-white border border-zinc-300 hover:text-[#C43E22] hover:bg-zinc-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Authentic Paper Sheet Canvas (responsive on mobile, exact 1220px+ grid on desktop/print) */}
            <div className="print-scroll-wrap overflow-x-auto print:overflow-visible pb-4 print:pb-0">
              <div
                className={`print-sheet bg-white border border-zinc-300 shadow-sm print:border-0 print:shadow-none ${
                  forceDesktopSheet
                    ? 'min-w-[1220px] px-7 py-6'
                    : 'w-full lg:min-w-[1220px] px-4 py-4 sm:px-7 sm:py-6'
                }`}
              >
                <ScaHeader
                  name={session.name}
                  date={session.date}
                  tableNo={session.tableNo}
                  forceDesktopSheet={forceDesktopSheet}
                  hideDateOnPrint={isFormCompletelyEmpty && !dateManuallySet}
                  onChangeName={(val) =>
                    setSession((prev) => ({
                      ...prev,
                      name: val,
                      updatedAt: new Date().toISOString(),
                    }))
                  }
                  onChangeDate={(val) => {
                    setDateManuallySet(true);
                    setSession((prev) => ({
                      ...prev,
                      date: val,
                      updatedAt: new Date().toISOString(),
                    }));
                  }}
                  onChangeTableNo={(val) =>
                    setSession((prev) => ({
                      ...prev,
                      tableNo: val,
                      updatedAt: new Date().toISOString(),
                    }))
                  }
                />

                {/* Sample Rows Stack */}
                <div className="space-y-6 print:space-y-4 mt-2 print:mt-4">
                  {session.samples.map((sample, idx) => (
                    <SampleBlock
                      key={sample.id}
                      sample={sample}
                      index={idx}
                      canDelete={session.samples.length > 1}
                      forceDesktopSheet={forceDesktopSheet}
                      onChange={(updated) => updateSample(idx, updated)}
                      onDelete={() => deleteSample(idx)}
                      onDuplicate={() => duplicateSample(idx)}
                    />
                  ))}
                </div>

                {/* Subtle bottom action inside form sheet (hidden in print) */}
                <div
                  className={`no-print print:hidden mt-5 pt-4 border-t border-zinc-100 flex justify-between gap-2 text-xs text-zinc-500 ${
                    forceDesktopSheet
                      ? 'flex-row items-center'
                      : 'flex-col sm:flex-row sm:items-center'
                  }`}
                >
                  <span>
                    Klik garis skala 6–10 atau ketik langsung di kotak Score. Klik kotak cangkir untuk menandai Uniformity, Clean Cup, dan Sweetness (2 poin/cangkir).
                  </span>
                  <button
                    type="button"
                    onClick={addSample}
                    className={`inline-flex items-center gap-1 font-semibold text-[#C43E22] hover:underline whitespace-nowrap shrink-0 cursor-pointer ${
                      forceDesktopSheet ? 'ml-4' : 'sm:ml-4'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Baris Sampel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'summary' && (
          <SummaryView session={session} onGoToForm={() => setActiveTab('form')} />
        )}

        {activeTab === 'history' && (
          <HistoryView
            sessions={savedSessions}
            activeSessionId={session.id}
            onLoadSession={(loaded) => {
              setSession(loaded);
              setActiveTab('form');
              showToast('Sesi dimuat ke formulir');
            }}
            onDeleteSession={(id) => {
              setSavedSessions((prev) => prev.filter((item) => item.id !== id));
              showToast('Sesi dihapus dari riwayat');
            }}
            onExportCsv={handleExportCsv}
            onImportCsv={handleTriggerImportCsv}
            onCreateNew={handleResetForm}
          />
        )}
      </main>

      {/* Floating Toast Notification */}
      {notice && (
        <div
          role={notice.type === 'error' ? 'alert' : 'status'}
          className={`no-print fixed bottom-5 right-5 z-50 flex items-center gap-2 max-w-[calc(100vw-2.5rem)] px-4 py-2.5 text-xs font-medium rounded-md shadow-lg ${
            notice.type === 'error'
              ? 'bg-[#C43E22] text-white'
              : 'bg-zinc-900 text-white'
          }`}
        >
          {notice.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-white shrink-0" />
          ) : (
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span className="break-words">{notice.message}</span>
          {notice.type === 'error' && (
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Tutup notifikasi"
              className="ml-1 p-0.5 rounded hover:bg-white/15 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
