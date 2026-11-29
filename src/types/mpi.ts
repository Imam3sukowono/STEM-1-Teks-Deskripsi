export type MissionId = 1 | 2 | 3 | 4;

export type ActivePage = 'home' | 'mission-1' | 'mission-2' | 'mission-3' | 'mission-4';

export interface MissionProgress {
  completedMissions: MissionId[];
  quizBestScore: number | null;
}

export interface RiverHotspot {
  id: string;
  title: string;
  sense: 'Penglihatan' | 'Penciuman' | 'Perabaan' | 'Pendengaran';
  stemTag: string;
  stemFact: string;
  questions: string[];
  observationSummary: string;
}

export interface WritingDraft {
  selectedObject: string;
  step2Visual: string;
  step2Sound: string;
  step2Smell: string;
  step2Texture: string;
  step2StemNote: string;
  engineeringIdea: string;
  outlineIdentifikasi: string;
  outlineDeskripsi: string;
  outlinePenutup: string;
  title: string;
  identifikasi: string;
  deskripsiBagian: string;
  penutup: string;
}

export type QuizQuestionType =
  | 'single'
  | 'fill'
  | 'multi'
  | 'order'
  | 'write';

export interface QuizQuestion {
  id: number;
  type: QuizQuestionType;
  category: string;
  prompt: string;
  contextText?: string;
  imageSrc?: string;
  imageAlt?: string;
  options?: { id: string; text: string }[];
  correctOptionId?: string;
  correctOptionIds?: string[];
  correctBlankAnswers?: string[];
  orderItems?: { id: string; label: string; text: string }[];
  correctOrder?: string[];
  successFeedback: string;
  hintFeedback: string;
}
