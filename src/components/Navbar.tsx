import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { EXTERNAL_LINKS } from "../lib/api";

function SplitIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m7 8-4 4 4 4" />
      <path d="m17 8 4 4-4 4" />
      <line x1="12" y1="3" x2="12" y2="21" />
    </svg>
  );
}

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  compareOpen: boolean;
  onToggleCompare: () => void;
}

const NAV_ITEMS = [
  { label: "Who am I", path: "/#who" },
  { label: "Videos", path: "/videos" },
  { label: "Quiz", path: "/quiz" },
  { label: "My Work", path: "/#work" },
  { label: "Work With Me", path: "/work-with-me" },
];

export function Navbar({
  currentPath,
  onNavigate,
  onOpenSearch,
  compareOpen,
  onToggleCompare,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path.startsWith("/#")) return false;
    if (path === "/videos") return currentPath.startsWith("/videos") || currentPath.startsWith("/video/");
    return currentPath.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD8CE] bg-[#F7F5F0]/95 backdrop-blur-sm">
      {/* Top Archival Dateline Strip */}
      <div className="border-b border-[#DDD8CE] bg-[#EFECE4]/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] text-[#52504B] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 font-mono-num uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#121316]">
              <span className="size-1.5 rounded-full bg-[#C8281E]" />
              Public Evidence Edition
            </span>
            <span className="hidden sm:inline text-[#DDD8CE]">|</span>
            <span className="hidden sm:inline">32.8M Subscribers</span>
            <span className="hidden md:inline text-[#DDD8CE]">|</span>
            <span className="hidden md:inline">125 Open Source PDFs</span>
            <span className="hidden lg:inline text-[#DDD8CE]">|</span>
            <span className="hidden lg:inline">14 Published Corrections</span>
          </div>
          <div className="flex items-center gap-4 font-mono-num uppercase tracking-wider">
            <a
              href={EXTERNAL_LINKS.youtubeMain}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#121316] transition-colors"
            >
              YouTube
            </a>
            <a
              href={EXTERNAL_LINKS.x}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#121316] transition-colors"
            >
              X
            </a>
            <a
              href={EXTERNAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline hover:text-[#121316] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Main Masthead Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            onNavigate("/");
            setMobileOpen(false);
          }}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <img
            src="/assets/profile-logo.png"
            alt="Dhruv Rathee"
            className="size-9 rounded-full border border-[#121316]/15 object-cover"
          />
          <div className="flex flex-col">
            <span className="font-editorial text-xl font-semibold leading-none tracking-tight text-[#121316] sm:text-2xl">
              Dhruv <span className="italic font-normal">Rathee</span>
            </span>
            <span className="font-mono-num text-[10px] uppercase tracking-[0.14em] text-[#52504B] mt-0.5">
              Explainers &amp; Source Archive
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate(item.path)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active ? "text-[#121316]" : "text-[#52504B] hover:text-[#121316]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-[15px] h-[2px] bg-[#C8281E]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleCompare}
            aria-pressed={compareOpen}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              compareOpen
                ? "border-[#C8281E] bg-[#C8281E] text-white"
                : "border-[#121316]/25 bg-white text-[#121316] hover:border-[#C8281E] hover:text-[#C8281E]"
            }`}
            title="Compare original site vs. redesign"
          >
            <SplitIcon className="size-3.5 shrink-0" />
            <span className="hidden sm:inline">Before / After</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded border border-[#DDD8CE] bg-white px-2.5 py-1.5 text-xs font-medium text-[#52504B] hover:border-[#121316] hover:text-[#121316] transition-colors cursor-pointer"
            aria-label="Search archive"
          >
            <Search className="size-3.5" />
            <span className="hidden xl:inline">Search 124 dossiers</span>
            <kbd className="hidden xl:inline rounded bg-[#EFECE4] px-1.5 py-0.5 font-mono-num text-[10px] text-[#52504B]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate("/academy");
              setMobileOpen(false);
            }}
            className={`hidden sm:inline-flex items-center gap-1 rounded px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              currentPath.startsWith("/academy")
                ? "bg-[#C8281E] text-white"
                : "bg-[#121316] text-[#F7F5F0] hover:bg-[#C8281E]"
            }`}
          >
            Academy
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden items-center justify-center rounded border border-[#DDD8CE] bg-white p-2 text-[#121316]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDD8CE] bg-[#F7F5F0] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  onNavigate(item.path);
                  setMobileOpen(false);
                }}
                className={`rounded px-3 py-2.5 text-left text-sm font-semibold ${
                  isActive(item.path)
                    ? "bg-[#EFECE4] text-[#C8281E]"
                    : "text-[#121316] hover:bg-[#EFECE4]/60"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                onNavigate("/academy");
                setMobileOpen(false);
              }}
              className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded px-4 py-2.5 text-sm font-semibold ${
                currentPath.startsWith("/academy")
                  ? "bg-[#C8281E] text-white"
                  : "bg-[#121316] text-[#F7F5F0]"
              }`}
            >
              Dhruv Rathee Academy
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onToggleCompare();
              }}
              className="mt-1.5 inline-flex items-center justify-center gap-1.5 rounded border border-[#121316]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#121316]"
            >
              <SplitIcon className="size-4 text-[#C8281E]" />
              Compare Before / After
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
