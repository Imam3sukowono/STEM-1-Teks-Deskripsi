import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { Mission1River } from './components/Mission1River';
import { Mission2Structure } from './components/Mission2Structure';
import { Mission3Writing } from './components/Mission3Writing';
import { Mission4Quiz } from './components/Mission4Quiz';
import { TopBar } from './components/TopBar';
import {
  ActivePage,
  MissionId,
  MissionProgress,
  WritingDraft,
} from './types/mpi';

const PROGRESS_STORAGE_KEY = 'mpi_deskriptor_progress_v1';
const DRAFT_STORAGE_KEY = 'mpi_deskriptor_draft_v1';

const INITIAL_PROGRESS: MissionProgress = {
  completedMissions: [],
  quizBestScore: null,
};

const INITIAL_DRAFT: WritingDraft = {
  selectedObject: 'Sungai',
  step2Visual: '',
  step2Sound: '',
  step2Smell: '',
  step2Texture: '',
  step2StemNote: '',
  engineeringIdea: '',
  outlineIdentifikasi: '',
  outlineDeskripsi: '',
  outlinePenutup: '',
  title: '',
  identifikasi: '',
  deskripsiBagian: '',
  penutup: '',
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');

  const [progress, setProgress] = useState<MissionProgress>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as MissionProgress;
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_PROGRESS;
  });

  const [draft, setDraft] = useState<WritingDraft>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_DRAFT, ...(JSON.parse(saved) as Partial<WritingDraft>) };
      }
    } catch {
      // Ignore malformed storage
    }
    return INITIAL_DRAFT;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors
    }
  };

  const isMissionUnlocked = (id: MissionId): boolean => {
    if (id === 1) return true;
    return progress.completedMissions.includes((id - 1) as MissionId);
  };

  const handleCompleteMission = (id: MissionId, quizScore?: number) => {
    setProgress((prev) => {
      const nextCompleted = prev.completedMissions.includes(id)
        ? prev.completedMissions
        : [...prev.completedMissions, id];

      const nextBestScore =
        typeof quizScore === 'number'
          ? prev.quizBestScore === null
            ? quizScore
            : Math.max(prev.quizBestScore, quizScore)
          : prev.quizBestScore;

      return {
        completedMissions: nextCompleted,
        quizBestScore: nextBestScore,
      };
    });
  };

  const handleNavigate = (page: ActivePage) => {
    if (page === 'mission-2' && !isMissionUnlocked(2)) return;
    if (page === 'mission-3' && !isMissionUnlocked(3)) return;
    if (page === 'mission-4' && !isMissionUnlocked(4)) return;

    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    setDraft(INITIAL_DRAFT);
    try {
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activePage={activePage}
        completedMissions={progress.completedMissions}
        onNavigate={handleNavigate}
        isUnlocked={isMissionUnlocked}
      />

      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage
            completedMissions={progress.completedMissions}
            quizBestScore={progress.quizBestScore}
            onNavigate={handleNavigate}
            isUnlocked={isMissionUnlocked}
            onResetProgress={handleResetProgress}
          />
        )}

        {activePage === 'mission-1' && (
          <Mission1River
            isCompleted={progress.completedMissions.includes(1)}
            onComplete={() => handleCompleteMission(1)}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'mission-2' && (
          <Mission2Structure
            isCompleted={progress.completedMissions.includes(2)}
            onComplete={() => handleCompleteMission(2)}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'mission-3' && (
          <Mission3Writing
            draft={draft}
            onUpdateDraft={setDraft}
            onSaveDraft={handleSaveDraft}
            isCompleted={progress.completedMissions.includes(3)}
            onComplete={() => handleCompleteMission(3)}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'mission-4' && (
          <Mission4Quiz
            isCompleted={progress.completedMissions.includes(4)}
            bestScore={progress.quizBestScore}
            onComplete={(score) => handleCompleteMission(4, score)}
            onNavigate={handleNavigate}
          />
        )}
      </div>
    </div>
  );
}
