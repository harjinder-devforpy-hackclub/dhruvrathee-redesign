import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  Play,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { api, EXTERNAL_LINKS } from "../lib/api";
import type { CorrectionItem, VideoItem } from "../lib/types";

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSelectVideo: (num: number) => void;
}

const PRESS_LOGOS = [
  { name: "TIME", src: "/assets/img/logos/press-time.svg", heightClass: "h-5" },
  { name: "BBC", src: "/assets/img/logos/press-bbc.svg", heightClass: "h-5" },
  { name: "Deutsche Welle", src: "/assets/img/logos/press-dw.svg", heightClass: "h-6" },
  { name: "France 24", src: "/assets/img/logos/press-france24.svg", heightClass: "h-7" },
  { name: "Netflix", src: "/assets/img/logos/press-netflix.svg", heightClass: "h-5" },
  { name: "Frontline", src: "/assets/img/logos/press-frontline.svg", heightClass: "h-6" },
  { name: "Al Jazeera", src: "/assets/img/logos/press-aljazeera.svg", heightClass: "h-7" },
  { name: "The Wire", src: "/assets/img/logos/press-thewire.svg", heightClass: "h-6" },
  { name: "Brut", src: "/assets/img/logos/press-brut.svg", heightClass: "h-5" },
];

const RECOGNITIONS = [
  {
    year: "2025",
    org: "The Hollywood Reporter India",
    title: "Creator A-List — Ranked #4",
    detail: "Named among the 50 most influential digital creators in India.",
  },
  {
    year: "2024",
    org: "India Today",
    title: "#1 on the Power List",
    detail: "Ranked number one ahead of every other name on India Today's annual influence list.",
  },
  {
    year: "2023",
    org: "TIME Magazine",
    title: "Next Generation Leaders",
    detail: "Named to TIME's global list of leaders shaping what comes next.",
  },
  {
    year: "2023",
    org: "YouTube",
    title: "Diamond Play Button",
    detail: "Awarded for crossing 10 million subscribers on the main channel.",
  },
];

const PRINCIPLES = [
  {
    title: "Rationalism",
    body: "Evidence first, belief second. A claim that cannot survive a hard question does not deserve to be repeated.",
  },
  {
    title: "Democratic Socialism",
    body: "A country is judged by how it treats the people with the least: public healthcare, public education, and work with dignity.",
  },
  {
    title: "Secularism",
    body: "The state has no religion. Everyone's faith is their own, and no one's faith gets to decide another person's rights.",
  },
  {
    title: "Environmentalism",
    body: "Clean air, clean water, and a livable climate are not luxuries to be traded away for one more quarter of growth.",
  },
  {
    title: "Progressivism",
    body: "A tradition is worth keeping when it holds up to scrutiny. The rest we are allowed to outgrow, and usually should.",
  },
  {
    title: "Liberty & Inclusivity",
    body: "The freedom to speak, to dissent, to love, and to belong — extended to everybody, or it was never freedom to begin with.",
  },
];

const EARLIER_WORK = [
  {
    org: "Deutsche Welle",
    logo: "/assets/img/logos/press-dw.svg",
    title: "DW Travel Series",
    desc: "A discovery tour through Germany and across Europe.",
    url: EXTERNAL_LINKS.ytSearch("dw travel dhruv rathee"),
    cta: "Watch",
  },
  {
    org: "Netflix",
    logo: "/assets/img/logos/press-netflix.svg",
    title: "Decode with Dhruv · 2020",
    desc: "Deep dives into pop culture and issues inside major films and series.",
    url: EXTERNAL_LINKS.ytSearch("decode with dhruv netflix"),
    cta: "Watch",
  },
  {
    org: "NDTV",
    logo: "/assets/img/logos/press-ndtv.svg",
    title: "Election Analysis · 2019",
    desc: "Data-backed analysis of the 2019 Indian general elections.",
    url: EXTERNAL_LINKS.ytSearch("ndtv dhruv rathee election"),
    cta: "Watch",
  },
  {
    org: "BBC",
    logo: "/assets/img/logos/press-bbc.svg",
    title: "River Stories · 2019",
    desc: "BBC Hindi series travelling the Ganga belt on caste, politics, and development.",
    url: EXTERNAL_LINKS.ytSearch("bbc hindi dhruv rathee"),
    cta: "Watch",
  },
  {
    org: "Brut.",
    logo: "/assets/img/logos/press-brut.svg",
    title: "Voting Systems · 2019",
    desc: "Examining how India elects its government compared with democracies worldwide.",
    url: EXTERNAL_LINKS.ytSearch("brut dhruv rathee voting"),
    cta: "Watch",
  },
  {
    org: "Spotify",
    logo: "/assets/img/logos/press-spotify.svg",
    title: "Maha Bharat Podcast",
    desc: "A Spotify Original on how India's institutions and public systems actually work.",
    url: EXTERNAL_LINKS.spotify,
    cta: "Listen",
  },
];

export function HomePage({ onNavigate, onSelectVideo }: HomePageProps) {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [corrections, setCorrections] = useState<CorrectionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([api.videos({ limit: 6 }), api.corrections()])
      .then(([vRes, cRes]) => {
        if (!mounted) return;
        setVideos(vRes.items);
        setCorrections(cRes.items.slice(0, 4));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const leadVideo = videos[0];
  const secondaryVideos = videos.slice(1, 6);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* HERO: Broadsheet Lead Edition */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-[#121316]/15 bg-white px-3 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#121316]">
              <span className="size-1.5 rounded-full bg-[#C8281E]" />
              {leadVideo ? `Latest Issue #${leadVideo.number}` : "Investigative Archive"}
            </div>

            <h1 className="mt-5 font-editorial text-4xl font-semibold leading-[1.04] tracking-tight text-[#121316] sm:text-6xl lg:text-[62px]">
              Explainers that <span className="italic font-normal text-[#C8281E]">inspire.</span> Backed by public proof.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52504B] sm:text-lg">
              Deeply researched videos on politics, history, geopolitics, and science — simplified
              without dumbing down. Every research document is published openly, and every mistake is
              logged with a timestamp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("/videos")}
                className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16] transition-colors cursor-pointer"
              >
                <FileText className="size-4" />
                Explore 124 Sourced Dossiers
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/quiz")}
                className="inline-flex items-center gap-2 rounded border border-[#121316] bg-white px-5 py-3 text-sm font-semibold text-[#121316] hover:bg-[#121316] hover:text-white transition-colors cursor-pointer"
              >
                <HelpCircle className="size-4" />
                Take the 1,370-Question Quiz
              </button>
            </div>

            {/* Verified Impact Ledger (fixes the broken '0' counters on the old site) */}
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#DDD8CE] pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Main Channel
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#121316]">32.8M+</dd>
              </div>
              <div>
                <dt className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Total Views
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#121316]">6B+</dd>
              </div>
              <div>
                <dt className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Source PDFs
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#156A43]">125</dd>
              </div>
              <div>
                <dt className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Public Corrections
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#C8281E]">14</dd>
              </div>
            </dl>
          </div>

          {/* Right Framed Editorial Portrait */}
          <div className="lg:col-span-5 animate-fade-up-delay-1">
            <figure className="editorial-card group overflow-hidden rounded border border-[#121316]/15 bg-white p-3 shadow-sm">
              <div className="aspect-square overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dhruv-portrait.webp"
                  alt="Dhruv Rathee editorial portrait"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 border-t border-[#DDD8CE] pt-2.5 px-1">
                <p className="font-mono-num text-[10px] uppercase tracking-widest text-[#C8281E] font-semibold">
                  India Today #1 Power List · TIME Next Gen Leader
                </p>
                <p className="font-editorial italic text-sm text-[#121316] mt-0.5">
                  "Every claim is checkable. Every source is public."
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Press Recognition Strip (Static clean editorial grid — authentic brand marks) */}
        <div className="mt-12 border-y border-[#DDD8CE] py-5 animate-fade-up-delay-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B] shrink-0">
              Work Featured On
            </span>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              {PRESS_LOGOS.map((p) => (
                <img
                  key={p.name}
                  src={p.src}
                  alt={p.name}
                  className={`${p.heightClass} w-auto max-w-[120px] object-contain opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-200`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THE INVESTIGATIVE DESK: Latest Numbered Dossiers */}
      <section className="py-10">
        <div className="broadsheet-rule mb-6" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              The Investigative Desk
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
              Latest video dossiers &amp; primary sources
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/videos")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121316] hover:text-[#C8281E] cursor-pointer"
          >
            View all 124 dossiers <ArrowRight className="size-4" />
          </button>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-80 rounded bg-[#EFECE4] animate-pulse lg:col-span-7" />
            <div className="h-80 rounded bg-[#EFECE4] animate-pulse lg:col-span-5" />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Lead Dossier */}
            {leadVideo && (
              <article className="editorial-card lg:col-span-7 flex flex-col justify-between rounded border border-[#DDD8CE] bg-white overflow-hidden">
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectVideo(leadVideo.number)}
                    className="group relative block w-full aspect-video overflow-hidden bg-[#121316] cursor-pointer"
                  >
                    <img
                      src={leadVideo.thumbnail}
                      alt={leadVideo.title}
                      className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <span className="absolute left-3 top-3 bg-[#C8281E] px-2.5 py-1 font-mono-num text-xs font-bold text-white">
                      ISSUE #{leadVideo.number}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/25 transition-colors">
                      <span className="inline-flex size-14 items-center justify-center rounded-full bg-white/95 text-[#121316] shadow-lg">
                        <Play className="size-6 fill-current ml-0.5" />
                      </span>
                    </span>
                  </button>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                      <span>{leadVideo.category}</span>
                      {leadVideo.pdf && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 text-[#156A43] font-semibold">
                            <CheckCircle2 className="size-3.5" /> Sources PDF Verified
                          </span>
                        </>
                      )}
                      {leadVideo.quizCount > 0 && (
                        <>
                          <span>·</span>
                          <span>{leadVideo.quizCount} Quiz Questions</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-editorial text-2xl font-semibold leading-snug text-[#121316] sm:text-3xl">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(leadVideo.number)}
                        className="text-left hover:text-[#C8281E] transition-colors cursor-pointer"
                      >
                        {leadVideo.title}
                      </button>
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 border-t border-[#DDD8CE] bg-[#F7F5F0]/60 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(leadVideo.number)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#121316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C8281E] transition-colors cursor-pointer"
                  >
                    Open Full Dossier <ArrowRight className="size-3.5" />
                  </button>
                  {leadVideo.pdfUrl && (
                    <a
                      href={leadVideo.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-[#DDD8CE] bg-white px-3.5 py-2 text-xs font-semibold text-[#121316] hover:border-[#121316]"
                    >
                      <FileText className="size-3.5 text-[#156A43]" /> Sources PDF
                    </a>
                  )}
                  <a
                    href={leadVideo.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#52504B] hover:text-[#121316] ml-auto"
                  >
                    Watch on YouTube <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </article>
            )}

            {/* Right Column: Numbered Dossier Dispatch List */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#DDD8CE] border-y border-[#DDD8CE]">
              {secondaryVideos.map((v) => (
                <article key={v.number} className="py-4 first:pt-2 last:pb-2">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(v.number)}
                    className="group flex w-full items-start gap-4 text-left cursor-pointer"
                  >
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="h-16 w-28 shrink-0 rounded-xs border border-[#DDD8CE] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 font-mono-num text-[11px]">
                        <span className="font-bold text-[#C8281E]">#{v.number}</span>
                        <span className="uppercase tracking-wider text-[#52504B]">{v.category}</span>
                        {v.pdf && <span className="text-[#156A43] font-medium">PDF</span>}
                        {v.quizCount > 0 && <span className="text-[#52504B]">{v.quizCount}Q</span>}
                      </div>
                      <h3 className="mt-1 font-editorial text-lg font-medium leading-snug text-[#121316] group-hover:text-[#C8281E] transition-colors line-clamp-2">
                        {v.title}
                      </h3>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SIGNATURE ELEMENT: PUBLIC CORRECTIONS LEDGER */}
      <section className="py-10">
        <div className="rounded border border-[#121316]/15 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[#DDD8CE] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-widest text-[#156A43]">
                <ShieldCheck className="size-4" />
                Accountability Ledger
              </div>
              <h2 className="mt-1 font-editorial text-2xl font-semibold sm:text-3xl">
                Every error corrected in the open.
              </h2>
              <p className="mt-1 text-sm text-[#52504B]">
                When a fact, citation, or spoken detail is wrong, it is logged here with the exact
                timestamp instead of quietly deleted.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/videos?tab=corrections")}
              className="inline-flex items-center gap-1.5 rounded border border-[#121316] px-4 py-2 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              Read all 14 corrections <ArrowRight className="size-3.5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {corrections.map((c, idx) => (
              <div
                key={`${c.number}-${idx}`}
                className="flex flex-col justify-between rounded-xs border border-[#DDD8CE] bg-[#F7F5F0]/60 p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num text-xs">
                    <span className="font-bold text-[#C8281E]">
                      ISSUE #{c.number} · @{c.timestamp}
                    </span>
                    <span className="rounded bg-[#EFECE4] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#52504B]">
                      {c.type}
                    </span>
                  </div>
                  <p className="mt-2 font-editorial text-base font-semibold text-[#121316]">
                    {c.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52504B]">{c.description}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#DDD8CE]/70 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(c.number)}
                    className="font-semibold text-[#121316] hover:text-[#C8281E] cursor-pointer"
                  >
                    Open Issue #{c.number} Dossier →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO AM I & RECOGNITIONS */}
      <section id="who" className="py-12">
        <div className="broadsheet-rule mb-6" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Biography
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">Who am I</h2>
            <p className="mt-4 text-base leading-relaxed text-[#52504B]">
              Born in Haryana, graduated in Germany. My background is in mechanical engineering,
              followed by a master's in renewable energy at the Karlsruhe Institute of Technology,
              and a second bachelor's in Economics and Political Science.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#52504B]">
              My passion lies in teaching, filmmaking, travel, and environmental issues — translating
              dense public policy, history, and science into stories anyone can verify.
            </p>

            {/* Editorial Recognition Table */}
            <div className="mt-8 border-t border-[#121316]">
              <h3 className="py-3 font-mono-num text-xs font-semibold uppercase tracking-widest text-[#52504B]">
                Selected Recognitions
              </h3>
              <div className="divide-y divide-[#DDD8CE]">
                {RECOGNITIONS.map((r) => (
                  <div key={r.title} className="py-3 grid grid-cols-12 gap-3">
                    <span className="col-span-2 font-mono-num text-xs font-bold text-[#C8281E]">
                      {r.year}
                    </span>
                    <div className="col-span-10">
                      <p className="text-sm font-semibold text-[#121316]">
                        {r.org} — {r.title}
                      </p>
                      <p className="text-xs text-[#52504B] mt-0.5">{r.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3 items-start self-start">
            <figure className="editorial-card group overflow-hidden rounded border border-[#DDD8CE] bg-white p-2">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dr-studio.webp"
                  alt="Dhruv Rathee in studio"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="px-1.5 pt-2 font-mono-num text-[11px] text-[#52504B]">
                Studio &amp; research desk
              </figcaption>
            </figure>
            <figure className="editorial-card group overflow-hidden rounded border border-[#DDD8CE] bg-white p-2">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dr-salzburg.webp"
                  alt="Bangkok travel vlog"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="px-1.5 pt-2 font-mono-num text-[11px] text-[#52504B]">
                Bangkok, Thailand
              </figcaption>
            </figure>
            <figure className="editorial-card group overflow-hidden rounded border border-[#DDD8CE] bg-white p-2">
              <div className="aspect-[3/4] overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dr-bangkok.webp"
                  alt="Salzburg travel vlog"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="px-1.5 pt-2 font-mono-num text-[11px] text-[#52504B]">
                Salzburg, Austria
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* EDITORIAL CHARTER (Six Principles — pure typography, zero 01/02/03 boxed slop) */}
      <section className="py-12">
        <div className="border-t-2 border-[#121316] pt-8">
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Editorial Charter
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">
              What I believe in
            </h2>
            <p className="mt-2 text-sm text-[#52504B]">
              Speaking truth to power through rationalism, scientific temper, democratic socialism,
              and critical thinking.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[#DDD8CE] pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-l-2 border-[#C8281E]/35 pl-4">
                <h3 className="font-editorial text-xl font-semibold text-[#121316]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52504B]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE PLACES I SHOW UP + ACADEMY SPOTLIGHT */}
      <section id="work" className="py-12">
        <div className="broadsheet-rule mb-6" />
        <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
          Three Places I Show Up
        </p>
        <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">
          Two YouTube channels and a school.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              tag: "YouTube · Main",
              name: "Dhruv Rathee",
              desc: "Current affairs, politics, history, and science. Deeply researched explainers that make complex issues clear.",
              href: EXTERNAL_LINKS.youtubeMain,
              internal: false,
              cta: "Open Main Channel",
            },
            {
              tag: "YouTube · Vlogs",
              name: "Dhruv Rathee Vlogs",
              desc: "Travel and lifestyle vlogs with Dhruv and Juli — exploring countries, cultures, and stories on the ground.",
              href: EXTERNAL_LINKS.youtubeVlogs,
              internal: false,
              cta: "Open Vlogs Channel",
            },
            {
              tag: "Courses · Hindi from Zero",
              name: "Dhruv Rathee Academy",
              desc: "Practical real-world skills: AI Masterclass, Master ChatGPT, YouTube Blueprint, and Time Management.",
              href: "/academy",
              internal: true,
              cta: "Visit the Academy",
            },
          ].map((ch) =>
            ch.internal ? (
              <button
                key={ch.name}
                type="button"
                onClick={() => onNavigate(ch.href)}
                className="editorial-card group flex flex-col justify-between rounded border border-[#DDD8CE] bg-white p-6 text-left cursor-pointer"
              >
                <div>
                  <span className="font-mono-num text-[11px] uppercase tracking-widest text-[#C8281E] font-semibold">
                    {ch.tag}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#121316]">
                    {ch.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">{ch.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#121316] group-hover:text-[#C8281E]">
                  {ch.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ) : (
              <a
                key={ch.name}
                href={ch.href}
                target="_blank"
                rel="noreferrer"
                className="editorial-card group flex flex-col justify-between rounded border border-[#DDD8CE] bg-white p-6"
              >
                <div>
                  <span className="font-mono-num text-[11px] uppercase tracking-widest text-[#C8281E] font-semibold">
                    {ch.tag}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#121316]">
                    {ch.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52504B]">{ch.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#121316] group-hover:text-[#C8281E]">
                  {ch.cta} <ArrowUpRight className="size-4" />
                </span>
              </a>
            )
          )}
        </div>

        {/* Academy Feature Band */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded border border-[#121316]/15 bg-[#121316] p-6 text-[#F7F5F0] sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-num text-xs uppercase tracking-widest text-[#F5A89B]">
              <BookOpen className="size-4" />
              Dhruv Rathee Academy · 10,000+ Learners
            </div>
            <h3 className="mt-2 font-editorial text-3xl font-semibold leading-tight">
              Learn what school doesn't teach you.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F5F0]/75 max-w-xl">
              Live classes once a month plus an on-demand library you can start any evening — taught
              in Hindi with English subtitles.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 font-mono-num text-xs">
              {["AI Masterclass", "Master ChatGPT", "YouTube Blueprint", "Time Management"].map(
                (course) => (
                  <span
                    key={course}
                    className="rounded border border-white/20 bg-white/10 px-3 py-1 text-white"
                  >
                    {course}
                  </span>
                )
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("/academy")}
              className="mt-6 inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E0342A] transition-colors cursor-pointer"
            >
              Explore Academy Courses <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/assets/img/dhruv-ai.webp"
              alt="Dhruv Rathee AI Masterclass"
              className="h-auto w-full rounded border border-white/15"
            />
          </div>
        </div>
      </section>

      {/* HOW I WORK (Original #about section — restored & elevated) */}
      <section id="about" className="py-12 border-t-2 border-[#121316]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Standards &amp; Editorial Policy
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">
              How I work
            </h2>
            <figure className="editorial-card group mt-6 overflow-hidden rounded border border-[#DDD8CE] bg-white p-2">
              <div className="aspect-[3/2] overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dr-autumn.webp"
                  alt="Dhruv Rathee outdoors"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-2 pt-2 font-mono-num text-[11px] text-[#52504B]">
                Independent, family-safe, and never sponsored by political parties.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            <div className="editorial-card rounded border border-[#DDD8CE] bg-white p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#121316]">The videos</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                My expertise is creating informative and educational content that gives objective,
                concise, and simplified explanations of complex issues. I believe in speaking truth
                to power, and in promoting democracy, freedom, rationalism, and critical thinking
                through my videos.
              </p>
            </div>

            <div className="editorial-card rounded border border-[#DDD8CE] bg-white p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#121316]">
                Content and promotions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                All my content is suitable for family viewing, free from abusive language, adult
                jokes, and extreme violence. Nothing that harms human health, ecology, or social
                wellbeing: no alcohol, tobacco, or gambling. And no paid promotions for political
                parties, ever.
              </p>
            </div>

            <div className="editorial-card rounded border border-[#DDD8CE] bg-white p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#121316]">
                Getting in touch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52504B]">
                Keep messages precise and short. Emails with large attachments, tracker links, or
                inappropriate text are set for automated deletion. I cannot respond to every
                personal problem, but video topic suggestions are always welcome and kept in mind.
              </p>
              <a
                href="mailto:contact@dhruvrathee.com"
                className="mt-3 inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold text-[#C8281E] underline underline-offset-4 hover:text-[#121316]"
              >
                contact@dhruvrathee.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EARLIER WORK + MOBILE APP + WORK WITH ME */}
      <section id="earlier" className="py-10">
        <div className="flex items-end justify-between border-b border-[#DDD8CE] pb-4">
          <div>
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#52504B]">
              Collaborations
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold">Earlier work</h2>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EARLIER_WORK.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="editorial-card group flex flex-col justify-between rounded border border-[#DDD8CE] bg-white p-5"
            >
              <div>
                <div className="flex h-7 items-center">
                  <img
                    src={item.logo}
                    alt={item.org}
                    className="max-h-6 w-auto max-w-[130px] object-contain"
                  />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-[#121316] group-hover:text-[#C8281E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#52504B]">{item.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#121316]">
                {item.cta} <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          ))}
        </div>

        {/* Bottom Split: Mobile App + Work With Me */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded border border-[#DDD8CE] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-widest text-[#52504B]">
                <Smartphone className="size-4" /> Mobile App
              </div>
              <h3 className="mt-2 font-editorial text-2xl font-semibold">
                Everything in one place, on your phone.
              </h3>
              <p className="mt-2 text-sm text-[#52504B]">
                Watch videos, read source updates, and stay notified on iOS and Android.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={EXTERNAL_LINKS.appStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#121316] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#C8281E]"
              >
                App Store <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={EXTERNAL_LINKS.playStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#121316] px-4 py-2.5 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white"
              >
                Google Play <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded border border-[#121316] bg-[#EFECE4] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
                Careers &amp; Ethical Sponsorships
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-semibold">
                Join the team, or partner with a brand.
              </h3>
              <p className="mt-2 text-sm text-[#52504B]">
                Editors, researchers, animators, and writers can apply directly. Brands that meet
                our strict no-gambling, no-tobacco, no-political-ad standards can pitch a campaign.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate("/work-with-me?tab=careers")}
                className="inline-flex items-center gap-1.5 rounded bg-[#C8281E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#A61E16] cursor-pointer"
              >
                Apply to Join Team <ArrowRight className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/work-with-me?tab=sponsor")}
                className="inline-flex items-center gap-1.5 rounded border border-[#121316] bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white cursor-pointer"
              >
                Pitch a Sponsorship
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
