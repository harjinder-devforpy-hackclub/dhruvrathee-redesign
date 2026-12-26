import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  HelpCircle,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { api, EXTERNAL_LINKS } from "../lib/api";
import type { VideoDossierResponse } from "../lib/types";

interface VideoDossierPageProps {
  videoNumber: number;
  onBack: () => void;
  onNavigate: (path: string) => void;
}

export function VideoDossierPage({ videoNumber, onBack, onNavigate }: VideoDossierPageProps) {
  const [data, setData] = useState<VideoDossierResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    setData(null);
    setError(null);
    setAnswers({});
    api
      .videoDossier(videoNumber)
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, [videoNumber]);

  if (error) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="font-mono-num text-xs uppercase tracking-widest text-[#C8281E]">404 · Dossier Missing</p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold">{error}</h1>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 rounded bg-[#121316] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Back to Archive
        </button>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-96 rounded bg-[#EFECE4] animate-pulse" />
      </main>
    );
  }

  const { video, corrections, questions } = data;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-[#52504B] hover:text-[#121316] cursor-pointer"
      >
        <ArrowLeft className="size-3.5" /> Back to Archive
      </button>

      <div className="mt-4 broadsheet-rule mb-6" />

      <div className="flex flex-wrap items-center gap-2 font-mono-num text-xs">
        <span className="bg-[#C8281E] px-2.5 py-1 font-bold text-white">ISSUE #{video.number}</span>
        <span className="uppercase tracking-wider text-[#52504B]">{video.category}</span>
        {video.published && (
          <>
            <span className="text-[#DDD8CE]">|</span>
            <span className="text-[#52504B]">
              Published {new Date(video.published).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}
            </span>
          </>
        )}
      </div>

      <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#121316] sm:text-5xl">
        {video.title}
      </h1>

      {/* Action Bar */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {video.pdfUrl ? (
          <a
            href={video.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#156A43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F5233]"
          >
            <FileText className="size-4" /> Download Research Sources PDF ({video.pdf})
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded border border-[#DDD8CE] bg-[#EFECE4] px-3.5 py-2 text-xs font-medium text-[#52504B]">
            No separate PDF attached for this issue
          </span>
        )}
        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-[#121316] bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white"
        >
          Open on YouTube <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {/* Video Embed */}
      <div className="mt-6 overflow-hidden rounded border border-[#121316]/15 bg-[#121316] aspect-video">
        <iframe
          src={EXTERNAL_LINKS.ytEmbed(video.videoId)}
          title={video.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Corrections for this exact issue */}
      {corrections.length > 0 && (
        <section className="mt-8 rounded border-l-4 border-[#C8281E] bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 font-mono-num text-xs font-bold uppercase tracking-wider text-[#C8281E]">
            <ShieldAlert className="size-4" /> Published Correction for Issue #{video.number}
          </div>
          <div className="mt-3 flex flex-col gap-3">
            {corrections.map((c, idx) => (
              <div key={idx} className="text-sm text-[#121316]">
                <span className="font-mono-num font-bold text-[#C8281E]">@{c.timestamp} ({c.type}): </span>
                <span className="text-[#52504B] leading-relaxed">{c.description}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Embedded Video Mini-Quiz */}
      <section className="mt-10">
        <div className="flex flex-col gap-2 border-b border-[#DDD8CE] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
              <HelpCircle className="size-4" /> Issue Verification Quiz
            </div>
            <h2 className="mt-1 font-editorial text-2xl font-semibold sm:text-3xl">
              Test what you watched ({questions.length} questions)
            </h2>
          </div>
          {answeredCount > 0 && (
            <span className="font-mono-num text-sm font-bold text-[#156A43]">
              Score: {correctCount} / {answeredCount}
            </span>
          )}
        </div>

        {questions.length === 0 ? (
          <div className="mt-6 rounded border border-[#DDD8CE] bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-sm text-[#52504B]">
              No video-specific quiz questions are indexed for Issue #{video.number} yet. Try the
              full 1,370-question knowledge quiz across 7 subjects.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("/quiz")}
              className="rounded bg-[#121316] px-4 py-2 text-xs font-semibold text-white shrink-0 cursor-pointer"
            >
              Launch Full Quiz
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-5">
            {questions.map((q, idx) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              return (
                <div key={q.id} className="rounded border border-[#DDD8CE] bg-white p-5">
                  <p className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                    Question {idx + 1} of {questions.length}
                  </p>
                  <p className="mt-1.5 font-editorial text-xl font-medium text-[#121316]">{q.q}</p>
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.answer;
                      const isPicked = optIdx === chosen;
                      let cls =
                        "border-[#DDD8CE] bg-[#F7F5F0]/60 text-[#121316] hover:border-[#121316]";
                      if (isAnswered) {
                        if (isCorrect) cls = "border-[#156A43] bg-[#156A43]/10 text-[#156A43] font-semibold";
                        else if (isPicked) cls = "border-[#C8281E] bg-[#C8281E]/10 text-[#C8281E]";
                        else cls = "border-[#DDD8CE]/60 bg-white text-[#52504B]/60";
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`flex items-center justify-between gap-2 rounded border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrect && <CheckCircle2 className="size-4 shrink-0" />}
                          {isAnswered && isPicked && !isCorrect && <XCircle className="size-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p className="mt-3 border-t border-[#DDD8CE]/70 pt-3 text-xs leading-relaxed text-[#52504B]">
                      <strong className="text-[#121316]">Explanation:</strong> {q.explain}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
