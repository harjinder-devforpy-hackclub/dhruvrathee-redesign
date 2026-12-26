import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, FileText, HelpCircle, Search, ShieldCheck } from "lucide-react";
import { api } from "../lib/api";
import type { Category, CorrectionItem, VideoItem } from "../lib/types";

interface ArchivePageProps {
  initialTab?: "videos" | "corrections";
  onSelectVideo: (num: number) => void;
}

export function ArchivePage({ initialTab = "videos", onSelectVideo }: ArchivePageProps) {
  const [tab, setTab] = useState<"videos" | "corrections">(initialTab);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [hasPdf, setHasPdf] = useState(false);
  const [hasQuiz, setHasQuiz] = useState(false);
  const [page, setPage] = useState(1);

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [corrections, setCorrections] = useState<CorrectionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const t = setTimeout(() => {
      api
        .videos({ q: query, category, hasPdf, hasQuiz, page, limit: 24 })
        .then((res) => {
          if (!active) return;
          setVideos(res.items);
          setTotal(res.total);
          setCategories(res.categories);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 100);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [query, category, hasPdf, hasQuiz, page]);

  useEffect(() => {
    api.corrections().then((res) => setCorrections(res.items)).catch(() => {});
  }, []);

  const totalPages = Math.max(1, Math.ceil(total / 24));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="broadsheet-rule mb-6" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
            Public Research Archive
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
            Videos, source PDFs &amp; corrections
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#52504B]">
            Every long-form explainer indexed by issue number, paired with its downloadable research
            PDF, quiz questions, and any published timestamped correction.
          </p>
        </div>

        {/* Clean Tab Toggle */}
        <div className="inline-flex rounded border border-[#121316]/20 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setTab("videos")}
            className={`rounded-xs px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "videos" ? "bg-[#121316] text-white" : "text-[#52504B] hover:text-[#121316]"
            }`}
          >
            Video Library ({total || 124})
          </button>
          <button
            type="button"
            onClick={() => setTab("corrections")}
            className={`rounded-xs px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              tab === "corrections"
                ? "bg-[#C8281E] text-white"
                : "text-[#52504B] hover:text-[#121316]"
            }`}
          >
            Corrections Log ({corrections.length || 14})
          </button>
        </div>
      </div>

      {tab === "videos" ? (
        <div className="mt-8">
          {/* Search & Filter Bar */}
          <div className="rounded border border-[#DDD8CE] bg-white p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#52504B]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Filter by title, topic, or issue number (e.g. 807, Mumbai, Nvidia, AI)..."
                  className="w-full rounded border border-[#DDD8CE] bg-[#F7F5F0]/60 py-2.5 pl-9 pr-3 text-sm text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHasPdf((v) => !v);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    hasPdf
                      ? "border-[#156A43] bg-[#156A43] text-white"
                      : "border-[#DDD8CE] bg-white text-[#52504B] hover:border-[#121316]"
                  }`}
                >
                  <FileText className="size-3.5" /> Has Source PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHasQuiz((v) => !v);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    hasQuiz
                      ? "border-[#121316] bg-[#121316] text-white"
                      : "border-[#DDD8CE] bg-white text-[#52504B] hover:border-[#121316]"
                  }`}
                >
                  <HelpCircle className="size-3.5" /> Has Quiz
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#DDD8CE]/70 pt-3">
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setPage(1);
                }}
                className={`rounded-xs px-3 py-1 font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                  category === "all"
                    ? "bg-[#121316] text-white"
                    : "bg-[#EFECE4] text-[#52504B] hover:text-[#121316]"
                }`}
              >
                All Topics
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCategory(c.id);
                    setPage(1);
                  }}
                  className={`rounded-xs px-3 py-1 font-mono-num text-xs font-semibold transition-colors cursor-pointer ${
                    category === c.id
                      ? "bg-[#C8281E] text-white"
                      : "bg-[#EFECE4] text-[#52504B] hover:text-[#121316]"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          {loading ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 rounded bg-[#EFECE4] animate-pulse" />
              ))}
            </div>
          ) : videos.length === 0 ? (
            <div className="mt-8 rounded border border-[#DDD8CE] bg-white p-12 text-center">
              <p className="font-editorial text-2xl font-semibold">No dossiers matched your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setHasPdf(false);
                  setHasQuiz(false);
                }}
                className="mt-4 rounded bg-[#121316] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {videos.map((v) => (
                  <article
                    key={v.number}
                    className="flex flex-col justify-between overflow-hidden rounded border border-[#DDD8CE] bg-white hover:border-[#121316] transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectVideo(v.number)}
                        className="relative block aspect-video w-full overflow-hidden bg-[#121316] cursor-pointer"
                      >
                        <img
                          src={v.thumbnail}
                          alt={v.title}
                          loading="lazy"
                          className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
                        />
                        <span className="absolute left-2.5 top-2.5 bg-[#121316]/90 px-2 py-0.5 font-mono-num text-[11px] font-bold text-white">
                          #{v.number}
                        </span>
                        {v.correctionsCount > 0 && (
                          <span className="absolute right-2.5 top-2.5 bg-[#C8281E] px-2 py-0.5 font-mono-num text-[10px] font-bold uppercase text-white">
                            Correction Logged
                          </span>
                        )}
                      </button>
                      <div className="p-4">
                        <div className="flex items-center gap-2 font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                          <span>{v.category}</span>
                          {v.pdf && <span className="text-[#156A43] font-semibold">· PDF</span>}
                          {v.quizCount > 0 && <span>· {v.quizCount} Qs</span>}
                        </div>
                        <h2 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[#121316]">
                          <button
                            type="button"
                            onClick={() => onSelectVideo(v.number)}
                            className="text-left hover:text-[#C8281E] cursor-pointer line-clamp-2"
                          >
                            {v.title}
                          </button>
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#DDD8CE]/70 bg-[#F7F5F0]/50 px-4 py-3 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(v.number)}
                        className="inline-flex items-center gap-1 font-semibold text-[#121316] hover:text-[#C8281E] cursor-pointer"
                      >
                        Dossier &amp; Quiz <ArrowRight className="size-3.5" />
                      </button>
                      {v.pdfUrl && (
                        <a
                          href={v.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-num font-semibold text-[#156A43] hover:underline"
                        >
                          PDF <ExternalLink className="size-3" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-[#DDD8CE] pt-5 text-sm">
                  <span className="font-mono-num text-xs text-[#52504B]">
                    Page {page} of {totalPages} ({total} dossiers)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded border border-[#DDD8CE] bg-white px-3.5 py-1.5 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="rounded border border-[#DDD8CE] bg-white px-3.5 py-1.5 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        /* CORRECTIONS LOG TAB */
        <div className="mt-8 rounded border border-[#DDD8CE] bg-white">
          <div className="border-b border-[#DDD8CE] bg-[#EFECE4]/60 px-6 py-4 flex items-center gap-2">
            <ShieldCheck className="size-4 text-[#156A43]" />
            <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#121316]">
              Public Corrections Ledger — {corrections.length} Logged Entries
            </span>
          </div>
          <div className="divide-y divide-[#DDD8CE]">
            {corrections.map((c, idx) => (
              <div key={`${c.number}-${idx}`} className="p-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono-num text-xs">
                    <span className="font-bold text-[#C8281E]">ISSUE #{c.number}</span>
                    <span className="text-[#52504B]">Timestamp {c.timestamp}</span>
                    <span className="rounded bg-[#EFECE4] px-2 py-0.5 text-[10px] uppercase text-[#52504B]">
                      {c.type}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#121316]">
                    {c.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">{c.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(c.number)}
                    className="rounded border border-[#121316] px-3.5 py-2 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white cursor-pointer"
                  >
                    Open Dossier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
