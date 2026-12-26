import { useEffect, useState } from "react";
import { ArrowRight, FileText, HelpCircle, Search, X } from "lucide-react";
import { api } from "../lib/api";
import type { VideoItem } from "../lib/types";

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  onSelectVideo: (num: number) => void;
  onNavigate: (path: string) => void;
}

export function CommandSearch({ open, onClose, onSelectVideo, onNavigate }: CommandSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      api
        .videos({ q: query, limit: 8 })
        .then((res) => {
          if (active) setResults(res.items);
        })
        .catch(() => {
          if (active) setResults([]);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 120);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#121316]/55 px-4 pt-16 sm:pt-24 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search video archive"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-md border border-[#121316]/20 bg-[#F7F5F0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#DDD8CE] bg-white px-4 py-3.5">
          <Search className="size-4 text-[#52504B] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, title, or issue number (e.g. 808, Mumbai, Nvidia, history)..."
            className="w-full bg-transparent text-sm text-[#121316] placeholder:text-[#52504B]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-[#52504B] hover:bg-[#EFECE4] hover:text-[#121316] cursor-pointer"
            aria-label="Close search"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto divide-y divide-[#DDD8CE]/70">
          {loading ? (
            <div className="px-4 py-8 text-center text-sm text-[#52504B]">Searching dossiers...</div>
          ) : results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[#52504B]">
              No dossiers matched "{query}". Try another topic or issue number.
            </div>
          ) : (
            results.map((v) => (
              <button
                key={v.number}
                type="button"
                onClick={() => {
                  onSelectVideo(v.number);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-white transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-xs font-semibold text-[#C8281E]">
                      #{v.number}
                    </span>
                    <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                      {v.category}
                    </span>
                    {v.pdf && (
                      <span className="inline-flex items-center gap-1 font-mono-num text-[10px] text-[#156A43]">
                        <FileText className="size-3" /> PDF
                      </span>
                    )}
                    {v.quizCount > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono-num text-[10px] text-[#52504B]">
                        <HelpCircle className="size-3" /> {v.quizCount} Qs
                      </span>
                    )}
                  </div>
                  <p className="truncate text-sm font-medium text-[#121316] mt-0.5">{v.title}</p>
                </div>
                <ArrowRight className="size-4 text-[#52504B] shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DDD8CE] bg-[#EFECE4]/70 px-4 py-2.5 text-xs text-[#52504B]">
          <span className="font-mono-num">ESC to close</span>
          <button
            type="button"
            onClick={() => {
              onNavigate("/videos");
              onClose();
            }}
            className="font-semibold text-[#121316] hover:text-[#C8281E] cursor-pointer"
          >
            Browse full 124-video archive →
          </button>
        </div>
      </div>
    </div>
  );
}
