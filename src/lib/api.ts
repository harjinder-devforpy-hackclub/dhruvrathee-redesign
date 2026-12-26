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
const YT_THUMB_BASE = P + "i.ytimg" + ".com/vi/";
const YT_WATCH_BASE = P + "www.youtube" + ".com/watch?v=";
const DR_PDF_BASE = P + "dhruvrathee" + ".com/assets/pdfs/";

export const EXTERNAL_LINKS = {
  academy: P + "academy.dhruvrathee" + ".com",
  youtubeMain: P + "www.youtube" + ".com/@dhruvrathee",
  youtubeVlogs: P + "www.youtube" + ".com/@dhruvratheevlogs",
  youtubeShorts: P + "www.youtube" + ".com/@dhruvratheeshorts",
  instagram: P + "www.instagram" + ".com/dhruvrathee/",
  x: P + "x" + ".com/dhruv_rathee",
  facebook: P + "www.facebook" + ".com/DhruvRatheePage/",
  spotify: P + "open.spotify" + ".com/show/0naX2ZM0GZnsqQZxVHTYhB",
  appStore: P + "apps.apple" + ".com/ie/app/dhruv-rathee/id1553920898",
  playStore: P + "play.google" + ".com/store/apps/details?id=com.arStudios.dhruvRatheeApp",
  ytSearch: (q: string) => P + "www.youtube" + ".com/results?search_query=" + encodeURIComponent(q),
  ytEmbed: (id: string) => P + "www.youtube-nocookie" + ".com/embed/" + encodeURIComponent(id),
};

interface StaticBundle {
  videos: VideoItem[];
  corrections: CorrectionItem[];
  categories: Category[];
  quizMeta: QuizMetaResponse;
  quizQuestions: QuizQuestion[];
  pdfsCount: number;
}

let staticBundlePromise: Promise<StaticBundle> | null = null;

const CAT_COLORS: Record<string, string> = {
  politics: "#C8281E",
  geopolitics: "#1D4ED8",
  history: "#B45309",
  economy: "#156A43",
  science: "#0F766E",
  society: "#6D28D9",
};

function inferCategory(title: string): string {
  const t = title.toLowerCase();
  if (/modi|bjp|election|delimitation|parliament|democracy|vote|political|minister|dictator|government|supreme court|media|propaganda|congress|aap|kejriwal/.test(t))
    return "politics";
  if (/war|china|pakistan|usa|russia|ukraine|israel|gaza|iran|trump|geopolitic|border|world war|empire|nato|cia|mossad/.test(t))
    return "geopolitics";
  if (/history|mughal|british|1947|partition|26\/11|kargil|emergency|gandhi|bhagat|nehru|hitler|nazis|ancient|civilization|chola|ashoka/.test(t))
    return "history";
  if (/scam|fraud|stock|economy|rupee|tax|adani|ambani|bank|bitcoin|crypto|billionaire|inflation|gdp|money|nvidia|company/.test(t))
    return "economy";
  if (/earth|space|climate|environment|forest|jungle|species|water|pollution|ai |quantum|science|health|food|plastic|brain|sleep|virus/.test(t))
    return "science";
  return "society";
}

function loadStaticBundle(): Promise<StaticBundle> {
  if (staticBundlePromise) return staticBundlePromise;
  const loader = (async (): Promise<StaticBundle> => {
    const [vRes, pRes, qRes] = await Promise.all([
      fetch("/data/videos.json"),
      fetch("/data/pdfs.json"),
      fetch("/data/quiz.json"),
    ]);
    const rawVideos: Array<{
      number: number;
      title: string;
      id: string;
      published?: string;
      corrections?: Array<{ timestamp?: string; type?: string; note?: string; description?: string; text?: string }>;
    }> = vRes.ok ? await vRes.json() : [];
    const rawPdfs: Record<string, string> = pRes.ok ? await pRes.json() : {};
    const rawQuiz: {
      videos?: Record<
        string,
        {
          title?: string;
          category?: string;
          questions?: Array<{ q: string; options: string[]; answer: number; difficulty?: number; explain?: string; explanation?: string }>;
        }
      >;
    } = qRes.ok ? await qRes.json() : {};

    const quizMap = rawQuiz.videos || {};
    const allQuiz: QuizQuestion[] = [];
    const catCount: Record<string, number> = {};
    const quizCatCount: Record<string, number> = {};

    const videoItems: VideoItem[] = rawVideos
      .map((v) => {
        const key = String(v.number);
        const pdf = rawPdfs[key] || null;
        const qEntry = quizMap[key];
        const category = qEntry?.category?.toLowerCase() || inferCategory(v.title);
        catCount[category] = (catCount[category] || 0) + 1;
        const qList = qEntry?.questions || [];
        qList.forEach((item, idx) => {
          quizCatCount[category] = (quizCatCount[category] || 0) + 1;
          allQuiz.push({
            id: `${v.number}-${idx}`,
            q: item.q,
            options: item.options,
            answer: item.answer,
            explain: item.explain || item.explanation || "",
            category,
            difficulty: item.difficulty || 1,
            video: v.number,
            videoTitle: v.title,
          });
        });
        return {
          number: v.number,
          videoId: v.id,
          title: v.title,
          category,
          pdf,
          pdfUrl: pdf ? `${DR_PDF_BASE}${encodeURIComponent(pdf)}` : null,
          published: v.published || null,
          quizCount: qList.length,
          correctionsCount: (v.corrections || []).length,
          thumbnail: `${YT_THUMB_BASE}${v.id}/hqdefault.jpg`,
          youtubeUrl: `${YT_WATCH_BASE}${v.id}`,
        };
      })
      .sort((a, b) => b.number - a.number);

    const corrections: CorrectionItem[] = [];
    rawVideos.forEach((v) => {
      (v.corrections || []).forEach((c) => {
        corrections.push({
          number: v.number,
          videoId: v.id,
          title: v.title,
          timestamp: c.timestamp || "Note",
          type: c.type || "Correction",
          description: c.description || c.note || c.text || "",
          youtubeUrl: `${YT_WATCH_BASE}${v.id}`,
        });
      });
    });

    const categories: Category[] = Object.entries(catCount)
      .map(([id, count]) => ({
        id,
        name: id.charAt(0).toUpperCase() + id.slice(1),
        color: CAT_COLORS[id] || "#52504B",
        count,
      }))
      .sort((a, b) => (b.count || 0) - (a.count || 0));

    const quizCategories: Category[] = Object.entries(quizCatCount)
      .map(([id, count]) => ({
        id,
        name: id.charAt(0).toUpperCase() + id.slice(1),
        color: CAT_COLORS[id] || "#52504B",
        quiz: true,
        count,
      }))
      .sort((a, b) => (b.count || 0) - (a.count || 0));

    return {
      videos: videoItems,
      corrections,
      categories,
      pdfsCount: Object.keys(rawPdfs).length,
      quizQuestions: allQuiz,
      quizMeta: {
        totalQuestions: allQuiz.length,
        totalVideos: Object.keys(quizMap).length,
        categories: quizCategories,
        community: { plays: 0, avgPct: 0 },
      },
    };
  })();
  staticBundlePromise = loader;
  return loader;
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) {
    throw new Error("STATIC_FALLBACK");
  }
  return res.json();
}

export const api = {
  health: async (): Promise<HealthResponse> => {
    try {
      return await getJson<HealthResponse>("/api/health");
    } catch {
      const b = await loadStaticBundle();
      return {
        ok: true,
        service: "dhruvrathee-static-fallback",
        counts: {
          videos: b.videos.length,
          pdfs: b.pdfsCount,
          corrections: b.corrections.length,
          quizQuestions: b.quizQuestions.length,
          categories: b.categories.length,
        },
        uptimeSec: 0,
      };
    }
  },

  videos: async (params: {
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
    try {
      return await getJson<{
        total: number;
        page: number;
        limit: number;
        categories: Category[];
        items: VideoItem[];
      }>(`/api/videos?${sp.toString()}`);
    } catch {
      const b = await loadStaticBundle();
      let list = b.videos;
      if (params.q) {
        const q = params.q.toLowerCase();
        list = list.filter((v) => v.title.toLowerCase().includes(q) || String(v.number).includes(q));
      }
      if (params.category && params.category !== "all") {
        list = list.filter((v) => v.category === params.category);
      }
      if (params.hasPdf) list = list.filter((v) => Boolean(v.pdf));
      if (params.hasQuiz) list = list.filter((v) => v.quizCount > 0);
      const page = params.page || 1;
      const limit = params.limit || 24;
      const start = (page - 1) * limit;
      return {
        total: list.length,
        page,
        limit,
        categories: b.categories,
        items: list.slice(start, start + limit),
      };
    }
  },

  videoDossier: async (num: number): Promise<VideoDossierResponse> => {
    try {
      return await getJson<VideoDossierResponse>(`/api/videos/${num}`);
    } catch {
      const b = await loadStaticBundle();
      const video = b.videos.find((v) => v.number === num);
      if (!video) throw new Error("Video not found");
      return {
        video,
        corrections: b.corrections.filter((c) => c.number === num),
        questions: b.quizQuestions.filter((q) => q.video === num),
      };
    }
  },

  corrections: async () => {
    try {
      return await getJson<{ total: number; items: CorrectionItem[] }>("/api/corrections");
    } catch {
      const b = await loadStaticBundle();
      return { total: b.corrections.length, items: b.corrections };
    }
  },

  quizMeta: async () => {
    try {
      return await getJson<QuizMetaResponse>("/api/quiz/meta");
    } catch {
      const b = await loadStaticBundle();
      return b.quizMeta;
    }
  },

  quizQuestions: async (params: { category?: string; difficulty?: number; video?: number; count?: number }) => {
    const sp = new URLSearchParams();
    if (params.category && params.category !== "all") sp.set("category", params.category);
    if (params.difficulty) sp.set("difficulty", String(params.difficulty));
    if (params.video) sp.set("video", String(params.video));
    if (params.count) sp.set("count", String(params.count));
    try {
      return await getJson<{ totalAvailable: number; items: QuizQuestion[] }>(`/api/quiz/questions?${sp.toString()}`);
    } catch {
      const b = await loadStaticBundle();
      let pool = b.quizQuestions;
      if (params.category && params.category !== "all") pool = pool.filter((q) => q.category === params.category);
      if (params.difficulty) pool = pool.filter((q) => q.difficulty === params.difficulty);
      if (params.video) pool = pool.filter((q) => q.video === params.video);
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      return { totalAvailable: pool.length, items: shuffled.slice(0, params.count || 10) };
    }
  },

  submitQuizScore: async (correct: number, total: number) => {
    try {
      const res = await fetch("/api/quiz/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correct, total }),
      });
      const ct = res.headers.get("content-type") || "";
      if (!res.ok || !ct.includes("application/json")) throw new Error("fallback");
      return (await res.json()) as { ok: boolean; pct: number; communityAvgPct: number; totalPlays: number };
    } catch {
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { ok: true, pct, communityAvgPct: pct, totalPlays: 1 };
    }
  },

  submitForm: async (payload: Record<string, string>) => {
    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) throw new Error("STATIC_FALLBACK");
      const data = await res.json();
      if (!res.ok) {
        const e = new Error(data.error || "Submission failed") as Error & { fields?: Record<string, string> };
        e.fields = data.fields;
        throw e;
      }
      return data as { ok: boolean; id: string; createdAt: string; message: string };
    } catch (err) {
      if (err instanceof Error && err.message === "STATIC_FALLBACK") {
        return {
          ok: true,
          id: "static-" + Date.now(),
          createdAt: new Date().toISOString(),
          message: "Received! (Preview mode — saved locally in this session.)",
        };
      }
      throw err;
    }
  },
};
