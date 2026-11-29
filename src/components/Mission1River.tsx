import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  HelpCircle,
  Search,
  Volume2,
  Wind,
  Hand,
} from 'lucide-react';
import {
  MISSION1_DETAIL_CHOICES,
  RIVER_HOTSPOTS,
} from '../data/mpiData';
import { ActivePage } from '../types/mpi';
import { MascotGuide } from './MascotGuide';
import { MissionSuccessBanner } from './MissionSuccessBanner';

interface Mission1RiverProps {
  isCompleted: boolean;
  onComplete: () => void;
  onNavigate: (page: ActivePage) => void;
}

export function Mission1River({
  isCompleted,
  onComplete,
  onNavigate,
}: Mission1RiverProps) {
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>('air-cokelat');
  const [inspectedIds, setInspectedIds] = useState<string[]>(['air-cokelat']);
  const [selectedDetailIds, setSelectedDetailIds] = useState<string[]>([]);
  const [challengeChecked, setChallengeChecked] = useState(false);

  const selectedHotspot =
    RIVER_HOTSPOTS.find((h) => h.id === selectedHotspotId) || RIVER_HOTSPOTS[0];

  const handleSelectHotspot = (id: string) => {
    setSelectedHotspotId(id);
    if (!inspectedIds.includes(id)) {
      setInspectedIds((prev) => [...prev, id]);
    }
  };

  const toggleDetailChoice = (id: string) => {
    setChallengeChecked(false);
    setSelectedDetailIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const accurateIds = MISSION1_DETAIL_CHOICES.filter((c) => c.isAccurate).map(
    (c) => c.id
  );

  const isChallengeCorrect =
    selectedDetailIds.length === accurateIds.length &&
    accurateIds.every((id) => selectedDetailIds.includes(id));

  const allObjectsInspected = inspectedIds.length >= 4;

  const handleVerifyMission = () => {
    setChallengeChecked(true);
    if (isChallengeCorrect && allObjectsInspected) {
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
            Bagian 01 · Mengamati Objek dan Detail Deskripsi
          </p>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
            Misteri Sungai Keruh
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
        message="Klik minimal 4 objek berbeda pada ilustrasi sungai di bawah ini untuk menemukan detail pengamatan pancaindra dan fakta sainsnya, lalu selesaikan Tantangan Misi!"
      />

      {/* Interactive Two-Zone Sandbox Stage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Cartoon SVG River Illustration */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>Klik Objek Sungai untuk Mengamati</span>
            </span>
            <span className="text-xs font-mono-nums font-medium text-slate-600">
              {inspectedIds.length}/6 objek diamati
            </span>
          </div>

          <div className="p-3 sm:p-4 bg-sky-50/40">
            <svg
              viewBox="0 0 800 480"
              className="w-full h-auto rounded-lg border border-slate-200 bg-[#e0f2fe]"
              role="img"
              aria-label="Ilustrasi interaktif sungai keruh di belakang sekolah dengan 6 objek yang dapat diklik"
            >
              {/* Sky & Sun */}
              <rect x="0" y="0" width="800" height="170" fill="#bae6fd" />
              <circle cx="705" cy="68" r="34" fill="#fde047" opacity="0.9" />
              <ellipse cx="140" cy="65" rx="58" ry="22" fill="#ffffff" opacity="0.85" />
              <ellipse cx="185" cy="60" rx="42" ry="18" fill="#ffffff" opacity="0.85" />
              <ellipse cx="470" cy="52" rx="64" ry="20" fill="#ffffff" opacity="0.8" />

              {/* Background School & Hills */}
              <path d="M0 165 Q220 110 450 155 T800 140 L800 215 L0 215 Z" fill="#86efac" />
              {/* School Building Silhouette */}
              <rect x="48" y="102" width="160" height="68" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
              <polygon points="38,105 128,68 218,105" fill="#ea580c" stroke="#9a3412" strokeWidth="2.5" />
              <rect x="108" y="128" width="40" height="42" fill="#92400e" />
              <rect x="66" y="120" width="26" height="22" fill="#7dd3fc" stroke="#b45309" strokeWidth="2" />
              <rect x="164" y="120" width="26" height="22" fill="#7dd3fc" stroke="#b45309" strokeWidth="2" />

              {/* Hotspot 6: Kondisi Lingkungan Sekitar Sungai (Background Slope & Trees) */}
              <g
                onClick={() => handleSelectHotspot('lingkungan-sekitar')}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label="Amati kondisi lingkungan sekitar sungai"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('lingkungan-sekitar');
                }}
              >
                <path
                  d="M0 175 L800 165 L800 480 L0 480 Z"
                  fill="#d6c59f"
                  stroke={selectedHotspotId === 'lingkungan-sekitar' ? '#0284c7' : 'transparent'}
                  strokeWidth="4"
                />
                {/* Distant Trees */}
                <circle cx="315" cy="130" r="38" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
                <rect x="309" y="155" width="12" height="28" fill="#78350f" />
                <circle cx="585" cy="126" r="42" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" />
                <rect x="578" y="154" width="14" height="32" fill="#78350f" />
                {/* Footpath & Width Marker */}
                <path d="M0 215 Q260 198 520 205 T800 195" fill="none" stroke="#a8a29e" strokeWidth="14" strokeLinecap="round" />
                {/* Measurement Guide Visual (STEM Math) */}
                <line x1="650" y1="225" x2="650" y2="395" stroke="#0f172a" strokeWidth="2" strokeDasharray="5 5" />
                <rect x="605" y="210" width="90" height="24" rx="6" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
                <text x="650" y="226" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                  ± 3,5 meter
                </text>
              </g>

              {/* Hotspot 1: Air Sungai Berwarna Cokelat */}
              <g
                onClick={() => handleSelectHotspot('air-cokelat')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Amati air sungai berwarna cokelat"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('air-cokelat');
                }}
              >
                <path
                  d="M0 250 Q210 230 430 252 T800 240 L800 395 Q560 415 340 390 T0 402 Z"
                  fill="#926239"
                  stroke={selectedHotspotId === 'air-cokelat' ? '#0284c7' : '#78350f'}
                  strokeWidth={selectedHotspotId === 'air-cokelat' ? '5' : '2.5'}
                />
                {/* Water Ripples & Murky Swirls */}
                <path d="M55 292 Q125 282 195 292" fill="none" stroke="#b48358" strokeWidth="4" strokeLinecap="round" />
                <path d="M275 328 Q350 318 425 328" fill="none" stroke="#b48358" strokeWidth="4" strokeLinecap="round" />
                <path d="M475 285 Q555 275 620 288" fill="none" stroke="#b48358" strokeWidth="4" strokeLinecap="round" />
                <path d="M120 355 Q195 346 250 358" fill="none" stroke="#7c4d25" strokeWidth="3.5" strokeLinecap="round" />
                {/* Floating small twigs/debris */}
                <line x1="210" y1="305" x2="245" y2="300" stroke="#451a03" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="455" cy="340" rx="14" ry="6" fill="#d9f99d" stroke="#65a30d" strokeWidth="1.5" />
              </g>

              {/* Hotspot 4: Tanaman di Sekitar Sungai */}
              <g
                onClick={() => handleSelectHotspot('tanaman-sekitar')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Amati tanaman di sekitar sungai"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('tanaman-sekitar');
                }}
              >
                <rect
                  x="16"
                  y="168"
                  width="148"
                  height="95"
                  rx="14"
                  fill="transparent"
                  stroke={selectedHotspotId === 'tanaman-sekitar' ? '#0284c7' : 'transparent'}
                  strokeWidth="3.5"
                />
                {/* Overhanging Bushes & Drooping Leaves */}
                <path d="M26 242 Q55 182 95 210 Q125 170 154 228 Q130 256 60 254 Z" fill="#4d7c0f" stroke="#365314" strokeWidth="2.5" />
                <path d="M88 228 Q112 248 118 272" fill="none" stroke="#65a30d" strokeWidth="4" strokeLinecap="round" />
                <path d="M62 232 Q74 256 72 276" fill="none" stroke="#84cc16" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="118" cy="272" rx="10" ry="5" fill="#a3e635" stroke="#365314" strokeWidth="1.5" />
                <ellipse cx="72" cy="276" rx="9" ry="5" fill="#bef264" stroke="#365314" strokeWidth="1.5" />
                {/* Right bank tall weeds */}
                <path d="M690 245 Q700 185 715 245 M708 245 Q725 178 742 245 M730 245 Q755 190 765 245" fill="none" stroke="#4d7c0f" strokeWidth="4.5" strokeLinecap="round" />
              </g>

              {/* Hotspot 2: Sampah Plastik di Tepi Sungai */}
              <g
                onClick={() => handleSelectHotspot('sampah-plastik')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Amati sampah plastik di tepi sungai"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('sampah-plastik');
                }}
              >
                <rect
                  x="155"
                  y="362"
                  width="210"
                  height="94"
                  rx="14"
                  fill={selectedHotspotId === 'sampah-plastik' ? 'rgba(2, 132, 199, 0.12)' : 'transparent'}
                  stroke={selectedHotspotId === 'sampah-plastik' ? '#0284c7' : 'transparent'}
                  strokeWidth="3.5"
                />
                {/* Plastic Bottle 1 */}
                <g transform="translate(182 388) rotate(-14)">
                  <rect x="0" y="6" width="46" height="22" rx="6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" />
                  <rect x="46" y="11" width="10" height="12" rx="2" fill="#0284c7" />
                  <line x1="14" y1="7" x2="14" y2="27" stroke="#7dd3fc" strokeWidth="2" />
                  <line x1="28" y1="7" x2="28" y2="27" stroke="#7dd3fc" strokeWidth="2" />
                </g>
                {/* Snack Wrapper */}
                <g transform="translate(268 398) rotate(10)">
                  <polygon points="0,4 38,0 34,26 4,24" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
                  <line x1="10" y1="8" x2="28" y2="6" stroke="#fef08a" strokeWidth="3" />
                </g>
                {/* Plastic Bag */}
                <path d="M306 378 Q322 365 338 378 L348 415 Q325 426 298 414 Z" fill="#f8fafc" stroke="#64748b" strokeWidth="2.2" />
                {/* Cup */}
                <polygon points="232,418 256,418 252,444 236,444" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
              </g>

              {/* Hotspot 3: Batu-Batu di Pinggir Sungai */}
              <g
                onClick={() => handleSelectHotspot('batu-pinggir')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Amati batu-batu di pinggir sungai"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('batu-pinggir');
                }}
              >
                <rect
                  x="440"
                  y="366"
                  width="225"
                  height="95"
                  rx="14"
                  fill={selectedHotspotId === 'batu-pinggir' ? 'rgba(2, 132, 199, 0.12)' : 'transparent'}
                  stroke={selectedHotspotId === 'batu-pinggir' ? '#0284c7' : 'transparent'}
                  strokeWidth="3.5"
                />
                {/* Textured River Stones with Moss */}
                <ellipse cx="492" cy="415" rx="34" ry="22" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
                <ellipse cx="556" cy="422" rx="40" ry="24" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
                <ellipse cx="622" cy="410" rx="30" ry="19" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
                <ellipse cx="525" cy="396" rx="22" ry="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
                {/* Green Moss Patch */}
                <path d="M532 410 Q555 398 580 412 Q565 424 535 420 Z" fill="#65a30d" opacity="0.85" />
                <path d="M474 405 Q490 396 505 406" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="3 3" />
              </g>

              {/* Hotspot 5: Bau Tidak Sedap (Visual Odor Waves) */}
              <g
                onClick={() => handleSelectHotspot('bau-tidak-sedap')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Amati bau tidak sedap dari sampah sungai"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelectHotspot('bau-tidak-sedap');
                }}
              >
                <circle
                  cx="260"
                  cy="312"
                  r="52"
                  fill={selectedHotspotId === 'bau-tidak-sedap' ? 'rgba(217, 119, 6, 0.16)' : 'rgba(217, 119, 6, 0.08)'}
                  stroke={selectedHotspotId === 'bau-tidak-sedap' ? '#d97706' : '#d97706'}
                  strokeWidth={selectedHotspotId === 'bau-tidak-sedap' ? '3.5' : '1.5'}
                  strokeDasharray="4 4"
                />
                {/* Stink Waves */}
                <path d="M236 346 Q226 326 240 308 Q254 290 242 272" fill="none" stroke="#65a30d" strokeWidth="4" strokeLinecap="round" />
                <path d="M260 350 Q250 328 264 310 Q278 292 266 270" fill="none" stroke="#84cc16" strokeWidth="4" strokeLinecap="round" />
                <path d="M284 344 Q274 324 288 306 Q300 288 288 274" fill="none" stroke="#a3e635" strokeWidth="4" strokeLinecap="round" />
              </g>

              {/* Numbered Callout Pins for Easy Discovery */}
              {[
                { id: 'tanaman-sekitar', num: '1', x: 96, y: 205 },
                { id: 'air-cokelat', num: '2', x: 430, y: 315 },
                { id: 'bau-tidak-sedap', num: '3', x: 260, y: 312 },
                { id: 'sampah-plastik', num: '4', x: 260, y: 416 },
                { id: 'batu-pinggir', num: '5', x: 556, y: 416 },
                { id: 'lingkungan-sekitar', num: '6', x: 650, y: 265 },
              ].map((pin) => {
                const active = selectedHotspotId === pin.id;
                const inspected = inspectedIds.includes(pin.id);
                return (
                  <g
                    key={pin.id}
                    onClick={() => handleSelectHotspot(pin.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r="16"
                      fill={active ? '#0284c7' : inspected ? '#059669' : '#ffffff'}
                      stroke={active ? '#ffffff' : '#0f172a'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={pin.x}
                      y={pin.y + 5}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill={active || inspected ? '#ffffff' : '#0f172a'}
                    >
                      {pin.num}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick Selector Buttons below SVG for accessibility & mobile ease */}
          <div className="px-4 py-3 border-t border-slate-200 bg-white flex flex-wrap gap-2">
            {RIVER_HOTSPOTS.map((spot, idx) => {
              const active = selectedHotspotId === spot.id;
              const visited = inspectedIds.includes(spot.id);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectHotspot(spot.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    active
                      ? 'bg-sky-600 text-white border-sky-600'
                      : visited
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span className="font-mono-nums">{idx + 1}.</span>
                  <span>{spot.title}</span>
                  {visited && !active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Observation Detail & Guiding Questions Panel */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-sky-700">
                {renderSenseIcon(selectedHotspot.sense)}
                <span>Indra {selectedHotspot.sense}</span>
              </span>
              <span className="text-slate-500 font-medium">{selectedHotspot.stemTag}</span>
            </div>

            <h2 className="text-xl font-display font-bold text-slate-900">
              {selectedHotspot.title}
            </h2>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                <span>Pertanyaan Pengamatan</span>
              </p>
              <ul className="space-y-1.5 text-sm text-slate-800 list-disc pl-5">
                {selectedHotspot.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
              <p className="text-xs font-semibold text-slate-700">Catatan Hasil Pengamatan</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedHotspot.observationSummary}
              </p>
            </div>

            <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3.5 space-y-1">
              <p className="text-xs font-semibold text-sky-800">Fakta STEM Pendukung</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedHotspot.stemFact}
              </p>
            </div>
          </div>

          {/* Materi Singkat */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
            <h3 className="text-lg font-display font-bold text-slate-900">
              Apa Itu Teks Deskripsi?
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Teks deskripsi adalah teks yang menggambarkan suatu objek, tempat, orang, atau keadaan secara terperinci sehingga pembaca seolah-olah dapat melihat, mendengar, merasakan, atau mengalami objek yang digambarkan.
            </p>
            <div className="pt-2 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900 mb-1">
                Tujuan Teks Deskripsi
              </p>
              <p className="text-sm text-slate-700">
                Memberikan gambaran yang jelas dan terperinci tentang suatu objek kepada pembaca.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tantangan Misi 1 */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-amber-700 mb-1">
              Tantangan Misi 1
            </p>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Pilih Detail Pengamatan yang Tepat
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Dari 6 pernyataan di bawah ini, pilih <strong>4 detail pengamatan</strong> yang paling tepat, konkret, dan sesuai hasil pengamatan sungai!
            </p>
          </div>
          <span className="text-xs font-mono-nums font-medium text-slate-600 shrink-0">
            Dipilih: {selectedDetailIds.length}/4
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MISSION1_DETAIL_CHOICES.map((choice) => {
            const isSelected = selectedDetailIds.includes(choice.id);
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => toggleDetailChoice(choice.id)}
                className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-sky-50 border-sky-500 text-slate-900'
                    : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                      isSelected
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-white border-slate-300 text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span className="text-sm leading-relaxed font-medium">
                    {choice.text}
                  </span>
                </div>

                {challengeChecked && isSelected && (
                  <p
                    className={`text-xs pl-8 ${
                      choice.isAccurate ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {choice.reason}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {challengeChecked && (!isChallengeCorrect || !allObjectsInspected) && (
          <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
            {!allObjectsInspected
              ? `Kamu baru mengamati ${inspectedIds.length} objek. Klik minimal 4 objek berbeda pada ilustrasi sungai di atas terlebih dahulu.`
              : 'Pilihan detailmu belum sepenuhnya tepat. Periksa kembali alasan pada pilihan yang masih bertanda peringatan dan pastikan memilih tepat 4 detail pengamatan pancaindra.'}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Syarat selesai: amati minimal 4 objek pada ilustrasi ({inspectedIds.length}/4) dan pilih 4 detail yang tepat.
          </p>
          <button
            type="button"
            onClick={handleVerifyMission}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Periksa Jawaban Misi
          </button>
        </div>
      </section>

      {isCompleted && (
        <MissionSuccessBanner
          message="Hebat! Kamu berhasil menemukan detail penting dari objek yang diamati!"
          subtext="Bagian 1 selesai dan ditandai centang. Bagian 2 sekarang sudah terbuka."
          nextLabel="Lanjut ke Bagian 2"
          onNext={() => onNavigate('mission-2')}
          onHome={() => onNavigate('home')}
        />
      )}
    </main>
  );
}
