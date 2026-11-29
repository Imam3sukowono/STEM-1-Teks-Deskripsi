import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lock,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ASSETS, MISSION_CARDS } from '../data/mpiData';
import { ActivePage, MissionId } from '../types/mpi';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  completedMissions: MissionId[];
  quizBestScore: number | null;
  onNavigate: (page: ActivePage) => void;
  isUnlocked: (id: MissionId) => boolean;
  onResetProgress: () => void;
}

export function HomePage({
  completedMissions,
  quizBestScore,
  onNavigate,
  isUnlocked,
  onResetProgress,
}: HomePageProps) {
  const [sceneTab, setSceneTab] = useState<'sekolah' | 'perbandingan'>('sekolah');

  const completedCount = completedMissions.length;
  const progressPercent = Math.round((completedCount / 4) * 100);

  const nextMissionRoute: ActivePage = !completedMissions.includes(1)
    ? 'mission-1'
    : !completedMissions.includes(2)
    ? 'mission-2'
    : !completedMissions.includes(3)
    ? 'mission-3'
    : 'mission-4';

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700">
              <span>Bahasa Indonesia Kelas VII SMP</span>
              <span aria-hidden="true">·</span>
              <span>Media Pembelajaran Interaktif STEM</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-bold text-slate-900 leading-[1.15] tracking-tight [text-wrap:balance]">
              PETUALANGAN MENJADI DESKRIPTOR!
            </h1>

            <p className="text-base sm:text-lg text-slate-600 italic">
              Petualangan mengamati, mengenali, dan menulis teks deskripsi.
            </p>

            {/* Masalah Pemantik */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <p className="text-xs font-semibold text-amber-700">
                Masalah Pemantik Pengamatan
              </p>
              <blockquote className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                “Sungai di belakang sekolah tampak keruh, berbau, dan dipenuhi sampah. Bagaimana kita dapat menggambarkan kondisi sungai tersebut secara jelas agar pembaca seolah-olah melihat dan merasakannya sendiri?”
              </blockquote>
            </div>
          </div>

          <div className="space-y-4">
            {/* Explorer Character Greeting */}
            <div className="flex items-center gap-3.5 bg-sky-50/70 border border-sky-200 rounded-xl p-3.5">
              <div className="w-14 h-14 rounded-lg overflow-hidden border border-sky-200 shrink-0 bg-white">
                <ResilientImage
                  src={ASSETS.mascot}
                  alt="Karakter petualang siswa SMP bernama Raka"
                  className="w-full h-full object-cover"
                  fallbackTitle="Raka"
                />
              </div>
              <p className="text-sm text-slate-700 leading-snug">
                <span className="font-semibold text-slate-900">Halo, Petualang!</span>{' '}
                Ayo temani Raka meneliti sungai di belakang sekolah dan ubah hasil pengamatanmu menjadi teks deskripsi yang hidup.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate(nextMissionRoute)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {completedCount === 0
                    ? 'MULAI PETUALANGAN'
                    : completedCount === 4
                    ? 'ULANGI PETUALANGAN'
                    : 'LANJUTKAN PETUALANGAN'}
                </span>
              </button>

              <span className="text-xs sm:text-sm text-slate-500 font-mono-nums">
                Progres: {completedCount}/4 Misi ({progressPercent}%)
              </span>
            </div>
          </div>
        </div>

        {/* Right Hero Illustration Stage */}
        <div className="lg:col-span-6 flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-200 bg-slate-50">
            <span className="text-xs font-semibold text-slate-700">
              Eksplorasi Kondisi Lingkungan Sungai
            </span>
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setSceneTab('sekolah')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  sceneTab === 'sekolah'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sungai Sekolah
              </button>
              <button
                type="button"
                onClick={() => setSceneTab('perbandingan')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  sceneTab === 'perbandingan'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Keruh vs Bersih
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-[260px] lg:min-h-[340px] bg-slate-100">
            <ResilientImage
              src={sceneTab === 'sekolah' ? ASSETS.heroRiver : ASSETS.cleanVsMurky}
              alt={
                sceneTab === 'sekolah'
                  ? 'Ilustrasi sungai keruh di belakang sekolah SMP dengan botol plastik dan siswa'
                  : 'Perbandingan ilustrasi sungai keruh penuh sampah dan sungai jernih dengan saringan batu'
              }
              className="w-full h-full object-cover"
              fallbackTitle="Ilustrasi Sungai Sekolah"
            />
          </div>

          <div className="px-4 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
            <span>
              {sceneTab === 'sekolah'
                ? 'Kondisi awal: air keruh kecokelatan dan sampah di tepi aliran.'
                : 'Perbandingan lingkungan: kondisi tercemar vs sungai terawat dengan saringan alami.'}
            </span>
          </div>
        </div>
      </section>

      {/* Progress & Mission Path Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900">
              Peta 4 Misi Petualangan
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selesaikan setiap bagian secara berurutan untuk membuka misi berikutnya.
            </p>
          </div>

          <div className="w-full sm:w-64 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Kemajuan Belajar</span>
              <span className="font-mono-nums">{completedCount} dari 4 selesai</span>
            </div>
            <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* 4 Sequential Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MISSION_CARDS.map((mission) => {
            const completed = completedMissions.includes(mission.id);
            const unlocked = isUnlocked(mission.id);

            return (
              <div
                key={mission.id}
                className={`rounded-xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                  completed
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : unlocked
                    ? 'bg-white border-slate-200 hover:border-sky-300'
                    : 'bg-slate-100/80 border-slate-200 opacity-85'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono-nums font-semibold text-slate-500">
                      Bagian {mission.number} · {mission.stemFocus}
                    </span>

                    {completed ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 whitespace-nowrap">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Selesai</span>
                      </span>
                    ) : unlocked ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-sky-700 whitespace-nowrap">
                        <Compass className="w-4 h-4" />
                        <span>Terbuka</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 whitespace-nowrap">
                        <Lock className="w-4 h-4" />
                        <span>Terkunci</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-900">
                    {mission.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mission.subtitle}
                  </p>

                  {mission.id === 4 && quizBestScore !== null && (
                    <p className="text-xs font-medium text-emerald-700 font-mono-nums">
                      Skor Kuis Terbaik: {quizBestScore}/100
                    </p>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-200/70">
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(mission.route)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        completed
                          ? 'text-emerald-800 bg-white border border-emerald-300 hover:bg-emerald-50'
                          : 'text-white bg-sky-600 hover:bg-sky-700'
                      }`}
                    >
                      <span>{completed ? 'Buka Kembali' : 'Mulai Misi'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Selesaikan Bagian 0{mission.id - 1} terlebih dahulu
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer STEM Note & Reset */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Integrasi STEM: Science (observasi ekosistem sungai) · Technology (analisis & penyusunan teks digital) · Engineering (gagasan perbaikan sungai) · Mathematics (data ukuran & perbandingan).
          </p>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Progres</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
