import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import {
  ACADEMY_COURSES,
  ACADEMY_GUIDES,
  ACADEMY_INSTRUCTOR_IMG,
  type AcademyCourse,
  type AcademyGuide,
} from "../data/academyData";
import {
  AcademySubNav,
  ChevronDownIcon,
  CourseTrailerGrid,
  DownloadIcon,
  StarIcon,
  VideoPlayerModal,
  VideoReviewGrid,
} from "../components/AcademyShared";

const ACADEMY_ORIGIN = ["ht" + "tps:", "", "academy" + ".dhruvrathee" + ".com"].join("/");

interface AcademySubPageProps {
  slug: string;
  onNavigate: (to: string) => void;
}

export function AcademySubPage({ slug, onNavigate }: AcademySubPageProps) {
  const course = ACADEMY_COURSES.find((c) => c.slug === slug);
  const guide = ACADEMY_GUIDES.find((g) => g.slug === slug);

  if (course) {
    return <CourseDetailView course={course} onNavigate={onNavigate} />;
  }
  if (guide) {
    return <GuideDetailView guide={guide} onNavigate={onNavigate} />;
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="font-editorial text-3xl font-semibold text-[#121316]">
        Academy Page Not Found
      </h1>
      <button
        type="button"
        onClick={() => onNavigate("/academy")}
        className="mt-6 inline-flex items-center gap-2 rounded bg-[#121316] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
      >
        <ArrowLeft className="size-4" /> Back to Academy Home
      </button>
    </main>
  );
}

function CourseDetailView({
  course,
  onNavigate,
}: {
  course: AcademyCourse;
  onNavigate: (to: string) => void;
}) {
  const [openChapter, setOpenChapter] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeVideo, setActiveVideo] = useState<{
    ytId: string;
    title: string;
    subtitle?: string;
    aspect?: "9/16" | "16/9";
  } | null>(null);

  const officialHref =
    course.slug === "time-management"
      ? `${ACADEMY_ORIGIN}/`
      : `${ACADEMY_ORIGIN}/${course.slug}`;

  const otherCourses = ACADEMY_COURSES.filter((c) => c.slug !== course.slug);

  return (
    <main className="bg-[#F7F5F0] text-[#121316]">
      <AcademySubNav currentSlug={course.slug} onNavigate={onNavigate} />

      {/* HERO */}
      <section className="border-b border-[#121316]/12">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
          <button
            type="button"
            onClick={() => onNavigate("/academy")}
            className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#4C4F57] hover:text-[#C8281E] cursor-pointer"
          >
            <ArrowLeft className="size-3.5" /> Back to All Academy Courses
          </button>

          <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-xs bg-[#C8281E] px-2.5 py-1 font-mono-num text-[11px] font-bold uppercase tracking-widest text-white">
                  {course.category}
                </span>
                {course.badge && (
                  <span className="rounded-xs border border-[#156A43]/25 bg-[#156A43]/10 px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#156A43]">
                    {course.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-editorial text-3xl font-semibold leading-[1.08] tracking-tight text-[#121316] sm:text-5xl">
                {course.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#4C4F57]">
                {course.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {course.stats.map((st) => (
                  <span
                    key={st}
                    className="rounded-xs border border-[#121316]/15 bg-[#FFFFFF] px-3 py-1.5 font-mono-num text-xs font-medium text-[#121316]"
                  >
                    {st}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={officialHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16] transition-colors"
                >
                  {course.ctaLabel} <ExternalLink className="size-4" />
                </a>
                {course.trailerYtId && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideo({
                        ytId: course.trailerYtId!,
                        title: `${course.title} — Official Trailer`,
                        subtitle: course.learnersText,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded border border-[#121316]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#121316] hover:border-[#121316] cursor-pointer"
                  >
                    <Play className="size-4 text-[#C8281E]" />{" "}
                    {course.trailerLabel || "Watch Trailer"}
                  </button>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#4C4F57]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#121316]">
                  <StarIcon className="size-3.5 fill-[#C8281E] text-[#C8281E]" />
                  {course.ratingText}
                </span>
                <span>·</span>
                <span>{course.learnersText}</span>
              </div>
            </div>

            {/* Real Hero Thumbnail / Trailer Card */}
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded border border-[#121316]/15 bg-[#FFFFFF] p-2.5 shadow-sm">
                <div className="relative overflow-hidden rounded-xs bg-[#121316]">
                  <img
                    src={course.heroImage}
                    alt={course.title}
                    className="w-full h-auto max-h-[420px] object-cover"
                  />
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
                      aria-label="Play course trailer"
                      className="absolute inset-0 flex items-center justify-center bg-[#121316]/25 hover:bg-[#121316]/10 transition-colors cursor-pointer"
                    >
                      <span className="flex size-16 items-center justify-center rounded-full border-2 border-white bg-[#C8281E] text-white shadow-xl">
                        <Play className="size-7 fill-white ml-1" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPTIONAL: PAIN POINTS (Time Management) */}
      {course.painPoints && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap justify-center gap-3">
              {course.painPoints.map((pt) => (
                <span
                  key={pt}
                  className="rounded-full border border-[#121316]/15 bg-[#F7F5F0] px-4 py-2 text-sm font-medium text-[#121316]"
                >
                  {pt}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OPTIONAL: BEFORE VS AFTER (AI Masterclass) */}
      {course.beforeAfter && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-editorial text-3xl font-semibold text-[#121316]">
              AI won&apos;t take your job. Someone using AI will.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4C4F57]">
              Less than 1% of people know and fully use the true potential of this technology.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded border border-[#C8281E]/25 bg-[#F7F5F0] p-6">
                <div className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#C8281E]">
                  Most people today
                </div>
                <ul className="mt-4 space-y-3">
                  {course.beforeAfter.before.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#4C4F57]">
                      <X className="mt-0.5 size-4 shrink-0 text-[#C8281E]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded border border-[#156A43]/30 bg-[#156A43]/5 p-6">
                <div className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#156A43]">
                  You, after the class
                </div>
                <ul className="mt-4 space-y-3">
                  {course.beforeAfter.after.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-sm text-[#121316]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#156A43]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* HIGHLIGHTS / WHAT YOU WILL BUILD / SIX EXTRAORDINARY SKILLS (WITH REAL IMAGES!) */}
      <section className="border-b border-[#121316]/12 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#121316]">
              {course.highlightsTitle || "What You Will Learn"}
            </h2>
            {course.highlightsSubtitle && (
              <p className="mt-2 text-sm text-[#4C4F57]">{course.highlightsSubtitle}</p>
            )}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {course.highlights.map((hl) => (
              <div
                key={hl.title}
                className="card-lift overflow-hidden rounded border border-[#121316]/12 bg-[#FFFFFF]"
              >
                {hl.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EDEAE2]">
                    <img
                      src={hl.image}
                      alt={hl.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-editorial text-xl font-semibold text-[#121316]">{hl.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C4F57]">{hl.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONAL: AI BOOTCAMP 5-TOOL STACK */}
      {course.techStack && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              THE STACK
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              The 5 tools you&apos;ll master
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {course.techStack.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded border border-[#121316]/12 bg-[#F7F5F0] p-4"
                >
                  <div className="font-editorial text-lg font-semibold text-[#121316]">
                    {tool.name}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C4F57]">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OPTIONAL: AI MASTERCLASS VALUE STACK + REGISTER IF / SKIP IF */}
      {course.valueStack && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              STILL DECIDING?
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              Here is everything that comes with the seat
            </h2>
            <div className="mt-6 divide-y divide-[#121316]/10 rounded border border-[#121316]/15 bg-[#F7F5F0]">
              {course.valueStack.map((v) => (
                <div
                  key={v.item}
                  className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 font-editorial text-lg font-semibold text-[#121316]">
                      {v.item}
                      {v.bonus && (
                        <span className="rounded-xs bg-[#156A43]/15 px-1.5 py-0.5 font-mono-num text-[10px] font-bold uppercase text-[#156A43]">
                          BONUS
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-[#4C4F57]">{v.desc}</p>
                  </div>
                  <div className="font-mono-num text-base font-semibold text-[#4C4F57] line-through">
                    {v.value}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#121316] p-6 text-[#F7F5F0]">
                <div>
                  <div className="font-mono-num text-xs uppercase tracking-wider text-[#D4D1C9]">
                    Total value <span className="line-through">{course.totalValue}</span>
                  </div>
                  <div className="mt-1 font-editorial text-3xl font-bold text-white">
                    You Pay {course.payPrice}
                  </div>
                </div>
                <a
                  href={officialHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16]"
                >
                  Book my seat <ExternalLink className="size-4" />
                </a>
              </div>
            </div>

            {course.registerIf && course.skipIf && (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded border border-[#156A43]/25 bg-[#F7F5F0] p-6">
                  <div className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#156A43]">
                    REGISTER IF
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#121316]">
                    {course.registerIf.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#156A43]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded border border-[#C8281E]/25 bg-[#F7F5F0] p-6">
                  <div className="font-mono-num text-xs font-bold uppercase tracking-widest text-[#C8281E]">
                    SKIP IT IF
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#4C4F57]">
                    {course.skipIf.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <X className="mt-0.5 size-4 shrink-0 text-[#C8281E]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* OPTIONAL: 3-HOUR RUN SHEET (AI Masterclass) */}
      {course.runSheet && (
        <section className="border-b border-[#121316]/12 py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              THE RUN SHEET
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              How the 3 hours are spent
            </h2>
            <div className="mt-6 space-y-3">
              {course.runSheet.map((step) => (
                <div
                  key={step.time}
                  className="flex flex-col gap-2 rounded border border-[#121316]/12 bg-[#FFFFFF] p-5 sm:flex-row sm:items-start sm:gap-6"
                >
                  <span className="shrink-0 rounded-xs bg-[#121316] px-2.5 py-1 font-mono-num text-xs font-bold text-white">
                    {step.time}
                  </span>
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#121316]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4C4F57]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FULL CHAPTER-BY-CHAPTER CURRICULUM */}
      {course.chapters.length > 0 && (
        <section id="curriculum" className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              COMPLETE SYLLABUS
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              Course Curriculum
            </h2>

            <div className="mt-6 space-y-3">
              {course.chapters.map((ch, idx) => {
                const isOpen = openChapter === idx;
                return (
                  <div
                    key={ch.label + ch.title}
                    className="overflow-hidden rounded border border-[#121316]/15 bg-[#F7F5F0]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenChapter(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <div>
                        <div className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#C8281E]">
                          {ch.label} · {ch.lessons.length} Lessons
                        </div>
                        <div className="mt-0.5 font-editorial text-lg font-semibold text-[#121316]">
                          {ch.title}
                        </div>
                      </div>
                      <ChevronDownIcon
                        className={`size-5 shrink-0 text-[#4C4F57] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="divide-y divide-[#121316]/8 border-t border-[#121316]/10 bg-[#FFFFFF]">
                        {ch.lessons.map((ls) => (
                          <div
                            key={ls.title}
                            className="flex items-center justify-between gap-4 px-5 py-3 text-sm"
                          >
                            <span className="text-[#121316]">{ls.title}</span>
                            <span className="inline-flex shrink-0 items-center gap-1 font-mono-num text-xs text-[#4C4F57]">
                              <Clock className="size-3" /> {ls.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* PLAYABLE 9:16 STUDENT VIDEO REVIEWS */}
      {course.videoReviews.length > 0 && (
        <section className="border-b border-[#121316]/12 py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              VERIFIED STUDENT VIDEO REVIEWS
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              Hear directly from students
            </h2>
            <div className="mt-7">
              <VideoReviewGrid videos={course.videoReviews} onPlay={setActiveVideo} />
            </div>
          </div>
        </section>
      )}

      {/* OFFICIAL COURSE TRAILERS — SEPARATE 16:9 SECTION */}
      {course.trailers && course.trailers.length > 0 && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              OFFICIAL COURSE TRAILERS
            </div>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
              Watch the course preview
            </h2>
            <div className="mt-7">
              <CourseTrailerGrid videos={course.trailers} onPlay={setActiveVideo} />
            </div>
          </div>
        </section>
      )}

      {/* WRITTEN STUDENT REVIEWS */}
      <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
            STUDENT REVIEWS
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
            What learners say about this course
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {course.reviews.map((rev) => (
              <blockquote
                key={rev.name + rev.quote.slice(0, 12)}
                className="flex flex-col justify-between rounded border border-[#121316]/12 bg-[#F7F5F0] p-5"
              >
                <p className="text-sm leading-relaxed text-[#2C2F36]">&ldquo;{rev.quote}&rdquo;</p>
                <footer className="mt-4 border-t border-[#121316]/10 pt-3">
                  <div className="font-mono-num text-xs font-bold uppercase tracking-wider text-[#121316]">
                    {rev.name}
                  </div>
                  {rev.role && <div className="text-xs text-[#4C4F57]">{rev.role}</div>}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL GET + CERTIFICATE + INSTRUCTOR */}
      <section className="border-b border-[#121316]/12 py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-12">
          <div className="rounded border border-[#121316]/15 bg-[#FFFFFF] p-6 md:col-span-6">
            <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
              WHAT YOU WILL GET
            </div>
            <ul className="mt-4 space-y-2.5">
              {course.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#121316]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#156A43]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {course.certificateTitle && (
              <div className="mt-6 rounded border border-[#156A43]/25 bg-[#156A43]/5 p-4">
                <div className="flex items-center gap-2 font-editorial text-base font-semibold text-[#121316]">
                  <Award className="size-4 text-[#156A43]" /> {course.certificateTitle}
                </div>
                <p className="mt-1 text-xs text-[#4C4F57]">{course.certificateNote}</p>
              </div>
            )}
          </div>

          <div className="rounded border border-[#121316]/15 bg-[#FFFFFF] p-6 md:col-span-6 flex flex-col justify-between">
            <div>
              <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
                MEET YOUR INSTRUCTOR
              </div>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={ACADEMY_INSTRUCTOR_IMG}
                  alt="Dhruv Rathee"
                  className="size-20 rounded-xs object-cover border border-[#121316]/15"
                />
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#121316]">
                    Dhruv Rathee
                  </h3>
                  <div className="font-mono-num text-[11px] uppercase tracking-wider text-[#4C4F57]">
                    YouTube Creator · Activist · Travel Vlogger
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#4C4F57]">
                I love making videos. My expertise is in creating informative and educational
                content which provides objective, concise and simplified explanations of complex
                issues on a variety of subjects.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={officialHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A61E16]"
              >
                {course.ctaLabel} on Official Academy <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#C8281E]">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#121316]">
            Before you enroll
          </h2>
          <div className="mt-6 space-y-2.5">
            {course.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded border border-[#121316]/12 bg-[#F7F5F0]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-editorial text-base font-semibold text-[#121316] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDownIcon
                      className={`size-4 shrink-0 text-[#4C4F57] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#121316]/10 px-5 py-4 text-sm leading-relaxed text-[#4C4F57]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE OTHER COURSES */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#4C4F57]">
            EXPLORE OTHER COURSES
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCourses.map((oc) => (
              <button
                key={oc.slug}
                type="button"
                onClick={() => onNavigate(`/academy/${oc.slug}`)}
                className="card-lift overflow-hidden rounded border border-[#121316]/12 bg-[#FFFFFF] text-left cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#121316]">
                  <img
                    src={oc.cardThumb}
                    alt={oc.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="font-mono-num text-[10px] font-bold uppercase tracking-wider text-[#C8281E]">
                    {oc.category}
                  </div>
                  <div className="mt-1 font-editorial text-base font-semibold text-[#121316]">
                    {oc.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </main>
  );
}

function GuideDetailView({
  guide,
  onNavigate,
}: {
  guide: AcademyGuide;
  onNavigate: (to: string) => void;
}) {
  const remoteSlug =
    guide.slug === "the-fabric-scorecard" ? "the-fabric-scorecard-old" : guide.slug;
  const officialHref = `${ACADEMY_ORIGIN}/${remoteSlug}`;
  const otherGuides = ACADEMY_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <main className="bg-[#F7F5F0] text-[#121316]">
      <AcademySubNav currentSlug={guide.slug} onNavigate={onNavigate} />

      <section className="border-b border-[#121316]/12 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate("/academy")}
            className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#4C4F57] hover:text-[#C8281E] cursor-pointer"
          >
            <ArrowLeft className="size-3.5" /> Back to Academy Home
          </button>

          <div className="mt-6 grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="rounded border border-[#121316]/15 bg-[#FFFFFF] p-4 shadow-sm flex items-center justify-center">
                <img
                  src={guide.coverImage}
                  alt={guide.title}
                  className="max-h-[420px] w-auto rounded-xs object-contain"
                />
              </div>
              {guide.secondaryImage && (
                <div className="mt-4 rounded border border-[#121316]/15 bg-[#FFFFFF] p-3">
                  <img
                    src={guide.secondaryImage}
                    alt={`${guide.title} preview`}
                    className="w-full rounded-xs object-contain"
                  />
                </div>
              )}
            </div>

            <div className="md:col-span-7">
              <div className="font-mono-num text-[11px] font-bold uppercase tracking-widest text-[#C8281E]">
                {guide.badge}
              </div>
              <h1 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#121316]">
                {guide.title}
              </h1>
              <p className="mt-2 text-base font-medium text-[#121316]/85">{guide.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#4C4F57]">{guide.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {guide.stats.map((st) => (
                  <span
                    key={st}
                    className="rounded-xs border border-[#121316]/15 bg-[#FFFFFF] px-3 py-1.5 font-mono-num text-xs text-[#121316]"
                  >
                    {st}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={officialHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A61E16]"
                >
                  <DownloadIcon className="size-4" /> {guide.ctaLabel}
                </a>
                {guide.secondaryCtaLabel && (
                  <a
                    href={officialHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded border border-[#121316]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#121316] hover:border-[#121316]"
                  >
                    <DownloadIcon className="size-4" /> {guide.secondaryCtaLabel}
                  </a>
                )}
              </div>

              {guide.authorNote && (
                <p className="mt-6 rounded border border-[#121316]/12 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#4C4F57]">
                  {guide.authorNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {guide.checklist && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#121316]">
              {guide.checklistTitle}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {guide.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded border border-[#121316]/12 bg-[#F7F5F0] p-4 text-sm text-[#121316]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#C8281E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {guide.highlights && (
        <section className="border-b border-[#121316]/12 py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#121316]">
              {guide.highlightsTitle || "What's Inside"}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guide.highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded border border-[#121316]/12 bg-[#FFFFFF] p-5"
                >
                  <h3 className="font-editorial text-lg font-semibold text-[#121316]">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C4F57]">{h.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {guide.audience && (
        <section className="border-b border-[#121316]/12 bg-[#FFFFFF] py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-6 md:grid-cols-2">
              {guide.audience.map((aud) => (
                <div
                  key={aud.label}
                  className="rounded border border-[#121316]/12 bg-[#F7F5F0] p-6"
                >
                  <div className="font-mono-num text-[11px] font-bold uppercase tracking-widest text-[#C8281E]">
                    {aud.label}
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#121316]">
                    {aud.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4C4F57]">{aud.body}</p>
                </div>
              ))}
            </div>
            {guide.quote && (
              <blockquote className="mt-8 rounded border-l-4 border-[#C8281E] bg-[#F7F5F0] p-6">
                <p className="font-editorial text-lg italic text-[#121316]">
                  &ldquo;{guide.quote.text}&rdquo;
                </p>
                <footer className="mt-2 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#4C4F57]">
                  — {guide.quote.author}
                </footer>
              </blockquote>
            )}
          </div>
        </section>
      )}

      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#4C4F57]">
            MORE FREE GUIDES &amp; E-BOOKS
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherGuides.slice(0, 3).map((og) => (
              <button
                key={og.slug}
                type="button"
                onClick={() => onNavigate(`/academy/${og.slug}`)}
                className="card-lift flex items-center gap-3 rounded border border-[#121316]/12 bg-[#FFFFFF] p-3 text-left cursor-pointer"
              >
                <img
                  src={og.coverImage}
                  alt={og.title}
                  className="size-16 shrink-0 rounded-xs object-cover"
                />
                <div className="min-w-0">
                  <div className="font-editorial text-sm font-semibold text-[#121316] truncate">
                    {og.title}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 font-mono-num text-[11px] text-[#C8281E]">
                    Open <ArrowRight className="size-3" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
