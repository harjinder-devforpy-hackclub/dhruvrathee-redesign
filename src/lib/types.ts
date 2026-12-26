export interface Category {
  id: string;
  name: string;
  color: string;
  emoji?: string;
  quiz?: boolean;
  tag?: string;
  count?: number;
}

export interface VideoItem {
  number: number;
  videoId: string;
  title: string;
  category: string;
  pdf: string | null;
  pdfUrl: string | null;
  published: string | null;
  quizCount: number;
  correctionsCount: number;
  thumbnail: string;
  youtubeUrl: string;
}

export interface CorrectionItem {
  number: number;
  videoId: string;
  title: string;
  timestamp: string;
  type: string;
  description: string;
  youtubeUrl?: string;
}

export interface QuizQuestion {
  id: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
  category: string;
  difficulty: number;
  video?: number;
  videoTitle?: string;
}

export interface VideoDossierResponse {
  video: VideoItem;
  corrections: CorrectionItem[];
  questions: QuizQuestion[];
}

export interface QuizMetaResponse {
  totalQuestions: number;
  totalVideos: number;
  categories: Category[];
  community: {
    plays: number;
    avgPct: number;
  };
}

export interface HealthResponse {
  ok: boolean;
  service: string;
  counts: {
    videos: number;
    pdfs: number;
    corrections: number;
    quizQuestions: number;
    categories: number;
  };
  uptimeSec: number;
}
