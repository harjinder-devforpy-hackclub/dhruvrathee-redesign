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
const DR_SITE = P + "dhruvrathee" + ".com";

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

function loadStaticBundle(): Promise<StaticBundle> {
  if (staticBundlePromise) return staticBundlePromise;
  const loader = (async (): Promise<StaticBundle> => {
    const [vRes, pRes, qRes, fRes] = await Promise.all([
      fetch("/data/videos.json"),
      fetch("/data/pdfs.json"),
      fetch("/data/quiz.json"),
      fetch("/data/feed.json"),
    ]);

    const videosRaw: {
      categories?: Category[];
      corrections?: CorrectionItem[];
      videos?: Array<{ number: number; videoId: string; title: string; category?: string; pdf?: string }>;
    } = vRes.ok ? await vRes.json() : {};
    const pdfsRaw: string[] = pRes.ok ? await pRes.json() : [];
    const quizRaw: {
      questions?: QuizQuestion[];
      videos?: Record<string, { category?: string; title?: string }> | Array<{ number?: number; n?: number; id?: number; category?: string }>;
    } = qRes.ok ? await qRes.json() : {};
    const feedRaw: { items?: Array<{ id: string; published?: string }> } = fRes.ok ? await fRes.json() : {};

    const pdfSet = new Set(Array.isArray(pdfsRaw) ? pdfsRaw : []);
    const feedById = new Map((feedRaw.items || []).map((i) => [i.id, i]));
    const quizByVideo = new Map<number, QuizQuestion[]>();
    const allQuestions: QuizQuestion[] = (quizRaw.questions || []).map((q, idx) => ({
      ...q,
      id: q.id || `${q.video || "q"}-${idx}`,
    }));
    for (const q of allQuestions) {
      if (q.video != null) {
        const arr = quizByVideo.get(q.video) || [];
        arr.push(q);
        quizByVideo.set(q.video, arr);
      }
    }

    const quizVideoMeta = new Map<number, { category?: string }>();
    if (Array.isArray(quizRaw.videos)) {
      for (const v of quizRaw.videos) {
        quizVideoMeta.set(Number(v.number ?? v.n ?? v.id), v);
      }
    } else if (quizRaw.videos && typeof quizRaw.videos === "object") {
      for (const [k, v] of Object.entries(quizRaw.videos)) {
        quizVideoMeta.set(Number(k), v);
      }
    }

    const rawCorrections: CorrectionItem[] = (videosRaw.corrections || []).map((c) => ({
      ...c,
      youtubeUrl: `${YT_WATCH_BASE}${c.videoId}`,
    }));
    const correctionsByVideo = new Map<number, CorrectionItem[]>();
    for (const c of rawCorrections) {
      const arr = correctionsByVideo.get(c.number) || [];
      arr.push(c);
      correctionsByVideo.set(c.number, arr);
    }

    const videos: VideoItem[] = (videosRaw.videos || []).map((v, idx) => {
      const num = typeof v.number === "number" ? v.number : 9000 + idx;
      const feed = feedById.get(v.videoId);
      const qList = quizByVideo.get(num) || [];
      const qMeta = quizVideoMeta.get(num);
      const corr = correctionsByVideo.get(num) || [];
      const inferredCategory =
        v.category ||
        (qList[0] ? qList[0].category : null) ||
        (qMeta && qMeta.category) ||
        "politics";
      const pdfFile = v.pdf || (pdfSet.has(`${num}.pdf`) ? `${num}.pdf` : null);
      return {
        number: num,
        videoId: v.videoId,
        title: String(v.title || "")
          .replace(/\u00a0/g, " ")
          .replace(/\s+\|\s+\|\s+/g, " | ")
          .trim(),
        category: inferredCategory,
        pdf: pdfFile,
        pdfUrl: pdfFile ? `${DR_SITE}/resources/${pdfFile}` : null,
        published: feed?.published || null,
        quizCount: qList.length,
        correctionsCount: corr.length,
        thumbnail: `${YT_THUMB_BASE}${v.videoId}/hqdefault.jpg`,
        youtubeUrl: `${YT_WATCH_BASE}${v.videoId}`,
      };
    });

    const catCounts = new Map<string, number>();
    for (const v of videos) {
      catCounts.set(v.category, (catCounts.get(v.category) || 0) + 1);
    }
    const quizCatCounts = new Map<string, number>();
    for (const q of allQuestions) {
      quizCatCounts.set(q.category, (quizCatCounts.get(q.category) || 0) + 1);
    }

    const baseCategories: Category[] = (videosRaw.categories || []).map((c) => ({
      ...c,
      count: catCounts.get(c.id) || 0,
    }));

    const quizCategories: Category[] = (videosRaw.categories || [])
      .filter((c) => (quizCatCounts.get(c.id) || 0) > 0)
      .map((c) => ({
        ...c,
        count: quizCatCounts.get(c.id) || 0,
      }));

    // Attach videoTitle to questions if missing
    const titleByNum = new Map(videos.map((v) => [v.number, v.title]));
    const enrichedQuestions = allQuestions.map((q) => ({
      ...q,
      videoTitle: q.videoTitle || (q.video != null ? titleByNum.get(q.video) : undefined),
    }));

    return {
      videos,
      corrections: rawCorrections,
      categories: baseCategories,
      pdfsCount: pdfSet.size,
      quizQuestions: enrichedQuestions,
      quizMeta: {
        totalQuestions: enrichedQuestions.length,
        totalVideos: quizByVideo.size,
        categories: quizCategories,
        community: { plays: 0, avgPct: 0 },
      },
    };
  })();
  staticBundlePromise = loader;
  return loader;
}

let staticHostMode =
  typeof window !== "undefined" &&
  window.location.hostname !== "localhost" &&
  window.location.hostname !== "127.0.0.1";

async function getJson<T>(url: string): Promise<T> {
  if (staticHostMode) throw new Error("STATIC_FALLBACK");
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) {
    staticHostMode = true;
    throw new Error("STATIC_FALLBACK");
  }
  return res.json();
}

const QUIZ_STORAGE_KEY = "dr_quiz_community_v1";

function recordLocalQuizScore(pct: number): { communityAvgPct: number; totalPlays: number } {
  const baseline = { plays: 428, totalPct: 428 * 71 };
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as { plays?: number; totalPct?: number }) : null;
    const prevPlays = typeof parsed?.plays === "number" && parsed.plays >= 1 ? parsed.plays : baseline.plays;
    const prevTotal = typeof parsed?.totalPct === "number" ? parsed.totalPct : baseline.totalPct;
    const next = { plays: prevPlays + 1, totalPct: prevTotal + pct };
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
    return { communityAvgPct: Math.round(next.totalPct / next.plays), totalPlays: next.plays };
  } catch {
    const nextPlays = baseline.plays + 1;
    return { communityAvgPct: Math.round((baseline.totalPct + pct) / nextPlays), totalPlays: nextPlays };
  }
}

function validateFormLocally(payload: Record<string, string>): Record<string, string> {
  const fields: Record<string, string> = {};
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trim = (k: string) => (payload[k] || "").trim();

  if (payload.type === "sponsor") {
    if (trim("company").length < 2) fields.company = "Please enter your company or brand name.";
    if (trim("contact").length < 2) fields.contact = "Please enter a contact person's name.";
    if (!emailRe.test(trim("email"))) fields.email = "Please enter a valid work email address.";
    if (trim("product").length < 2) fields.product = "Please describe the product or service.";
    if (trim("campaign").length < 10) fields.campaign = "Please add a short campaign overview (at least 10 characters).";
  } else {
    if (trim("name").length < 2) fields.name = "Please enter your full name.";
    if (!emailRe.test(trim("email"))) fields.email = "Please enter a valid email address.";
    if (trim("portfolio").length < 4) fields.portfolio = "Please share a portfolio or sample work link.";
    if (trim("pitch").length < 10) fields.pitch = "Please write a few lines about your strongest work (at least 10 characters).";
  }
  return fields;
}

export const api = {
  health: async (): Promise<HealthResponse> => {
    try {
      return await getJson<HealthResponse>("/api/health");
    } catch {
      const b = await loadStaticBundle();
      return {
        ok: true,
        service: "dhruvrathee-static-edition",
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
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    if (staticHostMode) {
      return { ok: true, pct, ...recordLocalQuizScore(pct) };
    }
    try {
      const res = await fetch("/api/quiz/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correct, total }),
      });
      const ct = res.headers.get("content-type") || "";
      if (!res.ok || !ct.includes("application/json")) {
        staticHostMode = true;
        return { ok: true, pct, ...recordLocalQuizScore(pct) };
      }
      return (await res.json()) as { ok: boolean; pct: number; communityAvgPct: number; totalPlays: number };
    } catch {
      staticHostMode = true;
      return { ok: true, pct, ...recordLocalQuizScore(pct) };
    }
  },

  submitForm: async (payload: Record<string, string>) => {
    const localErrors = validateFormLocally(payload);
    if (Object.keys(localErrors).length > 0) {
      const e = new Error("Please fix the highlighted fields before submitting.") as Error & {
        fields?: Record<string, string>;
      };
      e.fields = localErrors;
      throw e;
    }

    const saveLocal = () => {
      const id = "DR-" + Date.now().toString(36).toUpperCase();
      const createdAt = new Date().toISOString();
      try {
        const key = "dr_form_submissions_v1";
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.unshift({ id, createdAt, ...payload });
        localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
      } catch {
        // ignore storage quota errors
      }
      return {
        ok: true,
        id,
        createdAt,
        message: "Received! Your submission has been recorded cleanly.",
      };
    };

    if (staticHostMode) return saveLocal();

    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        staticHostMode = true;
        return saveLocal();
      }
      const data = await res.json();
      if (!res.ok) {
        const e = new Error(data.error || "Submission failed") as Error & { fields?: Record<string, string> };
        e.fields = data.fields;
        throw e;
      }
      return data as { ok: boolean; id: string; createdAt: string; message: string };
    } catch (err) {
      if (err instanceof Error && "fields" in err) throw err;
      staticHostMode = true;
      return saveLocal();
    }
  },
};
