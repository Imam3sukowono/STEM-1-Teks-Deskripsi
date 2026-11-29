import { CheckCircle2, Lock } from 'lucide-react';
import { ActivePage, MissionId } from '../types/mpi';

interface TopBarProps {
  activePage: ActivePage;
  completedMissions: MissionId[];
  onNavigate: (page: ActivePage) => void;
  isUnlocked: (id: MissionId) => boolean;
}

export function TopBar({
  activePage,
  completedMissions,
  onNavigate,
  isUnlocked,
}: TopBarProps) {
  const navItems: { id: ActivePage; label: string; missionId?: MissionId }[] = [
    { id: 'home', label: 'Beranda' },
    { id: 'mission-1', label: 'Misi 1', missionId: 1 },
    { id: 'mission-2', label: 'Misi 2', missionId: 2 },
    { id: 'mission-3', label: 'Misi 3', missionId: 3 },
    { id: 'mission-4', label: 'Kuis', missionId: 4 },
  ];

  const getNextMissionPage = (): ActivePage => {
    if (!completedMissions.includes(1)) return 'mission-1';
    if (!completedMissions.includes(2)) return 'mission-2';
    if (!completedMissions.includes(3)) return 'mission-3';
    return 'mission-4';
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
        >
          Petualangan Deskriptor
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navigasi Misi"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const locked = item.missionId ? !isUnlocked(item.missionId) : false;
            const completed = item.missionId
              ? completedMissions.includes(item.missionId)
              : false;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={locked}
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-sky-700 font-semibold'
                    : locked
                    ? 'border-transparent text-slate-400 cursor-not-allowed'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>{item.label}</span>
                {completed && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-label="Selesai" />
                )}
                {locked && (
                  <Lock className="w-3.5 h-3.5 text-slate-400" aria-label="Terkunci" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          {activePage === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate(getNextMissionPage())}
              className="px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {completedMissions.length === 0 ? 'Mulai Misi' : 'Lanjutkan Misi'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Kembali ke Beranda
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
