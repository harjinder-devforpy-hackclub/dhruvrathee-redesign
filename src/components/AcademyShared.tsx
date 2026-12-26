import { useEffect } from "react";
import { Play, X } from "lucide-react";
import type { AcademyVideoReview } from "../data/academyData";

export function StarIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5l2.9 5.88 6.5.95-4.7 4.58 1.1 6.47L12 17.32 6.2 20.38l1.1-6.47-4.7-4.58 6.5-.95L12 2.5z" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function DownloadIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

interface AcademySubNavProps {
  currentSlug: string;
  onNavigate: (to: string) => void;
}

const SUBNAV_ITEMS = [
  { slug: "home", label: "Academy Home", to: "/academy" },
  { slug: "youtube", label: "YouTube Blueprint", to: "/academy/youtube" },
  { slug: "chatgpt", label: "Master ChatGPT", to: "/academy/chatgpt" },
  { slug: "time-management", label: "Time Management", to: "/academy/time-management" },
  { slug: "aimasterclass", label: "AI Masterclass", to: "/academy/aimasterclass" },
  { slug: "aibootcamp", label: "AI Bootcamp", to: "/academy/aibootcamp" },
  { slug: "100-careers-ebook", label: "100 Careers", to: "/academy/100-careers-ebook" },
  { slug: "to-hell-with-that-job", label: "To Hell With That Job", to: "/academy/to-hell-with-that-job" },
  { slug: "beyond-parenting", label: "Beyond Parenting", to: "/academy/beyond-parenting" },
  { slug: "ebooks", label: "Power of Universe", to: "/academy/ebooks" },
  { slug: "flood-survival-guide", label: "Flood Survival", to: "/academy/flood-survival-guide" },
  { slug: "the-fabric-scorecard", label: "Fabric Scorecard", to: "/academy/the-fabric-scorecard" },
];

export function AcademySubNav({ currentSlug, onNavigate }: AcademySubNavProps) {
  return (
    <div className="border-b border-[#121316]/12 bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6">
        {SUBNAV_ITEMS.map((item) => {
          const active = currentSlug === item.slug;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => onNavigate(item.to)}
              className={`shrink-0 rounded-xs px-3 py-1.5 font-mono-num text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? "bg-[#121316] text-[#F7F5F0]"
                  : "text-[#4C4F57] hover:bg-[#121316]/6 hover:text-[#121316]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface VideoPlayerModalProps {
  video: { ytId: string; title: string; subtitle?: string; aspect?: "9/16" | "16/9" } | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video, onClose]);

  if (!video) return null;

  const isVertical = video.aspect === "9/16";
  const embedUrl = `${"ht" + "tps://www.youtube-nocookie" + ".com/embed/"}${encodeURIComponent(video.ytId)}?autoplay=1&rel=0`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/85 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full overflow-hidden rounded border border-white/15 bg-[#121316] text-[#F7F5F0] shadow-2xl ${
          isVertical ? "max-w-[380px]" : "max-w-4xl"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
          <div className="min-w-0 pr-4">
            <div className="truncate font-editorial text-base font-semibold text-white">
              {video.title}
            </div>
            {video.subtitle && (
              <div className="font-mono-num text-[11px] uppercase tracking-wider text-[#D4D1C9]">
                {video.subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
        <div
          className={`w-full bg-black ${
            isVertical ? "aspect-[9/16] max-h-[78vh] mx-auto" : "aspect-video"
          }`}
        >
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

interface VideoReviewGridProps {
  videos: AcademyVideoReview[];
  onPlay: (v: { ytId: string; title: string; subtitle?: string; aspect?: "9/16" | "16/9" }) => void;
}

export function VideoReviewGrid({ videos, onPlay }: VideoReviewGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {videos.map((vid) => (
        <button
          key={vid.id}
          type="button"
          onClick={() =>
            onPlay({
              ytId: vid.ytId,
              title: vid.reviewer,
              subtitle: `Verified Student Review · ${vid.courseLabel}`,
              aspect: "9/16",
            })
          }
          className="card-lift group relative overflow-hidden rounded border border-[#121316]/15 bg-[#121316] text-left cursor-pointer"
        >
          <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#121316]">
            <img
              src={vid.thumb}
              alt={vid.title}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/90 via-[#121316]/20 to-transparent transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-12 items-center justify-center rounded-full border-2 border-white bg-[#C8281E] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="size-5 fill-white ml-0.5" />
              </span>
            </div>
            <span className="absolute left-2.5 top-2.5 rounded-xs bg-[#121316]/85 px-2 py-0.5 font-mono-num text-[9px] font-semibold uppercase tracking-wider text-white">
              {vid.courseLabel}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <div className="font-editorial text-base font-semibold leading-snug text-white">
                {vid.reviewer}
              </div>
              <div className="mt-0.5 font-mono-num text-[10px] uppercase tracking-wider text-[#D4D1C9]">
                Student Review · 9:16
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export function CourseTrailerGrid({ videos, onPlay }: VideoReviewGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {videos.map((vid) => (
        <button
          key={vid.id}
          type="button"
          onClick={() =>
            onPlay({
              ytId: vid.ytId,
              title: vid.title,
              subtitle: `Official Course Trailer · ${vid.reviewer}`,
              aspect: "16/9",
            })
          }
          className="card-lift group overflow-hidden rounded border border-[#121316]/12 bg-[#FFFFFF] text-left cursor-pointer"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-[#121316]">
            <img
              src={vid.thumb}
              alt={vid.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#121316]/25 transition-colors group-hover:bg-[#121316]/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-12 items-center justify-center rounded-full border-2 border-white bg-[#C8281E] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="size-5 fill-white ml-0.5" />
              </span>
            </div>
            <span className="absolute left-2.5 top-2.5 rounded-xs bg-[#121316]/85 px-2 py-0.5 font-mono-num text-[10px] font-semibold uppercase tracking-wider text-white">
              {vid.courseLabel}
            </span>
          </div>
          <div className="p-4">
            <div className="font-editorial text-base font-semibold leading-snug text-[#121316] group-hover:text-[#C8281E] transition-colors">
              {vid.title}
            </div>
            <div className="mt-1 font-mono-num text-[11px] uppercase tracking-wider text-[#4C4F57]">
              Official Trailer · {vid.reviewer}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
