import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { api, EXTERNAL_LINKS } from "../lib/api";

function ChevronDownIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

interface AcademyPageProps {
  onNavigate: (path: string) => void;
}

type CategoryKey = "all" | "ai" | "content" | "productivity" | "bundle";

interface CourseModule {
  code: string;
  title: string;
  lessons: string[];
}

interface CourseItem {
  id: string;
  category: Exclude<CategoryKey, "all">;
  badge: string;
  title: string;
  subtitle: string;
  duration: string;
  structure: string;
  language: string;
  highlight: string;
  enrollUrl: string;
  outcomes: string[];
  modules: CourseModule[];
}

const COURSES: CourseItem[] = [
  {
    id: "master-chatgpt",
    category: "ai",
    badge: "AI & Prompt Engineering · Updated 2025",
    title: "Master ChatGPT: Transform Your Life With AI Chatbots",
    subtitle:
      "Practical step-by-step AI workflows for students, professionals, and business owners — updated with multi-modal tools, Chain-of-Thought reasoning models, and Deep Research.",
    duration: "10.5 Hours",
    structure: "9 Chapters",
    language: "Hindi (English Subtitles)",
    highlight: "Includes 2+ hours of July 2025 updates covering Deep Research & reasoning models",
    enrollUrl: "https://academy.dhruvrathee.com/chatgpt",
    outcomes: [
      "Master prompt engineering, tokens, temperature, and structured workflows",
      "Use ChatGPT for exam prep, math/science queries, and studying abroad",
      "Build personal routines for diet, travel, writing, and career growth",
      "Deploy AI for business research, marketing, customer feedback, and custom GPTs",
    ],
    modules: [
      {
        code: "CH 01",
        title: "Introduction to Artificial Intelligence",
        lessons: [
          "What Is AI and Machine Learning? (06:19)",
          "Understanding AI Chatbots (07:23)",
          "What Makes ChatGPT Special? (02:28)",
          "The RLHF Method Explained (07:13)",
        ],
      },
      {
        code: "CH 02",
        title: "Chatbots & Prompt Engineering",
        lessons: [
          "What Is Prompt Engineering? (04:52)",
          "Understanding Tokens (09:23)",
          "Temperature & Other Parameters (13:34)",
          "Toolkit for Best Results (09:08)",
        ],
      },
      {
        code: "CH 03–04",
        title: "Education & Personal Life Systems",
        lessons: [
          "Studying for Exams (24:33) & Maths/Science Queries (11:32)",
          "Studying Abroad (08:15) & Career Counseling (07:02)",
          "Food & Diet Planning (17:57), Fitness (10:25) & Travel (11:27)",
        ],
      },
      {
        code: "CH 05–06",
        title: "Business Workflows & LLM Limitations",
        lessons: [
          "Your AI Business Coach (11:43) & Market Research (11:25)",
          "Jobs & Interview Preparation (09:18)",
          "Limitations & Biases of LLMs (12:08)",
        ],
      },
      {
        code: "CH 07–09",
        title: "Multi-Modal AI, Deep Research & Reasoning Models (2025)",
        lessons: [
          "1Billion Summit Dubai Workshop (56:33)",
          "Vision, Voice, Advanced Data Analytics (29:17) & Custom GPTs (17:58)",
          "Chain-of-Thought & Tree-of-Thought Reasoning (25:53)",
          "Deep Dive into Deep Research Tools (28:58)",
        ],
      },
    ],
  },
  {
    id: "youtube-blueprint",
    category: "content",
    badge: "Content Creation · Flagship",
    title: "The YouTube Blueprint: Make Content Creation Your Career",
    subtitle:
      "A complete production manual built on 10+ years of publishing — from picking a defensible niche and writing tight hooks to smartphone filming, editing, and monetization.",
    duration: "7.5 Hours",
    structure: "7 Modules",
    language: "Hindi (English Subtitles)",
    highlight: "Includes 20 curated niche ideas + full 34-minute vlog edit walkthrough",
    enrollUrl: "https://academy.dhruvrathee.com/youtube",
    outcomes: [
      "Identify a standout niche and research high-retention topics",
      "Write hooks and scripts using Dhruv's narrative structure",
      "Film clean video & audio on a smartphone or camera and edit efficiently",
      "Understand AdSense CPMs, sponsorships, affiliate revenue, and handling trolls",
    ],
    modules: [
      {
        code: "MOD 01–02",
        title: "Starting Out & Crafting Your Unique Voice",
        lessons: [
          "Should You Quit Your Job? (04:28) & Harsh Truths of Social Media (08:51)",
          "Finding Your Niche (03:27) & Researching Topics (10:01)",
          "Making the Hook (19:10) & The Secret of Scripting (16:24)",
        ],
      },
      {
        code: "MOD 03–04",
        title: "Filmmaking, Lighting, Audio & Editing",
        lessons: [
          "Dynamic of Shooting Videos (18:37) & Filming Basics (16:04)",
          "Mastering Lighting (17:15) & Perfecting Audio (15:05)",
          "Free vs Paid Editing Software (11:12) & Editor's Secret Guide (15:35)",
          "Edit With Me: Full Vlog Walkthrough (34:23)",
        ],
      },
      {
        code: "MOD 05–07",
        title: "Distribution, Monetization & Road to 1M",
        lessons: [
          "Choosing Platforms (18:23) & The cRE Growth Formula (24:06)",
          "Understanding AdSense & CPM Rates (22:13) & Brand Deals (12:56)",
          "Two Pillars of Growth (12:23) & Dealing with Negativity (18:20)",
        ],
      },
    ],
  },
  {
    id: "time-management",
    category: "productivity",
    badge: "Productivity · Anti-Hustle System",
    title: "Master Time Management: How to Do a Million Things All At Once",
    subtitle:
      "A practical, non-toxic system to audit your 24 hours, eliminate procrastination, and maximize output without burnout or 5 a.m. hustle gimmicks.",
    duration: "2.5 Hours",
    structure: "4 Modules + 4 Worksheets",
    language: "Hindi (English Subtitles)",
    highlight: "Includes 17 pages of structured homework worksheets + 38 mins of Bonus Q&A",
    enrollUrl: "https://academy.dhruvrathee.com/",
    outcomes: [
      "Audit where your 24 hours actually go with printable worksheets",
      "Apply the Rule of the One and environmental design for deep focus",
      "Break social media distraction loops and relearn productive boredom",
      "Build sustainable deadlines without toxic burnout culture",
    ],
    modules: [
      {
        code: "MOD 01",
        title: "Building Your Dream Life",
        lessons: [
          "What Makes You Happy? (18:19)",
          "Balancing Your Life (08:02) & The Ultimate Dream (11:03)",
          "Goal Creation (05:00) + 9-page Worksheet 1",
        ],
      },
      {
        code: "MOD 02",
        title: "The Illusion of Time",
        lessons: [
          "The 24 Hours That Define You (12:04)",
          "Saving Time vs Wasting Time (05:32) & Don't Swim Against The Flow (06:25)",
          "6-page Time Audit Worksheet 2",
        ],
      },
      {
        code: "MOD 03–04",
        title: "10x Output & Ending Procrastination",
        lessons: [
          "Why You Always Need a Deadline (05:39) & Rule of the One (11:25)",
          "The Social Media Monster (07:59) & Golden Currency of Attention (04:49)",
          "Learn to Be Bored (04:22) + Bonus Interviews Part 1 & 2 (38:50)",
        ],
      },
    ],
  },
  {
    id: "ai-bootcamp",
    category: "ai",
    badge: "Live Bootcamp · Hinglish",
    title: "Making Apps & Games with AI — Live Bootcamp",
    subtitle:
      "A hands-on 3.5-hour live build session with Dhruv Rathee and IIT Bombay alumni. Ship two playable games and an AI productivity app from scratch — no prior coding degree required.",
    duration: "3.5 Hours Live",
    structure: "3 Shipped Projects + Verified Badge",
    language: "Hinglish",
    highlight: "Includes starter AI credits for GPT, Claude, Gemini & Llama + builder stack",
    enrollUrl: "https://academy.dhruvrathee.com/aibootcamp",
    outcomes: [
      "Build two playable games of increasing difficulty from scratch",
      "Ship an AI productivity extension that summarizes pages & answers queries",
      "Hands-on with VS Code, Python, Lovable, Cursor, and Mesh API",
      "Earn a verified builder badge tied to the project you actually ship",
    ],
    modules: [
      {
        code: "BUILD 01",
        title: "Live Kickoff & The Modern AI Builder Stack",
        lessons: [
          "VS Code, Python, Cursor, Lovable & Mesh API setup",
          "Working with GPT, Claude, Gemini & Llama using starter credits",
        ],
      },
      {
        code: "BUILD 02",
        title: "Ship Two Playable Games",
        lessons: [
          "Core game loops, interactive graphics & difficulty tuning",
          "Debugging and publishing live in the browser",
        ],
      },
      {
        code: "BUILD 03",
        title: "AI Productivity App & Hackathon Q&A",
        lessons: [
          "Building an AI page-summarizer & Q&A extension",
          "Live Q&A led by Dhruv Rathee + verified builder badge",
        ],
      },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      "A much needed break from toxic productivity culture. The work-life balance and pillars of happiness framework was genuinely practical.",
    author: "Prithu H.",
    course: "Time Management",
  },
  {
    quote:
      "Chapter 6 on monetization and CPMs was super clear. I launched my own YouTube channel and started filming my first video right after.",
    author: "Aniket D.",
    course: "YouTube Blueprint",
  },
  {
    quote:
      "As a NEET aspirant it helped my daily study workflow, and I also used the business chapters to help my father with his work.",
    author: "Ravi J.",
    course: "Master ChatGPT",
  },
  {
    quote:
      "Short, structured, and straight to the point. I knew some concepts in theory, but the worksheets actually made me apply them.",
    author: "Krishnapreet S.",
    course: "Time Management",
  },
];

export function AcademyPage({ onNavigate }: AcademyPageProps) {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [openSyllabus, setOpenSyllabus] = useState<Record<string, boolean>>({
    "master-chatgpt": true,
  });
  const [waitlistCourse, setWaitlistCourse] = useState<string>("3-in-1 Course Bundle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const visibleCourses =
    category === "all" || category === "bundle"
      ? COURSES
      : COURSES.filter((c) => c.category === category);

  const toggleSyllabus = (id: string) => {
    setOpenSyllabus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedMsg(null);
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your name and email address.");
      return;
    }
    setSubmitting(true);
    try {
      await api.submitForm({
        type: "academy",
        name: name.trim(),
        email: email.trim(),
        course: waitlistCourse,
        message:
          goal.trim() ||
          `Requesting syllabus details and enrollment updates for ${waitlistCourse}.`,
      });
      setSubmittedMsg(
        `Registered for ${waitlistCourse}. Check your inbox or proceed directly to official enrollment below.`
      );
      setName("");
      setEmail("");
      setGoal("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Masthead Hero */}
      <section className="border-b-2 border-[#121316] pt-10 pb-10 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-xs border border-[#DDD8CE] bg-white px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              <BookOpen className="size-3.5" />
              Dhruv Rathee Academy · Redesigned Edition
            </div>
            <h1 className="mt-4 font-editorial text-4xl font-semibold leading-[1.05] tracking-tight text-[#121316] sm:text-5xl lg:text-[3.5rem]">
              Learn what school{" "}
              <span className="italic font-normal text-[#C8281E]">doesn&apos;t teach you.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52504B] sm:text-lg">
              Practical, structured courses on AI, content creation, and time management — built
              with the same research discipline as the main channel. Lifetime on-demand access,
              downloadable worksheets, and completion certificates.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#curriculum"
                className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16] transition-colors"
              >
                Browse 4 Courses &amp; Syllabi <ArrowRight className="size-4" />
              </a>
              <a
                href="#bundle"
                className="inline-flex items-center gap-2 rounded border border-[#121316] bg-white px-5 py-3 text-sm font-semibold text-[#121316] hover:bg-[#EFECE4] transition-colors"
              >
                <BookOpen className="size-4" /> 3-in-1 Course Bundle
              </a>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-4 border-t border-[#DDD8CE] pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono-num text-[10px] uppercase tracking-widest text-[#52504B]">
                  Students Enrolled
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#121316]">10,000+</dd>
              </div>
              <div>
                <dt className="font-mono-num text-[10px] uppercase tracking-widest text-[#52504B]">
                  Student Rating
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#C8281E]">4.8+ ★</dd>
                <span className="font-mono-num text-[10px] text-[#52504B]">600+ Ratings</span>
              </div>
              <div>
                <dt className="font-mono-num text-[10px] uppercase tracking-widest text-[#52504B]">
                  Access Model
                </dt>
                <dd className="mt-1 font-mono-num text-2xl font-bold text-[#156A43]">Lifetime</dd>
              </div>
              <div>
                <dt className="font-mono-num text-[10px] uppercase tracking-widest text-[#52504B]">
                  Language
                </dt>
                <dd className="mt-1 font-mono-num text-xl font-bold text-[#121316]">Hindi + EN</dd>
              </div>
            </dl>
          </div>

          {/* Right Editorial Course Preview Frame */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded border border-[#121316]/15 bg-[#121316] p-3 text-[#F7F5F0] shadow-sm">
              <img
                src="/assets/img/dhruv-ai.webp"
                alt="Dhruv Rathee Academy AI and Creator Courses"
                className="h-auto w-full rounded-xs border border-white/10"
              />
              <figcaption className="mt-3 flex items-center justify-between gap-3 border-t border-white/15 pt-3 px-1">
                <div>
                  <p className="font-mono-num text-[10px] uppercase tracking-widest text-[#E6B800]">
                    Featured Track · 2025 Updated
                  </p>
                  <p className="font-editorial text-base text-white mt-0.5">
                    AI Chatbots, YouTube Blueprint &amp; Productivity
                  </p>
                </div>
                <span className="shrink-0 rounded bg-[#C8281E] px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase text-white">
                  4 Tracks
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Featured In Strip (exact Academy press strip) */}
      <section className="border-b border-[#DDD8CE] py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B] shrink-0">
            Featured In
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {[
              { name: "Deutsche Welle", src: "/assets/img/logos/press-dw.svg", h: "h-6" },
              { name: "Netflix", src: "/assets/img/logos/press-netflix.svg", h: "h-5" },
              { name: "NDTV", src: "/assets/img/logos/press-ndtv.svg", h: "h-5" },
              { name: "BBC", src: "/assets/img/logos/press-bbc.svg", h: "h-5" },
              { name: "Brut", src: "/assets/img/logos/press-brut.svg", h: "h-5" },
              { name: "Spotify", src: "/assets/img/logos/press-spotify.svg", h: "h-6" },
            ].map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className={`${logo.h} w-auto max-w-[120px] object-contain opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Course Catalog & Interactive Syllabi */}
      <section id="curriculum" className="py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Full Course Catalog
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">
              Inspect every chapter before you enroll
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses">
            {(
              [
                { key: "all", label: "All Courses (4)" },
                { key: "ai", label: "AI & Builders" },
                { key: "content", label: "YouTube" },
                { key: "productivity", label: "Productivity" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={category === tab.key}
                onClick={() => setCategory(tab.key)}
                className={`rounded px-3.5 py-2 font-mono-num text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  category === tab.key
                    ? "bg-[#121316] text-white"
                    : "border border-[#DDD8CE] bg-white text-[#52504B] hover:border-[#121316] hover:text-[#121316]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {visibleCourses.map((course) => {
            const expanded = !!openSyllabus[course.id];
            return (
              <article
                key={course.id}
                className="editorial-card overflow-hidden rounded border border-[#DDD8CE] bg-white"
              >
                <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12 lg:p-8">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 font-mono-num text-[11px] uppercase tracking-wider">
                      <span className="rounded-xs bg-[#EFECE4] px-2 py-0.5 font-semibold text-[#C8281E]">
                        {course.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#52504B]">
                        <Clock className="size-3.5" /> {course.duration}
                      </span>
                      <span className="text-[#DDD8CE]">·</span>
                      <span className="text-[#52504B]">{course.structure}</span>
                      <span className="text-[#DDD8CE]">·</span>
                      <span className="text-[#52504B]">{course.language}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#121316] sm:text-3xl">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52504B] sm:text-base">
                      {course.subtitle}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 rounded border border-[#156A43]/25 bg-[#156A43]/5 px-3 py-1.5 text-xs font-medium text-[#156A43]">
                      <Sparkles className="size-3.5 shrink-0" />
                      {course.highlight}
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {course.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-sm text-[#121316]">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#156A43]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-[#DDD8CE] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div className="rounded bg-[#F7F5F0] p-4">
                      <p className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[#52504B]">
                        Included in this track
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[#121316]">
                        <li className="flex items-center gap-2">
                          <Play className="size-3.5 text-[#C8281E]" /> {course.duration} HD lessons
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck className="size-3.5 text-[#C8281E]" /> {course.structure}
                        </li>
                        <li className="flex items-center gap-2">
                          <Award className="size-3.5 text-[#C8281E]" /> Completion certificate
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setWaitlistCourse(course.title);
                          document
                            .getElementById("academy-enroll")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#121316] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C8281E] transition-colors cursor-pointer"
                      >
                        Request Syllabus / Join Track <ArrowRight className="size-3.5" />
                      </button>
                      <a
                        href={course.enrollUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-[#DDD8CE] bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] hover:border-[#121316] transition-colors"
                      >
                        Official Checkout Page <ArrowUpRight className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSyllabus(course.id)}
                        aria-expanded={expanded}
                        className="inline-flex w-full items-center justify-center gap-1.5 pt-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#52504B] hover:text-[#121316] cursor-pointer"
                      >
                        {expanded ? "Hide" : "Inspect"} Full Syllabus
                        <ChevronDownIcon
                          className={`size-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {expanded && (
                  <div className="border-t border-[#DDD8CE] bg-[#F7F5F0]/70 px-6 py-5 lg:px-8">
                    <p className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B]">
                      Verified Module Breakdown
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {course.modules.map((mod) => (
                        <div
                          key={mod.code}
                          className="rounded border border-[#DDD8CE] bg-white p-4"
                        >
                          <span className="font-mono-num text-[10px] font-bold uppercase tracking-widest text-[#C8281E]">
                            {mod.code}
                          </span>
                          <h4 className="mt-1 font-editorial text-lg font-semibold text-[#121316]">
                            {mod.title}
                          </h4>
                          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#52504B]">
                            {mod.lessons.map((lesson) => (
                              <li key={lesson} className="flex items-start gap-1.5">
                                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#121316]" />
                                <span>{lesson}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 3-in-1 Bundle Banner */}
      <section
        id="bundle"
        className="rounded border border-[#121316] bg-[#121316] p-7 text-[#F7F5F0] sm:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#E6B800]">
              Best Value · Complete Library
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-white sm:text-4xl">
              3-in-1 Course Bundle
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D4D1C9] sm:text-base">
              Unlock lifetime access to all three flagship courses together —{" "}
              <strong className="text-white">The YouTube Blueprint</strong>,{" "}
              <strong className="text-white">Master ChatGPT</strong>, and{" "}
              <strong className="text-white">Master Time Management</strong> — at a bundled
              discount with every worksheet, prompt sheet, and completion certificate included.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <button
              type="button"
              onClick={() => {
                setWaitlistCourse("3-in-1 Course Bundle");
                document
                  .getElementById("academy-enroll")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E0342A] transition-colors cursor-pointer"
            >
              Get Bundle Details <ArrowRight className="size-4" />
            </button>
            <a
              href="https://academy.dhruvrathee.com/home"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              Open Official Bundle Checkout <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Student Voices */}
      <section className="py-12">
        <div className="border-t-2 border-[#121316] pt-8">
          <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#52504B]">
            Verified Student Feedback
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold">
            What learners say after finishing
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="editorial-card flex flex-col justify-between rounded border border-[#DDD8CE] bg-white p-5"
              >
                <p className="font-editorial text-base italic leading-relaxed text-[#121316]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-[#DDD8CE] pt-3">
                  <p className="text-xs font-semibold text-[#121316]">{t.author}</p>
                  <p className="font-mono-num text-[10px] uppercase tracking-wider text-[#52504B]">
                    {t.course}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Free Guides & Special Releases from Academy */}
      <section className="py-10 border-t border-[#DDD8CE]">
        <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
          Special Guides &amp; Interactive Releases
        </p>
        <h2 className="mt-1 font-editorial text-3xl font-semibold">
          Free resources &amp; Academy guides
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Flood Survival Guide", tag: "Safety Guide", desc: "Practical emergency preparedness and flood-response handbook." },
            { title: "100 Careers", tag: "Career Guide", desc: "Structured breakdown of 100 modern career paths beyond traditional degrees." },
            { title: "To Hell With That Job!", tag: "Career Essay", desc: "How to evaluate work, build leverage, and exit dead-end career tracks." },
            { title: "The Power of Universe", tag: "Science Series", desc: "Visual exploration of cosmology, scale, and scientific wonder." },
            { title: "Beyond Parenting", tag: "Life Guide", desc: "Evidence-backed perspectives on modern family life and education." },
            { title: "The Fabric Scorecard", tag: "Consumer Tool", desc: "Evaluate clothing materials for durability, comfort, and environmental impact." },
          ].map((g) => (
            <a
              key={g.title}
              href={EXTERNAL_LINKS.academy}
              target="_blank"
              rel="noreferrer"
              className="editorial-card group flex flex-col justify-between rounded border border-[#DDD8CE] bg-white p-5"
            >
              <div>
                <span className="font-mono-num text-[10px] font-semibold uppercase tracking-widest text-[#156A43]">
                  {g.tag}
                </span>
                <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#121316] group-hover:text-[#C8281E]">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52504B]">{g.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#121316]">
                Open Guide <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* What We Focus On (All 5 Original Pillars) */}
      <section className="py-10 border-t border-[#DDD8CE]">
        <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
          What We Focus On
        </p>
        <h2 className="mt-1 font-editorial text-3xl font-semibold">
          Built for practical, lasting results
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: Sparkles, title: "Real-World Skills", desc: "Practical real-world skills that make an immediate difference at work, school, and home." },
            { icon: Play, title: "On-Demand Videos", desc: "Watch on mobile or desktop as many times as you like, with lifetime access." },
            { icon: BookOpen, title: "Effective Format", desc: "Taught in the clear, engaging storytelling format Dhruv Rathee explainers are known for." },
            { icon: Globe, title: "Student Satisfaction", desc: "4.8+ average rating across 600+ verified student reviews and dedicated support." },
            { icon: Award, title: "Completion Certificate", desc: "Earn a verified certificate of completion to showcase your new skills." },
          ].map((p) => (
            <div key={p.title} className="editorial-card rounded border border-[#DDD8CE] bg-white p-5">
              <p.icon className="size-5 text-[#C8281E]" />
              <h3 className="mt-3 text-sm font-semibold text-[#121316]">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52504B]">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Dhruv Rathee + My Work (3 Channels incl. Shorts) */}
      <section className="py-12 border-t-2 border-[#121316]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <figure className="editorial-card group overflow-hidden rounded border border-[#DDD8CE] bg-white p-2.5">
              <div className="aspect-square overflow-hidden bg-[#EFECE4]">
                <img
                  src="/assets/img/dhruv-portrait.webp"
                  alt="Dhruv Rathee — Instructor"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-1.5 pt-2 font-mono-num text-[11px] text-[#52504B]">
                Instructor · Dhruv Rathee Academy
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-8">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Your Instructor
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold sm:text-4xl">
              Dhruv Rathee
            </h2>
            <p className="mt-1 font-mono-num text-xs uppercase tracking-wider text-[#52504B]">
              A YouTube Educator · An Activist · A Travel Vlogger
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#52504B] sm:text-base">
              I love making videos. My expertise is in creating informative and educational content
              that provides objective, concise, and simplified explanations of complex issues on a
              variety of subjects. Dhruv Rathee Academy brings that exact clarity to practical
              career and life skills.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { name: "Dhruv Rathee", tag: "Main Channel · 32.8M+", href: EXTERNAL_LINKS.youtubeMain },
                { name: "Dhruv Rathee Vlogs", tag: "Travel & Lifestyle", href: EXTERNAL_LINKS.youtubeVlogs },
                { name: "Dhruv Rathee Shorts", tag: "60-Second Explainers", href: EXTERNAL_LINKS.youtubeShorts },
              ].map((ch) => (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-card group rounded border border-[#DDD8CE] bg-white p-4"
                >
                  <p className="font-mono-num text-[10px] uppercase tracking-wider text-[#C8281E] font-semibold">
                    {ch.tag}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 font-editorial text-lg font-semibold text-[#121316] group-hover:text-[#C8281E]">
                    {ch.name} <ArrowUpRight className="size-3.5" />
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* In-App Enrollment / Syllabus Inquiry Form */}
      <section id="academy-enroll" className="rounded border border-[#DDD8CE] bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              Course Desk
            </p>
            <h2 className="mt-1 font-editorial text-2xl font-semibold sm:text-3xl">
              Request syllabus PDF or bootcamp waitlist alert
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52504B]">
              Not sure which course fits your schedule? Drop your track of interest and we&apos;ll
              log your request directly with the Academy desk — or jump back into the free
              124-video source archive anytime.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("/videos")}
              className="mt-5 inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#121316] hover:text-[#C8281E] cursor-pointer"
            >
              Back to Free Source Archive <ArrowRight className="size-3.5" />
            </button>
          </div>

          <form onSubmit={handleInquiry} className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="acad-name"
                  className="block font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#52504B]"
                >
                  Your Name
                </label>
                <input
                  id="acad-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="acad-email"
                  className="block font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#52504B]"
                >
                  Email Address
                </label>
                <input
                  id="acad-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="acad-course"
                className="block font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#52504B]"
              >
                Selected Course / Bundle
              </label>
              <select
                id="acad-course"
                value={waitlistCourse}
                onChange={(e) => setWaitlistCourse(e.target.value)}
                className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
              >
                <option value="3-in-1 Course Bundle">3-in-1 Course Bundle (All 3 Flagship Courses)</option>
                {COURSES.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="acad-goal"
                className="block font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#52504B]"
              >
                What do you want to build or learn? (Optional)
              </label>
              <textarea
                id="acad-goal"
                rows={2}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Launching a Hindi science channel or automating study workflows with AI..."
                className="mt-1.5 w-full rounded border border-[#DDD8CE] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#121316] focus:bg-white focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="rounded border border-[#C8281E]/30 bg-[#C8281E]/5 px-3 py-2 text-xs font-medium text-[#C8281E]">
                {errorMsg}
              </p>
            )}
            {submittedMsg && (
              <p className="rounded border border-[#156A43]/30 bg-[#156A43]/10 px-3 py-2 text-xs font-medium text-[#156A43]">
                {submittedMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A61E16] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? "Submitting..." : "Save My Spot & Request Syllabus"}
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
