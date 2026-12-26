import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Copy,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { api } from "../lib/api";
import type { QuizMetaResponse, QuizQuestion } from "../lib/types";

interface QuizPageProps {
  onSelectVideo: (num: number) => void;
}

export function QuizPage({ onSelectVideo }: QuizPageProps) {
  const [meta, setMeta] = useState<QuizMetaResponse | null>(null);
  const [selectedCat, setSelectedCat] = useState("all");
  const [difficulty, setDifficulty] = useState(0);
  const [count, setCount] = useState(10);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [phase, setPhase] = useState<"setup" | "playing" | "done">("setup");
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [communityResult, setCommunityResult] = useState<{ communityAvgPct: number; totalPlays: number } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.quizMeta().then(setMeta).catch(() => {});
  }, []);

  const startQuiz = async () => {
    setLoading(true);
    try {
      const res = await api.quizQuestions({
        category: selectedCat,
        difficulty: difficulty || undefined,
        count,
      });
      setQuestions(res.items);
      setIndex(0);
      setChosen(null);
      setScore(0);
      setCommunityResult(null);
      setPhase("playing");
    } finally {
      setLoading(false);
    }
  };

  const handleChoose = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === questions[index].answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = async () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setChosen(null);
    } else {
      setPhase("done");
      try {
        const res = await api.submitQuizScore(score, questions.length);
        setCommunityResult({ communityAvgPct: res.communityAvgPct, totalPlays: res.totalPlays });
      } catch {
        // non-blocking
      }
    }
  };

  const current = questions[index];
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const copyShare = () => {
    const catName =
      selectedCat === "all"
        ? "All Topics"
        : meta?.categories.find((c) => c.id === selectedCat)?.name || selectedCat;
    const text = `I scored ${score}/${questions.length} (${pct}%) on the Dhruv Rathee Public Evidence Quiz (${catName}).\n1,370 verified questions sourced directly from his explainers.`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="broadsheet-rule mb-6" />

      {phase === "setup" && (
        <div>
          <p className="font-mono-num text-xs font-semibold uppercase tracking-widest text-[#C8281E]">
            Interactive Knowledge Check
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold tracking-tight sm:text-5xl">
            How much did you actually retain?
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#52504B]">
            {meta ? `${meta.totalQuestions.toLocaleString()} verified questions` : "1,370 verified questions"}{" "}
            drawn directly from Dhruv Rathee's researched explainers across 7 subjects. Every answer
            links back to its source video.
          </p>

          {/* Category Grid */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`rounded border p-4 text-left transition-colors cursor-pointer ${
                selectedCat === "all"
                  ? "border-[#121316] bg-[#121316] text-white"
                  : "border-[#DDD8CE] bg-white text-[#121316] hover:border-[#121316]"
              }`}
            >
              <span className="font-mono-num text-[11px] uppercase tracking-wider opacity-75">
                {meta ? `${meta.totalQuestions} Qs` : "All"}
              </span>
              <p className="mt-1 font-editorial text-xl font-semibold">All Subjects</p>
              <p className="mt-1 text-xs opacity-75">Mixed desk across every topic</p>
            </button>

            {(meta?.categories || []).map((c) => {
              const active = selectedCat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCat(c.id)}
                  className={`rounded border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[#C8281E] bg-[#C8281E] text-white"
                      : "border-[#DDD8CE] bg-white text-[#121316] hover:border-[#121316]"
                  }`}
                >
                  <span className="font-mono-num text-[11px] uppercase tracking-wider opacity-80">
                    {c.count} Qs
                  </span>
                  <p className="mt-1 font-editorial text-xl font-semibold">{c.name}</p>
                  <p className="mt-1 text-xs opacity-80 line-clamp-2">{c.tag}</p>
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded border border-[#DDD8CE] bg-white p-5">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Questions
                </p>
                <div className="mt-1.5 flex gap-1.5">
                  {[5, 10, 15].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCount(n)}
                      className={`rounded-xs px-3 py-1 font-mono-num text-xs font-semibold cursor-pointer ${
                        count === n ? "bg-[#121316] text-white" : "bg-[#EFECE4] text-[#52504B]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-num text-[11px] uppercase tracking-wider text-[#52504B]">
                  Difficulty
                </p>
                <div className="mt-1.5 flex gap-1.5">
                  {[
                    { v: 0, label: "Mixed" },
                    { v: 1, label: "Standard" },
                    { v: 2, label: "Hard" },
                  ].map((d) => (
                    <button
                      key={d.v}
                      type="button"
                      onClick={() => setDifficulty(d.v)}
                      className={`rounded-xs px-3 py-1 font-mono-num text-xs font-semibold cursor-pointer ${
                        difficulty === d.v ? "bg-[#121316] text-white" : "bg-[#EFECE4] text-[#52504B]"
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={startQuiz}
              className="inline-flex items-center gap-2 rounded bg-[#C8281E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A61E16] disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Loading..." : "Start Quiz"} <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      )}

      {phase === "playing" && current && (
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-between font-mono-num text-xs text-[#52504B]">
            <span>
              QUESTION {index + 1} / {questions.length} · {current.category.toUpperCase()}
            </span>
            <span className="font-bold text-[#121316]">SCORE: {score}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE4]">
            <div
              className="h-full bg-[#C8281E] transition-all duration-300"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="mt-6 rounded border border-[#121316]/15 bg-white p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold leading-snug text-[#121316] sm:text-3xl">
              {current.q}
            </h2>

            <div className="mt-6 flex flex-col gap-3">
              {current.options.map((opt, optIdx) => {
                const isAnswered = chosen !== null;
                const isCorrect = optIdx === current.answer;
                const isPicked = optIdx === chosen;
                let cls =
                  "border-[#DDD8CE] bg-[#F7F5F0]/60 text-[#121316] hover:border-[#121316] hover:bg-white";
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
                    onClick={() => handleChoose(optIdx)}
                    className={`flex items-center justify-between gap-3 rounded border px-4 py-3.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono-num text-xs font-bold opacity-60">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{opt}</span>
                    </span>
                    {isAnswered && isCorrect && <CheckCircle2 className="size-4 shrink-0" />}
                    {isAnswered && isPicked && !isCorrect && <XCircle className="size-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {chosen !== null && (
              <div className="mt-6 border-t border-[#DDD8CE] pt-5">
                <p className="text-sm leading-relaxed text-[#52504B]">
                  <strong className="text-[#121316]">Verified note:</strong> {current.explain}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {current.video && (
                    <button
                      type="button"
                      onClick={() => onSelectVideo(current.video!)}
                      className="font-mono-num text-xs font-semibold text-[#C8281E] hover:underline cursor-pointer"
                    >
                      Source: Issue #{current.video} — {current.videoTitle} →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto inline-flex items-center gap-1.5 rounded bg-[#121316] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C8281E] cursor-pointer"
                  >
                    {index + 1 < questions.length ? "Next Question" : "See Final Score"}
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="mx-auto max-w-2xl rounded border-2 border-[#121316] bg-white p-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono-num text-xs font-bold uppercase tracking-widest text-[#C8281E]">
            <Award className="size-4" /> Broadsheet Score Receipt
          </div>
          <p className="mt-4 font-mono-num text-6xl font-bold text-[#121316]">
            {score}/{questions.length}
          </p>
          <p className="mt-1 font-editorial text-2xl italic text-[#52504B]">
            {pct >= 80
              ? "Sharp eye — investigative desk ready."
              : pct >= 50
              ? "Solid recall — a few deep dives left to catch."
              : "Time to revisit the source dossiers."}
          </p>

          {communityResult && (
            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#DDD8CE] py-4 font-mono-num text-xs">
              <div>
                <span className="text-[#52504B] uppercase">Your Accuracy</span>
                <p className="mt-1 text-xl font-bold text-[#156A43]">{pct}%</p>
              </div>
              <div>
                <span className="text-[#52504B] uppercase">Community Average</span>
                <p className="mt-1 text-xl font-bold text-[#121316]">
                  {communityResult.communityAvgPct}% ({communityResult.totalPlays.toLocaleString()}{" "}
                  {communityResult.totalPlays === 1 ? "play" : "plays"})
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={copyShare}
              className="inline-flex items-center gap-1.5 rounded bg-[#C8281E] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A61E16] cursor-pointer"
            >
              <Copy className="size-3.5" /> {copied ? "Copied for X!" : "Copy Score for X"}
            </button>
            <button
              type="button"
              onClick={() => setPhase("setup")}
              className="inline-flex items-center gap-1.5 rounded border border-[#121316] px-5 py-2.5 text-xs font-semibold text-[#121316] hover:bg-[#121316] hover:text-white cursor-pointer"
            >
              <RotateCcw className="size-3.5" /> Play Another Topic
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
