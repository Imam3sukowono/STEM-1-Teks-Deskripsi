import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileCheck2,
  Save,
  Wrench,
} from 'lucide-react';
import {
  ASSETS,
  HELPER_ADJECTIVES,
  WRITING_OBJECTS,
} from '../data/mpiData';
import { ActivePage, WritingDraft } from '../types/mpi';
import { AnalysisResult, analyzeDescriptiveDraft } from '../utils/textAnalyzer';
import { MascotGuide } from './MascotGuide';
import { MissionSuccessBanner } from './MissionSuccessBanner';
import { ResilientImage } from './ResilientImage';

interface Mission3WritingProps {
  draft: WritingDraft;
  onUpdateDraft: (draft: WritingDraft) => void;
  onSaveDraft: () => void;
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (page: ActivePage) => void;
}

export function Mission3Writing({
  draft,
  onUpdateDraft,
  onSaveDraft,
  isCompleted,
  onComplete,
  onNavigate,
}: Mission3WritingProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [savedNotice, setSavedNotice] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const selectedObjMeta =
    WRITING_OBJECTS.find((o) => o.id === draft.selectedObject) ||
    WRITING_OBJECTS[0];

  const updateField = <K extends keyof WritingDraft>(
    key: K,
    value: WritingDraft[K]
  ) => {
    onUpdateDraft({ ...draft, [key]: value });
    setSavedNotice(false);
  };

  const handleSaveClick = () => {
    onSaveDraft();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleApplyStep2ToOutline = () => {
    const visualNote = draft.step2Visual.trim();
    const soundNote = draft.step2Sound.trim();
    const smellNote = draft.step2Smell.trim();
    const textureNote = draft.step2Texture.trim();
    const stemNote = draft.step2StemNote.trim();

    const combinedDetails = [visualNote, soundNote, smellNote, textureNote, stemNote]
      .filter(Boolean)
      .join(' ');

    onUpdateDraft({
      ...draft,
      outlineIdentifikasi:
        draft.outlineIdentifikasi ||
        `${selectedObjMeta.label} berada di lingkungan sekolah kami dan memiliki ciri yang khas.`,
      outlineDeskripsi: draft.outlineDeskripsi || combinedDetails,
      outlinePenutup:
        draft.outlinePenutup ||
        (draft.engineeringIdea
          ? `Kondisi ini memberi kesan penting bagi kami, dan dapat diperbaiki dengan ${draft.engineeringIdea}.`
          : ''),
    });
  };

  const handleApplyOutlineToEssay = () => {
    onUpdateDraft({
      ...draft,
      title: draft.title || selectedObjMeta.label,
      identifikasi: draft.identifikasi || draft.outlineIdentifikasi,
      deskripsiBagian: draft.deskripsiBagian || draft.outlineDeskripsi,
      penutup: draft.penutup || draft.outlinePenutup,
    });
  };

  const handleInsertAdjective = (adj: string) => {
    if (currentStep === 2) {
      const current = draft.step2Visual.trim();
      updateField('step2Visual', current ? `${current} ${adj}` : adj);
    } else if (currentStep === 4) {
      const current = draft.deskripsiBagian.trim();
      updateField('deskripsiBagian', current ? `${current} ${adj}` : adj);
    }
  };

  const handleCheckText = () => {
    onSaveDraft();
    const result = analyzeDescriptiveDraft(draft);
    setAnalysis(result);
    setReviewMode(true);
    if (result.passed) {
      onComplete();
    }
  };

  const steps = [
    { num: 1 as const, label: '1. Tentukan Objek' },
    { num: 2 as const, label: '2. Kumpulkan Detail' },
    { num: 3 as const, label: '3. Buat Kerangka' },
    { num: 4 as const, label: '4. Susun Teks' },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono-nums font-semibold text-sky-700 mb-1">
            Bagian 03 · Merancang dan Menulis Teks Deskripsi
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Rancang Deskripsi Sungaimu
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="self-start sm:self-auto px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
        >
          Kembali ke Beranda
        </button>
      </div>

      <MascotGuide
        message="Ikuti 4 langkah bertahap di bawah ini untuk merancang teks deskripsi yang jelas dan terperinci. Kamu juga bisa memasukkan gagasan sederhana perbaikan lingkungan!"
      />

      {/* Step Indicator */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap gap-1.5">
        {steps.map((step) => (
          <button
            key={step.num}
            type="button"
            onClick={() => {
              setReviewMode(false);
              setCurrentStep(step.num);
            }}
            className={`flex-1 min-w-[140px] px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors text-center whitespace-nowrap ${
              currentStep === step.num
                ? 'bg-sky-600 text-white'
                : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {step.label}
          </button>
        ))}
      </div>

      {/* Step 1: Tentukan Objek */}
      {currentStep === 1 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-slate-200 rounded-xl p-6">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h2 className="text-xl font-display font-bold text-slate-900">
                Langkah 1 — Tentukan Objek
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pilih satu objek lingkungan sekolah yang akan kamu amati dan deskripsikan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WRITING_OBJECTS.map((obj) => {
                const selected = draft.selectedObject === obj.id;
                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => updateField('selectedObject', obj.id)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      selected
                        ? 'bg-sky-50 border-sky-600 text-slate-900'
                        : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{obj.id}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-sky-600" />}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{obj.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2">
              <p className="text-xs font-semibold text-sky-800">
                Fokus Pengamatan: {selectedObjMeta.label}
              </p>
              <p className="text-sm text-slate-700">{selectedObjMeta.promptTip}</p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
              >
                <span>Lanjut ke Langkah 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
            <div className="h-56 sm:h-64 bg-slate-100">
              <ResilientImage
                src={ASSETS.cleanVsMurky}
                alt="Perbandingan kondisi sungai keruh dan sungai bersih dengan saringan batu"
                className="w-full h-full object-cover"
                fallbackTitle="Inspirasi Objek Sungai"
              />
            </div>
            <div className="p-4 space-y-1.5">
              <p className="text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                <span>Inspirasi STEM Engineering</span>
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedObjMeta.engineeringTip}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Step 2: Kumpulkan Detail */}
      {currentStep === 2 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-display font-bold text-slate-900">
                Langkah 2 — Kumpulkan Detail ({selectedObjMeta.label})
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Amati objek menggunakan pancaindra dan catat detail pentingnya di bawah ini.
              </p>
            </div>
          </div>

          {/* Clickable Helper Adjectives */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              Kata Sifat Bantuan (klik untuk menambahkan ke kolom pengamatan visual):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HELPER_ADJECTIVES.map((adj) => (
                <button
                  key={adj}
                  type="button"
                  onClick={() => handleInsertAdjective(adj)}
                  className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-300 hover:border-sky-500 hover:text-sky-700 rounded-md transition-colors"
                >
                  + {adj}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                1. Apa yang terlihat? (Warna, bentuk, benda di sekitar)
              </label>
              <textarea
                rows={3}
                value={draft.step2Visual}
                onChange={(e) => updateField('step2Visual', e.target.value)}
                placeholder="Contoh: Air sungai berwarna cokelat keruh dan di tepinya tersangkut botol plastik serta daun kering."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                2. Apa yang terdengar? (Suara di lokasi)
              </label>
              <textarea
                rows={3}
                value={draft.step2Sound}
                onChange={(e) => updateField('step2Sound', e.target.value)}
                placeholder="Contoh: Suara gemericik air terdengar pelan karena tertahan ranting dan batu."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                3. Apa yang tercium? (Aroma di sekitar objek)
              </label>
              <textarea
                rows={2}
                value={draft.step2Smell}
                onChange={(e) => updateField('step2Smell', e.target.value)}
                placeholder="Contoh: Bau tidak sedap dan sedikit asam tercium saat angin bertiup."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                4. Bagaimana tekstur atau kondisi permukaannya?
              </label>
              <textarea
                rows={2}
                value={draft.step2Texture}
                onChange={(e) => updateField('step2Texture', e.target.value)}
                placeholder="Contoh: Batu di tepi sungai terasa kasar, sedangkan bagian yang basah berlumut terasa licin."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                5. Hal menarik / Data ukuran sederhana (STEM Math & Science)
              </label>
              <input
                type="text"
                value={draft.step2StemNote}
                onChange={(e) => updateField('step2StemNote', e.target.value)}
                placeholder="Contoh: Lebar sungai sekitar 3,5 meter dengan 5 sampah plastik dalam area 2 meter."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                6. Ide Solusi Lingkungan Sederhana (STEM Engineering)
              </label>
              <input
                type="text"
                value={draft.engineeringIdea}
                onChange={(e) => updateField('engineeringIdea', e.target.value)}
                placeholder="Contoh: Pembuatan saringan batu kerikil sederhana dan jaring penangkap sampah."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSaveClick}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{savedNotice ? 'Tersimpan!' : 'Simpan Rancangan'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleApplyStep2ToOutline();
                  setCurrentStep(3);
                }}
                className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
              >
                <span>Lanjut ke Langkah 3</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Step 3: Buat Kerangka */}
      {currentStep === 3 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-display font-bold text-slate-900">
                Langkah 3 — Buat Kerangka
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Susun kerangka singkat ke dalam 3 struktur teks deskripsi sebelum menulis paragraf utuh.
              </p>
            </div>

            <button
              type="button"
              onClick={handleApplyStep2ToOutline}
              className="px-3.5 py-2 text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap self-start"
            >
              Isi Otomatis dari Langkah 2
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="block text-sm font-bold text-slate-900">
                1. Identifikasi
              </label>
              <p className="text-xs text-slate-600">
                Tuliskan pengenalan singkat objek (nama objek, letak, dan gambaran umum).
              </p>
              <textarea
                rows={2}
                value={draft.outlineIdentifikasi}
                onChange={(e) => updateField('outlineIdentifikasi', e.target.value)}
                placeholder="Contoh: Sungai kecil selebar 3,5 meter di belakang sekolah kami mengalir di antara semak liar."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="block text-sm font-bold text-slate-900">
                2. Deskripsi Bagian
              </label>
              <p className="text-xs text-slate-600">
                Tuliskan detail objek berdasarkan pengamatan pancaindra (warna, bau, suara, tekstur, benda di sekitar).
              </p>
              <textarea
                rows={3}
                value={draft.outlineDeskripsi}
                onChange={(e) => updateField('outlineDeskripsi', e.target.value)}
                placeholder="Contoh: Air berwarna cokelat keruh, sampah botol plastik menumpuk di tepi, batu terasa kasar dan licin, bau menyengat tercium."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <label className="block text-sm font-bold text-slate-900">
                3. Penutup atau Kesan
              </label>
              <p className="text-xs text-slate-600">
                Tuliskan kesan, perasaan, atau pendapatmu terhadap objek (boleh sertakan gagasan perbaikannya).
              </p>
              <textarea
                rows={2}
                value={draft.outlinePenutup}
                onChange={(e) => updateField('outlinePenutup', e.target.value)}
                placeholder="Contoh: Kondisi sungai ini terasa memprihatinkan dan membutuhkan kerja bakti serta saringan batu sederhana agar kembali bersih."
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => {
                handleApplyOutlineToEssay();
                setCurrentStep(4);
              }}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
            >
              <span>Lanjut ke Langkah 4: Susun Teks</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Step 4: Susun Teks Deskripsi */}
      {currentStep === 4 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {!reviewMode ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-slate-900">
                    Langkah 4 — Susun Teks Deskripsi
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Kembangkan kerangkamu menjadi teks deskripsi lengkap yang hidup menggunakan kata sifat dan pancaindra.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleApplyOutlineToEssay}
                  className="px-3.5 py-2 text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors whitespace-nowrap self-start"
                >
                  Salin dari Kerangka
                </button>
              </div>

              {/* Helper adjectives bar */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  Klik kata sifat untuk ditambahkan ke Deskripsi Bagian:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {HELPER_ADJECTIVES.map((adj) => (
                    <button
                      key={adj}
                      type="button"
                      onClick={() => handleInsertAdjective(adj)}
                      className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-300 hover:border-sky-500 hover:text-sky-700 rounded-md transition-colors"
                    >
                      + {adj}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-900">
                    Judul
                  </label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    placeholder="Contoh: Wajah Keruh Sungai di Belakang Sekolah"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-900">
                    Identifikasi Objek
                  </label>
                  <textarea
                    rows={3}
                    value={draft.identifikasi}
                    onChange={(e) => updateField('identifikasi', e.target.value)}
                    placeholder="Tuliskan paragraf pengenalan objek secara jelas..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-900">
                    Deskripsi Bagian
                  </label>
                  <textarea
                    rows={5}
                    value={draft.deskripsiBagian}
                    onChange={(e) => updateField('deskripsiBagian', e.target.value)}
                    placeholder="Gambarkan detail warna, ukuran, suara, bau, dan tekstur objek agar pembaca seolah melihat langsung..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-sky-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-bold text-slate-900">
                    Penutup atau Kesan
                  </label>
                  <textarea
                    rows={3}
                    value={draft.penutup}
                    onChange={(e) => updateField('penutup', e.target.value)}
                    placeholder="Tuliskan kesan, perasaan, atau harapanmu terhadap objek..."
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSaveClick}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>{savedNotice ? 'Rancangan Tersimpan!' : 'Simpan Rancangan'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCheckText}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
                  >
                    <FileCheck2 className="w-4 h-4" />
                    <span>Periksa Teks</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Review & Automatic Feedback Mode */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-sky-700 mb-1">
                    Hasil Pemeriksaan Otomatis
                  </p>
                  <h2 className="text-xl font-display font-bold text-slate-900">
                    Pratinjau & Umpan Balik Teks Deskripsi
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setReviewMode(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors self-start"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Kembali Mengedit</span>
                </button>
              </div>

              {analysis && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Compiled Essay Preview */}
                  <article className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
                    <h3 className="text-xl font-display font-bold text-slate-900 text-center">
                      {draft.title || '(Tanpa Judul)'}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                      {draft.identifikasi || <em className="text-slate-400">Identifikasi belum diisi.</em>}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                      {draft.deskripsiBagian || <em className="text-slate-400">Deskripsi bagian belum diisi.</em>}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                      {draft.penutup || <em className="text-slate-400">Penutup belum diisi.</em>}
                    </p>
                  </article>

                  {/* Feedback Box */}
                  <div className="lg:col-span-5 space-y-4">
                    <div
                      className={`rounded-xl border p-5 space-y-3 ${
                        analysis.passed
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-amber-50 border-amber-200'
                      }`}
                    >
                      <p className="text-xs font-semibold text-slate-800">
                        Evaluasi Kelengkapan & Ciri Kebahasaan
                      </p>
                      <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
                        {analysis.feedbackMessages.map((msg) => (
                          <li key={msg}>{msg}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Total Kata</span>
                        <span className="font-mono-nums font-bold text-slate-900">
                          {analysis.totalWords} kata
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Kata Sifat Terdeteksi</span>
                        <span className="font-semibold text-slate-900">
                          {analysis.foundAdjectives.length > 0
                            ? analysis.foundAdjectives.join(', ')
                            : 'Belum terdeteksi'}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-200 space-y-1.5">
                        <span className="text-slate-600 block font-semibold">
                          Pancaindra yang Muncul:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5 text-slate-700">
                          <span>
                            Penglihatan: {analysis.foundSenses.penglihatan ? 'Ada' : 'Belum'}
                          </span>
                          <span>
                            Penciuman: {analysis.foundSenses.penciuman ? 'Ada' : 'Belum'}
                          </span>
                          <span>
                            Pendengaran: {analysis.foundSenses.pendengaran ? 'Ada' : 'Belum'}
                          </span>
                          <span>
                            Perabaan: {analysis.foundSenses.perabaan ? 'Ada' : 'Belum'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setReviewMode(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Kembali Mengedit</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveClick}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-sky-700 bg-sky-50 border border-sky-200 hover:bg-sky-100 rounded-lg transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{savedNotice ? 'Tersimpan!' : 'Simpan Rancangan'}</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {isCompleted && (
        <MissionSuccessBanner
          message="Keren! Kamu berhasil merancang teks deskripsi!"
          subtext="Bagian 3 selesai dan ditandai centang. Tantangan terakhir, Kuis Deskripsi, sekarang sudah terbuka."
          nextLabel="Lanjut ke Bagian 4: Kuis"
          onNext={() => onNavigate('mission-4')}
          onHome={() => onNavigate('home')}
        />
      )}
    </main>
  );
}
