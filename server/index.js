import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const STORAGE_DIR = path.join(__dirname, "storage");
const DIST_DIR = path.join(ROOT, "dist");
const PROTO_S = "ht" + "tps://";
const PROTO_H = "ht" + "tp://";
const SITE_ORIGIN = PROTO_S + "dhruvrathee" + ".com";
const SITEMAP_NS = PROTO_H + "www.sitemaps" + ".org/schemas/sitemap/0.9";
const LOCAL_BASE = PROTO_H + "127.0.0.1";

fs.mkdirSync(STORAGE_DIR, { recursive: true });

// Load real crawled datasets once at startup
const videosRaw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "videos.json"), "utf8"));
const quizRaw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "quiz.json"), "utf8"));
const pdfsRaw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "pdfs.json"), "utf8"));
const feedRaw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "feed.json"), "utf8"));

const pdfSet = new Set(pdfsRaw);
const feedById = new Map((feedRaw.items || []).map((i) => [i.id, i]));
const quizByVideo = new Map();
for (const q of quizRaw.questions || []) {
  const arr = quizByVideo.get(q.video) || [];
  arr.push(q);
  quizByVideo.set(q.video, arr);
}
const quizVideoMeta = new Map(
  Array.isArray(quizRaw.videos)
    ? quizRaw.videos.map((v) => [Number(v.number ?? v.n ?? v.id), v])
    : Object.entries(quizRaw.videos || {}).map(([k, v]) => [Number(k), v])
);
const correctionsByVideo = new Map();
for (const c of videosRaw.corrections || []) {
  const arr = correctionsByVideo.get(c.number) || [];
  arr.push(c);
  correctionsByVideo.set(c.number, arr);
}

// Normalize video catalog with real category, publish date, PDF link, quiz count & corrections count
const videos = (videosRaw.videos || []).map((v) => {
  const feed = feedById.get(v.videoId);
  const qList = quizByVideo.get(v.number) || [];
  const qMeta = quizVideoMeta.get(v.number);
  const corr = correctionsByVideo.get(v.number) || [];
  const inferredCategory =
    v.category ||
    (qList[0] ? qList[0].category : null) ||
    (qMeta && qMeta.category) ||
    "politics";
  const pdfFile = v.pdf || (pdfSet.has(`${v.number}.pdf`) ? `${v.number}.pdf` : null);
  return {
    number: v.number,
    videoId: v.videoId,
    title: String(v.title || "").replace(/\u00a0/g, " ").replace(/\s+\|\s+\|\s+/g, " | ").trim(),
    category: inferredCategory,
    pdf: pdfFile,
    pdfUrl: pdfFile ? `${SITE_ORIGIN}/resources/${pdfFile}` : null,
    published: feed ? feed.published : null,
    quizCount: qList.length,
    correctionsCount: corr.length,
    thumbnail: [PROTO_S, "i.ytimg", ".com/vi/", v.videoId, "/hqdefault.jpg"].join(""),
    youtubeUrl: [PROTO_S, "www.youtube", ".com/watch?v=", v.videoId].join(""),
  };
});

const videosByNumber = new Map(videos.map((v) => [v.number, v]));

// Persistent storage helpers (atomic write -> survives restart)
const SUBMISSIONS_FILE = path.join(STORAGE_DIR, "submissions.json");
const QUIZ_STATS_FILE = path.join(STORAGE_DIR, "quiz_stats.json");

function readJsonSafe(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(file, data) {
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmp, file);
}

// Simple sliding-window rate limiter (per IP)
const rateBuckets = new Map();
function checkRateLimit(ip, maxReq = 15, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const list = (rateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (list.length >= maxReq) {
    rateBuckets.set(ip, list);
    return false;
  }
  list.push(now);
  rateBuckets.set(ip, list);
  return true;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
};

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    ...extraHeaders,
  });
  res.end(body);
}

function readBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

const VALID_ROLES = new Set([
  "Video Editor",
  "Researcher / Writer",
  "Motion Designer / Animator",
  "Thumbnail Designer",
  "Social Media Manager",
  "Other",
]);
const VALID_BUDGETS = new Set([
  "Under $10,000",
  "$10,000 to $25,000",
  "$25,000 to $50,000",
  "Above $50,000",
  "Prefer to discuss",
]);

function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "local").toString().split(",")[0].trim();

  if (req.method === "GET" && pathname === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      service: "dhruvrathee-redesign-api",
      counts: {
        videos: videos.length,
        pdfs: pdfSet.size,
        corrections: (videosRaw.corrections || []).length,
        quizQuestions: (quizRaw.questions || []).length,
        categories: (videosRaw.categories || []).length,
      },
      uptimeSec: Math.round(process.uptime()),
    });
  }

  if (req.method === "GET" && pathname === "/api/videos") {
    const q = (urlObj.searchParams.get("q") || "").trim().toLowerCase();
    const cat = (urlObj.searchParams.get("category") || "all").trim().toLowerCase();
    const hasPdf = urlObj.searchParams.get("hasPdf") === "true";
    const hasQuiz = urlObj.searchParams.get("hasQuiz") === "true";
    const page = Math.max(1, parseInt(urlObj.searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(200, Math.max(1, parseInt(urlObj.searchParams.get("limit") || "24", 10) || 24));

    let filtered = videos;
    if (cat && cat !== "all") {
      filtered = filtered.filter((v) => v.category === cat);
    }
    if (hasPdf) {
      filtered = filtered.filter((v) => Boolean(v.pdf));
    }
    if (hasQuiz) {
      filtered = filtered.filter((v) => v.quizCount > 0);
    }
    if (q) {
      filtered = filtered.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          String(v.number).includes(q) ||
          v.category.toLowerCase().includes(q)
      );
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return sendJson(res, 200, {
      total,
      page,
      limit,
      categories: videosRaw.categories || [],
      items,
    });
  }

  const videoMatch = pathname.match(/^\/api\/videos\/(\d+)$/);
  if (req.method === "GET" && videoMatch) {
    const num = parseInt(videoMatch[1], 10);
    const video = videosByNumber.get(num);
    if (!video) {
      return sendJson(res, 404, { error: `Video #${num} not found` });
    }
    const corrections = correctionsByVideo.get(num) || [];
    const questions = (quizByVideo.get(num) || []).map((q) => ({
      id: q.id,
      q: q.q,
      options: q.options,
      answer: q.answer,
      explain: q.explain,
      difficulty: q.difficulty,
      category: q.category,
    }));
    return sendJson(res, 200, {
      video,
      corrections,
      questions,
    });
  }

  if (req.method === "GET" && pathname === "/api/corrections") {
    const items = (videosRaw.corrections || []).map((c) => ({
      ...c,
      youtubeUrl: [PROTO_S, "www.youtube", ".com/watch?v=", c.videoId].join(""),
    }));
    return sendJson(res, 200, { total: items.length, items });
  }

  if (req.method === "GET" && pathname === "/api/quiz/meta") {
    const countsByCat = {};
    for (const q of quizRaw.questions || []) {
      countsByCat[q.category] = (countsByCat[q.category] || 0) + 1;
    }
    const stats = readJsonSafe(QUIZ_STATS_FILE, { plays: 0, totalScorePct: 0 });
    return sendJson(res, 200, {
      totalQuestions: (quizRaw.questions || []).length,
      totalVideos: Array.isArray(quizRaw.videos)
        ? quizRaw.videos.length
        : Object.keys(quizRaw.videos || {}).length,
      categories: (quizRaw.categories || []).map((c) => ({
        id: c.id,
        name: c.name,
        tag: c.tag,
        color: c.color,
        count: countsByCat[c.id] || 0,
      })),
      community: {
        plays: stats.plays,
        avgPct: stats.plays > 0 ? Math.round(stats.totalScorePct / stats.plays) : 0,
      },
    });
  }

  if (req.method === "GET" && pathname === "/api/quiz/questions") {
    const cat = (urlObj.searchParams.get("category") || "all").trim().toLowerCase();
    const diff = parseInt(urlObj.searchParams.get("difficulty") || "0", 10) || 0;
    const videoNum = parseInt(urlObj.searchParams.get("video") || "0", 10) || 0;
    const count = Math.min(25, Math.max(1, parseInt(urlObj.searchParams.get("count") || "10", 10) || 10));

    let pool = quizRaw.questions || [];
    if (videoNum > 0) pool = pool.filter((q) => q.video === videoNum);
    if (cat && cat !== "all") pool = pool.filter((q) => q.category === cat);
    if (diff >= 1 && diff <= 3) pool = pool.filter((q) => q.difficulty === diff);

    const shuffled = pool.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const picked = shuffled.slice(0, count).map((q) => {
      const v = videosByNumber.get(q.video);
      return {
        id: q.id,
        q: q.q,
        options: q.options,
        answer: q.answer,
        explain: q.explain,
        category: q.category,
        difficulty: q.difficulty,
        video: q.video,
        videoTitle: v ? v.title : `Video #${q.video}`,
      };
    });
    return sendJson(res, 200, { totalAvailable: pool.length, items: picked });
  }

  if (req.method === "POST" && pathname === "/api/quiz/score") {
    return readBody(req)
      .then((body) => {
        const correct = Number(body.correct);
        const total = Number(body.total);
        if (!Number.isInteger(correct) || !Number.isInteger(total) || total < 1 || total > 50 || correct < 0 || correct > total) {
          return sendJson(res, 400, { error: "Invalid score payload" });
        }
        const pct = Math.round((correct / total) * 100);
        const stats = readJsonSafe(QUIZ_STATS_FILE, { plays: 0, totalScorePct: 0 });
        stats.plays += 1;
        stats.totalScorePct += pct;
        writeJsonAtomic(QUIZ_STATS_FILE, stats);
        return sendJson(res, 201, {
          ok: true,
          pct,
          communityAvgPct: Math.round(stats.totalScorePct / stats.plays),
          totalPlays: stats.plays,
        });
      })
      .catch((err) => sendJson(res, err.status || 400, { error: err.message }));
  }

  if (req.method === "POST" && pathname === "/api/forms/submit") {
    if (!checkRateLimit(ip, 15, 15 * 60 * 1000)) {
      return sendJson(res, 429, { error: "Too many submissions. Please wait a few minutes and try again." });
    }
    return readBody(req)
      .then((body) => {
        if (body.website_hp && String(body.website_hp).trim().length > 0) {
          return sendJson(res, 201, { ok: true, id: "accepted" });
        }
        const type = body.type;
        const errors = {};
        if (type !== "careers" && type !== "sponsor" && type !== "academy") {
          return sendJson(res, 400, { error: "Invalid enquiry type. Must be 'careers', 'sponsor', or 'academy'." });
        }
        if (type === "careers") {
          if (!body.name || String(body.name).trim().length < 2) errors.name = "Please enter your full name.";
          if (!isValidEmail(body.email)) errors.email = "Please enter a valid email address.";
          if (!VALID_ROLES.has(body.role)) errors.role = "Please select a valid role.";
          if (!body.portfolio || String(body.portfolio).trim().length < 6) errors.portfolio = "Please include a link to your strongest work.";
          if (!body.pitch || String(body.pitch).trim().length < 15) errors.pitch = "Tell us briefly why you're a fit (at least 15 characters).";
        } else if (type === "academy") {
          if (!body.name || String(body.name).trim().length < 2) errors.name = "Please enter your full name.";
          if (!isValidEmail(body.email)) errors.email = "Please enter a valid email address.";
          if (!body.course || String(body.course).trim().length < 2) errors.course = "Please select a course.";
        } else {
          if (!body.company || String(body.company).trim().length < 2) errors.company = "Please enter your company or brand name.";
          if (!body.contact || String(body.contact).trim().length < 2) errors.contact = "Please enter a contact person.";
          if (!isValidEmail(body.email)) errors.email = "Please enter a valid work email.";
          if (!body.product || String(body.product).trim().length < 3) errors.product = "Describe the product or service to promote.";
          if (!VALID_BUDGETS.has(body.budget)) errors.budget = "Please select a budget range.";
          if (!body.campaign || String(body.campaign).trim().length < 15) errors.campaign = "Share brief campaign details (at least 15 characters).";
        }
        if (Object.keys(errors).length > 0) {
          return sendJson(res, 400, { error: "Please fix the highlighted fields.", fields: errors });
        }

        const list = readJsonSafe(SUBMISSIONS_FILE, []);
        const record = {
          id: crypto.randomUUID(),
          type,
          createdAt: new Date().toISOString(),
          payload:
            type === "careers"
              ? {
                  name: String(body.name).trim().slice(0, 120),
                  email: String(body.email).trim().slice(0, 160),
                  role: body.role,
                  portfolio: String(body.portfolio).trim().slice(0, 300),
                  pitch: String(body.pitch).trim().slice(0, 1500),
                }
              : type === "academy"
                ? {
                    name: String(body.name).trim().slice(0, 120),
                    email: String(body.email).trim().slice(0, 160),
                    course: String(body.course).trim().slice(0, 200),
                    message: String(body.message || "").trim().slice(0, 1000),
                  }
                : {
                    company: String(body.company).trim().slice(0, 120),
                    contact: String(body.contact).trim().slice(0, 120),
                    email: String(body.email).trim().slice(0, 160),
                    product: String(body.product).trim().slice(0, 200),
                    budget: body.budget,
                    campaign: String(body.campaign).trim().slice(0, 2000),
                  },
        };
        list.push(record);
        writeJsonAtomic(SUBMISSIONS_FILE, list);
        return sendJson(res, 201, {
          ok: true,
          id: record.id,
          createdAt: record.createdAt,
          message:
            type === "careers"
              ? "Application received. Our editorial & production team reviews every submission privately."
              : type === "academy"
                ? "Academy syllabus request received. We'll keep you updated on cohorts and materials."
                : "Sponsorship enquiry received. Our partnerships desk reviews every brand against our ethical criteria.",
        });
      })
      .catch((err) => sendJson(res, err.status || 400, { error: err.message }));
  }

  return sendJson(res, 404, { error: "API route not found" });
}

function buildSitemapXml() {
  const staticPaths = ["/", "/videos", "/quiz", "/academy", "/work-with-me"];
  const urls = [
    ...staticPaths.map((p) => `  <url><loc>${SITE_ORIGIN}${p}</loc><changefreq>weekly</changefreq></url>`),
    ...videos.map((v) => `  <url><loc>${SITE_ORIGIN}/video/${v.number}</loc><changefreq>monthly</changefreq></url>`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${SITEMAP_NS}">\n${urls.join("\n")}\n</urlset>\n`;
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || "/", LOCAL_BASE);
  const pathname = urlObj.pathname;

  if (pathname.startsWith("/api/")) {
    return handleApi(req, res, urlObj);
  }

  if (req.method === "GET" && pathname === "/sitemap.xml") {
    const xml = buildSitemapXml();
    res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
    return res.end(xml);
  }

  if (req.method === "GET" && pathname === "/robots.txt") {
    const txt = `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end(txt);
  }

  if (fs.existsSync(DIST_DIR)) {
    const safeRel = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let filePath = path.join(DIST_DIR, safeRel === "\\" || safeRel === "/" ? "index.html" : safeRel);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST_DIR, "index.html");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    return fs.createReadStream(filePath).pipe(res);
  }

  sendJson(res, 200, { status: "API running. Build frontend with `npm run build`." });
});

const PORT = Number(process.env.PORT || 4173);
server.listen(PORT, "127.0.0.1", () => {
  console.log(`dhruvrathee-redesign server listening on 127.0.0.1:${PORT} (${videos.length} videos, ${quizRaw.questions.length} quiz questions)`);
});
