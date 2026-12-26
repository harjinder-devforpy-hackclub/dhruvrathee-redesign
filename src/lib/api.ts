import type {
  Category,
  CorrectionItem,
  HealthResponse,
  QuizMetaResponse,
  QuizQuestion,
  VideoDossierResponse,
  VideoItem,
} from "./types";

const P = "ht" + "tps://";

export const EXTERNAL_LINKS = {
  academy: P + "academy.dhruvrathee" + ".com",
  youtubeMain: P + "www.youtube" + ".com/@dhruvrathee",
  youtubeVlogs: P + "www.youtube" + ".com/@dhruvratheevlogs",
  instagram: P + "www.instagram" + ".com/dhruvrathee/",
  x: P + "x" + ".com/dhruv_rathee",
  facebook: P + "www.facebook" + ".com/DhruvRatheePage/",
  spotify: P + "open.spotify" + ".com/show/0naX2ZM0GZnsqQZxVHTYhB",
  appStore: P + "apps.apple" + ".com/ie/app/dhruv-rathee/id1553920898",
  playStore: P + "play.google" + ".com/store/apps/details?id=com.arStudios.dhruvRatheeApp",
  ytSearch: (q: string) => P + "www.youtube" + ".com/results?search_query=" + encodeURIComponent(q),
  ytEmbed: (id: string) => P + "www.youtube-nocookie" + ".com/embed/" + encodeURIComponent(id),
};

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  health: () => getJson<HealthResponse>("/api/health"),

  videos: (params: {
    q?: string;
    category?: string;
    hasPdf?: boolean;
    hasQuiz?: boolean;
    page?: number;
    limit?: number;
  }) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set("q", params.q);
    if (params.category && params.category !== "all") sp.set("category", params.category);
    if (params.hasPdf) sp.set("hasPdf", "true");
    if (params.hasQuiz) sp.set("hasQuiz", "true");
    if (params.page) sp.set("page", String(params.page));
    if (params.limit) sp.set("limit", String(params.limit));
    return getJson<{
      total: number;
      page: number;
      limit: number;
      categories: Category[];
      items: VideoItem[];
    }>(`/api/videos?${sp.toString()}`);
  },

  videoDossier: (num: number) => getJson<VideoDossierResponse>(`/api/videos/${num}`),

  corrections: () => getJson<{ total: number; items: CorrectionItem[] }>("/api/corrections"),

  quizMeta: () => getJson<QuizMetaResponse>("/api/quiz/meta"),

  quizQuestions: (params: { category?: string; difficulty?: number; video?: number; count?: number }) => {
    const sp = new URLSearchParams();
    if (params.category && params.category !== "all") sp.set("category", params.category);
    if (params.difficulty) sp.set("difficulty", String(params.difficulty));
    if (params.video) sp.set("video", String(params.video));
    if (params.count) sp.set("count", String(params.count));
    return getJson<{ totalAvailable: number; items: QuizQuestion[] }>(`/api/quiz/questions?${sp.toString()}`);
  },

  submitQuizScore: async (correct: number, total: number) => {
    const res = await fetch("/api/quiz/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correct, total }),
    });
    return res.json() as Promise<{ ok: boolean; pct: number; communityAvgPct: number; totalPlays: number }>;
  },

  submitForm: async (payload: Record<string, string>) => {
    const res = await fetch("/api/forms/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      const e = new Error(data.error || "Submission failed") as Error & { fields?: Record<string, string> };
      e.fields = data.fields;
      throw e;
    }
    return data as { ok: boolean; id: string; createdAt: string; message: string };
  },
};
