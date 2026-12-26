import { useCallback, useEffect, useRef, useState } from "react";
import { Smartphone, X } from "lucide-react";

function SplitIcon({ className = "size-4" }: { className?: string }) {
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
      <path d="m7 8-4 4 4 4" />
      <path d="m17 8 4 4-4 4" />
      <line x1="12" y1="3" x2="12" y2="21" />
    </svg>
  );
}

function DesktopIcon({ className = "size-3.5" }: { className?: string }) {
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
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

interface BeforeAfterCompareProps {
  open: boolean;
  onClose: () => void;
}

export function BeforeAfterCompare({ open, onClose }: BeforeAfterCompareProps) {
  const [position, setPosition] = useState(50);
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "mobile" : "desktop"
  );
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct * 10) / 10)));
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setPosition((p) => Math.max(2, p - 4));
      if (e.key === "ArrowRight") setPosition((p) => Math.min(98, p + 4));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [deviceView, open]);

  if (!open) return null;

  const beforeSrc =
    deviceView === "mobile"
      ? "/assets/compare/before-full-mobile.webp"
      : "/assets/compare/before-full-desktop.webp";
  const afterSrc =
    deviceView === "mobile"
      ? "/assets/compare/after-full-mobile.webp"
      : "/assets/compare/after-full-desktop.webp";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Page Scrollable Before and After Comparison"
      className="fixed inset-0 z-50 flex flex-col bg-[#121316] text-[#F7F5F0]"
    >
      {/* Top Control Bar */}
      <div className="shrink-0 border-b border-white/15 bg-[#121316]/95 px-4 py-2.5 backdrop-blur-sm sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-xs bg-[#C8281E] px-2.5 py-1 font-mono-num text-[11px] font-bold uppercase tracking-widest text-white">
              <SplitIcon className="size-3.5" /> Full-Page Before / After
            </span>
            <p className="hidden text-xs text-[#D4D1C9] md:block">
              Scroll normally to compare both full websites in sync · Drag the red center line left or right.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Desktop / Mobile View Switcher */}
            <div className="inline-flex rounded border border-white/20 bg-white/5 p-0.5">
              <button
                type="button"
                onClick={() => setDeviceView("desktop")}
                className={`inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  deviceView === "desktop"
                    ? "bg-white text-[#121316]"
                    : "text-[#D4D1C9] hover:text-white"
                }`}
              >
                <DesktopIcon className="size-3.5" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDeviceView("mobile")}
                className={`inline-flex items-center gap-1.5 rounded-xs px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  deviceView === "mobile"
                    ? "bg-white text-[#121316]"
                    : "text-[#D4D1C9] hover:text-white"
                }`}
              >
                <Smartphone className="size-3.5" /> iPhone
              </button>
            </div>

            {/* Quick Snap Presets */}
            <div className="hidden sm:inline-flex items-center gap-1 rounded border border-white/15 px-1.5 py-0.5 font-mono-num text-[11px]">
              {[25, 50, 75].map((snap) => (
                <button
                  key={snap}
                  type="button"
                  onClick={() => setPosition(snap)}
                  className={`rounded-xs px-2 py-0.5 cursor-pointer transition-colors ${
                    Math.abs(position - snap) < 2
                      ? "bg-[#C8281E] text-white"
                      : "text-[#D4D1C9] hover:text-white"
                  }`}
                >
                  {snap}%
                </button>
              ))}
            </div>

            {/* Exit Compare Mode -> Back to Live Redesigned Page */}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded bg-[#F7F5F0] px-3.5 py-1.5 text-xs font-semibold text-[#121316] hover:bg-white transition-colors cursor-pointer"
            >
              <X className="size-3.5" /> Exit Compare
            </button>
          </div>
        </div>
      </div>

      {/* Synchronized Full-Page Scrollable Comparison Viewport */}
      <div className="relative flex-1 overflow-hidden flex justify-center bg-[#0B0C0E]">
        <div
          ref={viewportRef}
          className={`relative h-full w-full overflow-hidden ${
            deviceView === "mobile"
              ? "max-w-[420px] border-x border-white/15"
              : "max-w-[1440px]"
          }`}
        >
          {/* Single synchronized scroll container: scrolling scrolls BOTH full websites together */}
          <div ref={scrollRef} className="h-full w-full overflow-y-auto overscroll-contain">
            <div className="relative w-full">
              {/* RIGHT / BASE LAYER: Full-page AFTER (Redesigned Website) */}
              <img
                src={afterSrc}
                alt="After — Full-page Redesigned Dhruv Rathee Website"
                draggable={false}
                className="block w-full h-auto select-none"
              />

              {/* LEFT / CLIPPED LAYER: Full-page BEFORE (Original dhruvrathee.com) synced to exact scroll height */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src={beforeSrc}
                  alt="Before — Full-page Original dhruvrathee.com"
                  draggable={false}
                  className="block w-full h-auto select-none"
                />
              </div>
            </div>
          </div>

          {/* Pinned Corner Badges (stay visible while scrolling) */}
          <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-xs border border-white/20 bg-[#121316]/90 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-widest text-white shadow">
            BEFORE · Original
          </span>
          <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-xs border border-[#121316]/15 bg-[#F7F5F0]/95 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-widest text-[#121316] shadow">
            AFTER · Redesign
          </span>

          {/* Pinned Full-Height Straight Vertical Divider Line + Draggable Handle */}
          <div
            role="slider"
            aria-label="Before and After split slider"
            aria-valuemin={2}
            aria-valuemax={98}
            aria-valuenow={Math.round(position)}
            tabIndex={0}
            style={{ left: `${position}%` }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!dragging) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            className="absolute inset-y-0 z-30 -translate-x-1/2 w-10 flex justify-center cursor-ew-resize touch-none select-none"
          >
            <div className="h-full w-[2.5px] bg-[#C8281E] shadow-[0_0_0_1px_rgba(255,255,255,0.85)]" />
            <div className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C8281E] text-white shadow-xl hover:scale-105 transition-transform">
              <SplitIcon className="size-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scrubber Bar */}
      <div className="shrink-0 border-t border-white/15 bg-[#121316] px-4 py-2.5">
        <div className="mx-auto flex max-w-xl items-center gap-4">
          <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#D4D1C9]">
            Before
          </span>
          <input
            type="range"
            min={2}
            max={98}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Adjust before and after split position"
            className="h-1.5 flex-1 accent-[#C8281E] cursor-pointer"
          />
          <span className="font-mono-num text-[11px] uppercase tracking-wider text-[#D4D1C9]">
            After
          </span>
        </div>
      </div>
    </div>
  );
}
