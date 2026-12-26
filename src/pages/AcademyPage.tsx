import { useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Play,
} from "lucide-react";
import {
  ACADEMY_CHANNELS,
  ACADEMY_COURSE_TRAILERS,
  ACADEMY_COURSES,
  ACADEMY_GUIDES,
  ACADEMY_HERO_IMG,
  ACADEMY_HOME_REVIEWS,
  ACADEMY_INSTRUCTOR_IMG,
  ACADEMY_LEARNERS_IMG,
  ACADEMY_PILLARS,
  ACADEMY_VIDEO_REVIEWS,
} from "../data/academyData";
import {
  AcademySubNav,
  CourseTrailerGrid,
  StarIcon,
  VideoPlayerModal,
  VideoReviewGrid,
} from "../components/AcademyShared";

const FEATURED_LOGOS = [
  { name: "Deutsche Welle", src: "/assets/academy/6b040b38f5e5ba630844e420_100eed9afc.webp", h: "h-6" },
  { name: "Netflix", src: "/assets/academy/6b040b38eebd7ab987009f25_e7a481080b.webp", h: "h-6" },
  { name: "NDTV", src: "/assets/academy/6b040b39ee8fce99065b8977_ccefc5ea29.webp", h: "h-6" },
  { name: "BBC", src: "/assets/academy/6b040b38ee8fce99065b8954_cb13aaa8c6.webp", h: "h-6" },
  { name: "Brut", src: "/assets/academy/6b040b39a5dd3bc22cabaaab_bed20e9c63.webp", h: "h-6" },
  { name: "Spotify", src: "/assets/academy/6b040b384fd593db810d0ba4_ae0de9c89e.webp", h: "h-6" },
];

interface AcademyPageProps {
  onNavigate: (to: string) => void;
}

export function AcademyPage({ onNavigate }: AcademyPageProps) {
  const [activeVideo, setActiveVideo] = useState<{
    ytId: string;
    title: string;
    subtitle?: string;
    aspect?: "9/16" | "16/9";
  } | null>(null);

  return (
    <main className="bg-[#F7F5F0] text-[#121316]">
      <AcademySubNav currentSlug="home" onNavigate={onNavigate} />

      {/* HERO — Exact real copy + real Dhruv Rathee Academy portrait + learners & ratings */}
      <section className="border-b border-[#121316]/12">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center md:py-16">
          <div className="md:col-span-7 anim-fade-up">
            <div className="inline-flex items-center gap-2 rounded-xs border border-[#121316]/15 bg-[#FFFFFF] px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              DHRUV RATHEE ACADEMY · OFFICIAL CURRICULUM
            </div>
            <h1 className="mt-4 font-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-[#121316] sm:text-5xl md:text-[54px]">
              Learn what school{" "}
              <span className="italic text-[#C8281E]">doesn&apos;t teach you.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4C4F57] sm:text-lg">
              At Dhruv Rathee Academy, you can gain practical knowledge and learn real-world skills
              that will help you transform your life at work, school and home.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16] transition-colors"
              >
                Explore Courses <ArrowRight className="size-4" />
              </a>
              <a
                href="#video-reviews"
                className="inline-flex items-center gap-2 rounded border border-[#121316]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#121316] hover:border-[#121316] transition-colors"
              >
                <Play className="size-4 text-[#C8281E]" /> Watch Student Video Reviews
              </a>
            </div>

            {/* Real Social Proof Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#121316]/12 pt-6">
              <div className="flex items-center gap-3">
                <img
                  src={ACADEMY_LEARNERS_IMG}
                  alt="10,000+ Happy Learners"
                  className="h-9 w-auto rounded-full object-contain"
                />
                <div>
                  <div className="font-mono-num text-lg font-bold text-[#121316]">10,000+</div>
                  <div className="text-xs text-[#4C4F57]">Happy Learners</div>
                </div>
              </div>
              <div className="h-8 w-px bg-[#121316]/15 hidden sm:block" />
              <div>
                <div className="flex items-center gap-1.5 font-mono-num text-lg font-bold text-[#121316]">
                  4.8+
                  <span className="inline-flex items-center text-[#C8281E]">
                    <StarIcon className="size-4" />
                    <StarIcon className="size-4" />
                    <StarIcon className="size-4" />
                    <StarIcon className="size-4" />
                    <StarIcon className="size-4" />
                  </span>
                </div>
                <div className="text-xs text-[#4C4F57]">(600+ Verified Ratings)</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 anim-fade-up anim-delay-1">
            <div className="overflow-hidden rounded border border-[#121316]/15 bg-[#FFFFFF] p-2.5 shadow-sm">
              <div className="aspect-square w-full overflow-hidden rounded-xs bg-[#EDEAE2]">
                <img
                  src={ACADEMY_HERO_IMG}
                  alt="Dhruv Rathee — Dhruv Rathee Academy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1 font-mono-num text-[11px] uppercase tracking-wider text-[#4C4F57]">
                <span>Instructor: Dhruv Rathee</span>
                <span className="text-[#156A43] font-semibold">5 Courses · 6 Guides</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED IN */}
      <section className="border-b border-[#121316]/12 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#4C4F57]">
              Featured In
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              {FEATURED_LOGOS.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  className={`${logo.h} w-auto object-contain opacity-85 hover:opacity-100 transition-opacity`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COURSES — ALL 5 REAL COURSES WITH REAL THUMBNAILS + SEPARATE SUBPAGES */}
      <section id="courses" className="border-b border-[#121316]/12 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              COURSES
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316] sm:text-4xl">
              Become skilled at what matters
            </h2>
            <p className="mt-2 text-sm text-[#4C4F57]">
              Every course below opens its own dedicated page with the full real syllabus, lesson
              timestamps, trailers, video reviews, and FAQs.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {ACADEMY_COURSES.map((course) => (
              <article
                key={course.slug}
                className="card-lift grid overflow-hidden rounded border border-[#121316]/15 bg-[#FFFFFF] md:grid-cols-12"
              >
                {/* Real Course Thumbnail */}
                <div className="relative md:col-span-5 bg-[#121316] overflow-hidden">
                  <img
                    src={course.cardThumb}
                    alt={course.title}
                    loading="lazy"
                    className="h-full min-h-[220px] w-full object-cover transition-transform duration-500 hover:scale-103"
                  />
                  <span className="absolute left-3 top-3 rounded-xs bg-[#121316]/90 px-2.5 py-1 font-mono-num text-[10px] font-bold uppercase tracking-widest text-white">
                    {course.category}
                  </span>
                  {course.trailerYtId && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          ytId: course.trailerYtId!,
                          title: `${course.title} — Trailer`,
                          subtitle: "Official Course Trailer",
                        })
                      }
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-xs bg-[#C8281E] px-2.5 py-1.5 font-mono-num text-[11px] font-semibold text-white shadow hover:bg-[#A61E16] cursor-pointer"
                    >
                      <Play className="size-3.5 fill-white" /> Watch Trailer
                    </button>
                  )}
                </div>

                {/* Real Course Details */}
                <div className="flex flex-col justify-between p-6 md:col-span-7 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
                        {course.category}
                      </span>
                      {course.badge && (
                        <span className="rounded-xs bg-[#156A43]/10 px-2 py-0.5 font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[#156A43]">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-[#121316]">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/academy/${course.slug}`)}
                        className="text-left hover:text-[#C8281E] transition-colors cursor-pointer"
                      >
                        {course.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C4F57]">
                      {course.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {course.homeBullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-[#121316]">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#156A43]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#121316]/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {course.stats.map((st) => (
                        <span
                          key={st}
                          className="rounded-xs border border-[#121316]/12 bg-[#F7F5F0] px-2.5 py-1 font-mono-num text-[11px] text-[#4C4F57]"
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/academy/${course.slug}`)}
                      className="inline-flex items-center gap-2 rounded bg-[#121316] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] hover:bg-[#C8281E] transition-colors cursor-pointer"
                    >
                      Get Started <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FREE GUIDES & E-BOOKS — ALL 6 REAL GUIDES WITH REAL COVERS + SEPARATE SUBPAGES */}
      <section id="guides" className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
                E-BOOKS &amp; FREE GUIDES
              </div>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316]">
                Handbooks &amp; Special Releases
              </h2>
            </div>
            <p className="text-sm text-[#4C4F57]">
              Click any guide or e-book to open its dedicated page.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMY_GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="card-lift flex flex-col overflow-hidden rounded border border-[#121316]/12 bg-[#F7F5F0]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDEAE2] p-4 flex items-center justify-center">
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    loading="lazy"
                    className="max-h-full w-auto rounded-xs object-contain shadow-md"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="font-mono-num text-[10px] font-bold uppercase tracking-widest text-[#C8281E]">
                      {guide.badge}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#121316]">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4C4F57] line-clamp-3">
                      {guide.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#121316]/10 flex items-center justify-between gap-2">
                    <span className="font-mono-num text-[11px] text-[#4C4F57]">
                      {guide.stats[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/academy/${guide.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#121316] hover:text-[#C8281E] cursor-pointer"
                    >
                      <BookOpen className="size-3.5" /> Open Page <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT VIDEO REVIEWS — 9:16 VERTICAL SHORTS ONLY */}
      <section id="video-reviews" className="border-b border-[#121316]/12 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              VERIFIED STUDENT VIDEO REVIEWS
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316]">
              Watch what our students have to say
            </h2>
            <p className="mt-2 text-sm text-[#4C4F57]">
              Unscripted 9:16 vertical video stories from real Academy learners — tap any card to
              watch right here.
            </p>
          </div>

          <div className="mt-8">
            <VideoReviewGrid videos={ACADEMY_VIDEO_REVIEWS} onPlay={setActiveVideo} />
          </div>
        </div>
      </section>

      {/* OFFICIAL COURSE TRAILERS — SEPARATE 16:9 SECTION */}
      <section id="course-trailers" className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              OFFICIAL COURSE TRAILERS &amp; INTROS
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316]">
              Preview the courses with Dhruv Rathee
            </h2>
            <p className="mt-2 text-sm text-[#4C4F57]">
              Official widescreen course trailers and walkthroughs straight from Dhruv Rathee
              Academy.
            </p>
          </div>

          <div className="mt-8">
            <CourseTrailerGrid videos={ACADEMY_COURSE_TRAILERS} onPlay={setActiveVideo} />
          </div>
        </div>
      </section>

      {/* WRITTEN STUDENT TESTIMONIALS */}
      <section id="testimonials" className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
            HERE&apos;S WHAT OUR CURRENT STUDENTS HAVE TO SAY...
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316]">
            Verified Learner Reviews
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMY_HOME_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="flex flex-col justify-between rounded border border-[#121316]/12 bg-[#F7F5F0] p-5"
              >
                <p className="text-sm leading-relaxed text-[#2C2F36]">&ldquo;{rev.quote}&rdquo;</p>
                <footer className="mt-4 flex items-center gap-2.5 border-t border-[#121316]/10 pt-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#121316] font-mono-num text-xs font-bold text-[#F7F5F0]">
                    {rev.name.charAt(0)}
                  </span>
                  <span className="font-mono-num text-xs font-semibold uppercase tracking-wider text-[#121316]">
                    {rev.name}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE FOCUS ON */}
      <section className="border-b border-[#121316]/12 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
            WHAT WE FOCUS ON
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#121316]">
            Five Pillars of Dhruv Rathee Academy
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ACADEMY_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded border border-[#121316]/12 bg-[#FFFFFF] p-5"
              >
                <div className="font-mono-num text-xs font-bold text-[#C8281E]">0{idx + 1}</div>
                <h3 className="mt-2 font-editorial text-base font-semibold text-[#121316]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4C4F57]">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT DHRUV RATHEE + MY WORK */}
      <section className="py-14 sm:py-16 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded border border-[#121316]/15 bg-[#F7F5F0] p-2">
                <img
                  src={ACADEMY_INSTRUCTOR_IMG}
                  alt="Dhruv Rathee — YouTube Educator, Activist and Travel Vlogger"
                  className="w-full rounded-xs object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
                ABOUT DHRUV RATHEE
              </div>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
                A YouTube Educator, an Activist and a Travel Vlogger
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4C4F57]">
                I love making videos. My expertise is in creating informative and educational
                content which provides objective, concise and simplified explanations of complex
                issues on a variety of subjects.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4C4F57]">
                I strongly believe in speaking truth to power and practice promoting progressive
                values of democracy, freedom, rationalism and critical thinking through my videos.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {ACADEMY_CHANNELS.map((ch) => (
                  <a
                    key={ch.handle}
                    href={ch.url}
                    target="_blank"
                    rel="noreferrer"
                    className="card-lift rounded border border-[#121316]/12 bg-[#F7F5F0] p-4 block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-editorial text-sm font-semibold text-[#121316]">
                        {ch.name}
                      </span>
                      <ExternalLink className="size-3.5 text-[#4C4F57]" />
                    </div>
                    <div className="mt-1 font-mono-num text-[11px] text-[#C8281E]">{ch.handle}</div>
                    <div className="mt-2 font-mono-num text-xs font-bold text-[#121316]">
                      {ch.subs}
                    </div>
                    <div className="text-[11px] text-[#4C4F57]">{ch.videos}</div>
                  </a>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 font-mono-num text-xs text-[#4C4F57]">
                <Award className="size-4 text-[#156A43]" />
                <span>Support: support@dhruvrathee.com · Copyright © 2025 Dhruv Rathee Academy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}
