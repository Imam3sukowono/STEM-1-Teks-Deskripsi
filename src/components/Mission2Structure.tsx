import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  Hand,
  Layers,
  Sparkles,
  Volume2,
  Wind,
} from 'lucide-react';
import {
  ADJECTIVES_DATA,
  INTERACTIVE_ADJECTIVE_TARGETS,
  SAMPLE_PARAGRAPHS,
  SENSE_MATCH_ITEMS,
  SENSES_EXAMPLES,
} from '../data/mpiData';
import { ActivePage } from '../types/mpi';
import { MascotGuide } from './MascotGuide';
import { MissionSuccessBanner } from './MissionSuccessBanner';

interface Mission2StructureProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (page: ActivePage) => void;
}

type MaterialTab = 'ciri' | 'struktur';
type ActivityStage = 'struktur' | 'katasifat' | 'pancaindra';

export function Mission2Structure({
  isCompleted,
  onComplete,
  onNavigate,
}: Mission2StructureProps) {
  const [materialTab, setMaterialTab] = useState<MaterialTab>('ciri');
  const [selectedAdjective, setSelectedAdjective] = useState(ADJECTIVES_DATA[0]);

  const [activityStage, setActivityStage] = useState<ActivityStage>('struktur');

  // Activity 1: Structure labeling
  const [structureChoices, setStructureChoices] = useState<Record<string, string>>({});
  const [structureChecked, setStructureChecked] = useState(false);

  // Activity 2: Clicking adjectives in the sample text
  const [clickedAdjectives, setClickedAdjectives] = useState<string[]>([]);
  const [wrongWordTip, setWrongWordTip] = useState<string | null>(null);

  // Activity 3: Sense matching
  const [senseAnswers, setSenseAnswers] = useState<Record<string, string>>({});
  const [senseChecked, setSenseChecked] = useState(false);

  const isActivity1Solved = SAMPLE_PARAGRAPHS.every(
    (p) => structureChoices[p.id] === p.correctStructure
  );

  const isActivity2Solved = clickedAdjectives.length >= 5;

  const isActivity3Solved = SENSE_MATCH_ITEMS.every(
    (item) => senseAnswers[item.id] === item.correctSense
  );

  const handleCheckStructure = () => {
    setStructureChecked(true);
  };

  const handleTokenClick = (rawWord: string) => {
    const clean = rawWord.toLowerCase().replace(/[^\p{L}-]/gu, '');
    if (INTERACTIVE_ADJECTIVE_TARGETS.includes(clean)) {
      setWrongWordTip(null);
      if (!clickedAdjectives.includes(clean)) {
        setClickedAdjectives((prev) => [...prev, clean]);
      }
    } else if (clean.length > 0) {
      setWrongWordTip(
        `Kata “${clean}” bukan kata sifat pada daftar target. Cari kata yang menerangkan keadaan, warna, ukuran, atau sifat benda!`
      );
    }
  };

  const handleCheckSenses = () => {
    setSenseChecked(true);
    if (isActivity1Solved && isActivity2Solved && isActivity3Solved) {
      onComplete();
    }
  };

  // Also trigger completion if all 3 become solved in any order
  const handleFinalVerify = () => {
    setStructureChecked(true);
    setSenseChecked(true);
    if (isActivity1Solved && isActivity2Solved && isActivity3Solved) {
      onComplete();
    }
  };

  const renderSenseIcon = (sense: string) => {
    switch (sense) {
      case 'Penciuman':
        return <Wind className="w-4 h-4 text-amber-700" />;
      case 'Pendengaran':
        return <Volume2 className="w-4 h-4 text-sky-700" />;
      case 'Perabaan':
        return <Hand className="w-4 h-4 text-emerald-700" />;
      default:
        return <Eye className="w-4 h-4 text-sky-700" />;
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono-nums font-semibold text-sky-700 mb-1">
            Bagian 02 · Ciri Kebahasaan & Struktur Teks Deskripsi
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Kenali Ciri dan Struktur Deskripsi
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
        message="Pelajari ciri-ciri dan 3 struktur teks deskripsi di bawah ini, lalu selesaikan 3 aktivitas interaktif pada teks contoh 'Sungai di Belakang Sekolah'!"
      />

      {/* Interactive Material Section */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-800 inline-flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-600" />
            <span>Materi Interaktif Teks Deskripsi</span>
          </span>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setMaterialTab('ciri')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                materialTab === 'ciri'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              A. Ciri-Ciri & Pancaindra
            </button>
            <button
              type="button"
              onClick={() => setMaterialTab('struktur')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                materialTab === 'struktur'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              B. Struktur Teks Deskripsi
            </button>
          </div>
        </div>

        {materialTab === 'ciri' ? (
          <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Ciri-ciri & Kata Sifat */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-lg font-display font-bold text-slate-900 mb-3">
                  A. Ciri-Ciri Teks Deskripsi
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  <li>Menggambarkan objek secara terperinci.</li>
                  <li>Menggunakan kata-kata yang berkaitan dengan pancaindra.</li>
                  <li>Menggunakan kata sifat untuk memperjelas gambaran objek.</li>
                  <li>Menggunakan kalimat yang membuat pembaca seolah-olah melihat atau merasakan objek.</li>
                  <li>Menggambarkan objek secara spesifik.</li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <p className="text-xs font-semibold text-slate-700">
                  Klik contoh kata sifat untuk melihat arti dan contoh kalimatnya:
                </p>
                <div className="flex flex-wrap gap-2">
                  {ADJECTIVES_DATA.map((adj) => {
                    const active = selectedAdjective.word === adj.word;
                    return (
                      <button
                        key={adj.word}
                        type="button"
                        onClick={() => setSelectedAdjective(adj)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                          active
                            ? 'bg-sky-600 text-white border-sky-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {adj.word}
                      </button>
                    );
                  })}
                </div>

                <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3.5 text-sm space-y-1">
                  <p className="font-semibold text-slate-900">
                    Kata sifat: <span className="text-sky-700">{selectedAdjective.word}</span>
                  </p>
                  <p className="text-xs text-slate-600">Arti: {selectedAdjective.meaning}</p>
                  <p className="text-sm text-slate-800 italic">“{selectedAdjective.example}”</p>
                </div>
              </div>
            </div>

            {/* Penggunaan Pancaindra */}
            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-base font-display font-bold text-slate-900">
                Contoh Penggunaan Pancaindra
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SENSES_EXAMPLES.map((item) => (
                  <div
                    key={item.sense}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      {renderSenseIcon(item.sense)}
                      <span>{item.sense}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">
                      “{item.example}”
                    </p>
                    <p className="text-xs text-slate-600">{item.cue}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-display font-bold text-slate-900">
              B. Struktur Teks Deskripsi
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-xs font-mono-nums font-semibold text-sky-700">
                  Struktur 01
                </p>
                <h3 className="text-lg font-display font-bold text-slate-900">
                  Identifikasi
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Bagian yang memperkenalkan objek yang akan dideskripsikan (nama objek, lokasi, dan gambaran umum).
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-xs font-mono-nums font-semibold text-sky-700">
                  Struktur 02
                </p>
                <h3 className="text-lg font-display font-bold text-slate-900">
                  Deskripsi Bagian
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Bagian yang menjelaskan detail objek, seperti ciri fisik, suasana, bagian-bagian, atau karakteristiknya.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
                <p className="text-xs font-mono-nums font-semibold text-sky-700">
                  Struktur 03
                </p>
                <h3 className="text-lg font-display font-bold text-slate-900">
                  Penutup atau Kesan
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Bagian yang dapat berisi kesan, simpulan, atau perasaan penulis terhadap objek.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Interactive Practice on Sample Text */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-amber-700 mb-0.5">
              Aktivitas Interaktif · Contoh Teks: Sungai di Belakang Sekolah
            </p>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Uji Pemahaman Ciri & Struktur
            </h2>
          </div>

          {/* 3 Activity Stage Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setActivityStage('struktur')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activityStage === 'struktur'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>1. Tandai Struktur</span>
              {isActivity1Solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            <button
              type="button"
              onClick={() => setActivityStage('katasifat')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activityStage === 'katasifat'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>2. Cari Kata Sifat ({clickedAdjectives.length}/5)</span>
              {isActivity2Solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            <button
              type="button"
              onClick={() => setActivityStage('pancaindra')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activityStage === 'pancaindra'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>3. Pancaindra</span>
              {isActivity3Solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Activity Stage 1: Label Structure */}
          {activityStage === 'struktur' && (
            <div className="space-y-5">
              <p className="text-sm text-slate-700">
                Bacalah setiap paragraf teks <strong>“Sungai di Belakang Sekolah”</strong>, lalu pilih label struktur yang tepat untuk masing-masing paragraf!
              </p>

              <div className="space-y-4">
                {SAMPLE_PARAGRAPHS.map((para) => {
                  const chosen = structureChoices[para.id] || '';
                  const correct = chosen === para.correctStructure;

                  return (
                    <div
                      key={para.id}
                      className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-slate-600">
                          {para.title}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {(['Identifikasi', 'Deskripsi Bagian', 'Penutup atau Kesan'] as const).map(
                            (label) => (
                              <button
                                key={label}
                                type="button"
                                onClick={() => {
                                  setStructureChecked(false);
                                  setStructureChoices((prev) => ({
                                    ...prev,
                                    [para.id]: label,
                                  }));
                                }}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                                  chosen === label
                                    ? 'bg-sky-600 text-white border-sky-600'
                                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                {label}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                        {para.text}
                      </p>

                      {structureChecked && (
                        <p
                          className={`text-xs font-medium ${
                            correct ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {correct
                            ? `Tepat! ${para.explanation}`
                            : 'Belum tepat. Perhatikan apakah paragraf ini memperkenalkan objek, merinci bagiannya, atau menyampaikan kesan penulis.'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleCheckStructure}
                  className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
                >
                  Periksa Struktur
                </button>
                {isActivity1Solved && (
                  <button
                    type="button"
                    onClick={() => setActivityStage('katasifat')}
                    className="px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg transition-colors"
                  >
                    Lanjut ke Aktivitas 2: Kata Sifat
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Activity Stage 2: Click Adjectives inside Text */}
          {activityStage === 'katasifat' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-slate-700">
                  Klik minimal <strong>5 kata sifat</strong> langsung di dalam teks di bawah ini!
                </p>
                <span className="text-xs font-mono-nums font-semibold text-sky-700">
                  Ditemukan: {clickedAdjectives.length}/5 minimal
                </span>
              </div>

              <div className="p-5 sm:p-6 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4">
                <h3 className="text-base font-display font-bold text-slate-900">
                  Sungai di Belakang Sekolah
                </h3>
                {SAMPLE_PARAGRAPHS.map((para) => (
                  <p
                    key={para.id}
                    className="text-sm sm:text-base text-slate-800 leading-loose flex flex-wrap gap-x-1.5 gap-y-1"
                  >
                    {para.text.split(' ').map((token, idx) => {
                      const clean = token.toLowerCase().replace(/[^\p{L}-]/gu, '');
                      const found = clickedAdjectives.includes(clean);
                      return (
                        <button
                          key={`${para.id}-${idx}`}
                          type="button"
                          onClick={() => handleTokenClick(token)}
                          className={`px-1 rounded transition-colors ${
                            found
                              ? 'bg-emerald-600 text-white font-semibold'
                              : 'hover:bg-sky-100 hover:text-sky-900'
                          }`}
                        >
                          {token}
                        </button>
                      );
                    })}
                  </p>
                ))}
              </div>

              {wrongWordTip && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5">
                  {wrongWordTip}
                </p>
              )}

              {clickedAdjectives.length > 0 && (
                <div className="text-xs text-slate-700">
                  <span className="font-semibold">Kata sifat yang ditemukan:</span>{' '}
                  <span>{clickedAdjectives.join(', ')}</span>
                </div>
              )}

              {isActivity2Solved && (
                <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <span className="text-sm font-medium text-emerald-900">
                    Bagus! Kamu berhasil menemukan {clickedAdjectives.length} kata sifat di dalam teks.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivityStage('pancaindra')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Lanjut ke Aktivitas 3
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Activity Stage 3: Identify Senses */}
          {activityStage === 'pancaindra' && (
            <div className="space-y-5">
              <p className="text-sm text-slate-700">
                Tentukan pancaindra yang dominan digunakan pada masing-masing kutipan kalimat dari teks!
              </p>

              <div className="space-y-4">
                {SENSE_MATCH_ITEMS.map((item) => {
                  const chosen = senseAnswers[item.id] || '';
                  const correct = chosen === item.correctSense;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                    >
                      <p className="text-sm font-medium text-slate-900">{item.quote}</p>
                      <div className="flex flex-wrap gap-2">
                        {['Penglihatan', 'Penciuman', 'Pendengaran', 'Perabaan'].map((sense) => (
                          <button
                            key={sense}
                            type="button"
                            onClick={() => {
                              setSenseChecked(false);
                              setSenseAnswers((prev) => ({ ...prev, [item.id]: sense }));
                            }}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                              chosen === sense
                                ? 'bg-sky-600 text-white border-sky-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {sense}
                          </button>
                        ))}
                      </div>
                      {senseChecked && (
                        <p
                          className={`text-xs font-medium ${
                            correct ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                        >
                          {correct
                            ? `Tepat! Kalimat tersebut menggambarkan hal yang ditangkap indra ${item.correctSense.toLowerCase()}.`
                            : 'Belum tepat. Coba perhatikan kata kunci seperti warna, tampak, atau aroma tercium.'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleCheckSenses}
                  className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors"
                >
                  Periksa Pancaindra
                </button>

                <button
                  type="button"
                  onClick={handleFinalVerify}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  Selesaikan Bagian 2
                </button>
              </div>

              {(structureChecked || senseChecked) &&
                (!isActivity1Solved || !isActivity2Solved || !isActivity3Solved) && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                    Pastikan ketiga aktivitas (1. Tandai Struktur, 2. Cari Kata Sifat minimal 5 kata, dan 3. Pancaindra) sudah benar semua untuk menyelesaikan Bagian 2.
                  </p>
                )}
            </div>
          )}
        </div>
      </section>

      {isCompleted && (
        <MissionSuccessBanner
          message="Misi berhasil! Kamu sudah mengenali ciri dan struktur teks deskripsi!"
          subtext="Bagian 2 selesai dan ditandai centang. Sekarang kamu siap merancang teks deskripsimu sendiri di Bagian 3."
          nextLabel="Lanjut ke Bagian 3"
          onNext={() => onNavigate('mission-3')}
          onHome={() => onNavigate('home')}
        />
      )}
    </main>
  );
}
