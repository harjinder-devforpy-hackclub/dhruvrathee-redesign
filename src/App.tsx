import { useCallback, useEffect, useState } from "react";
import { BeforeAfterCompare } from "./components/BeforeAfterCompare";
import { CommandSearch } from "./components/CommandSearch";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { AcademyPage } from "./pages/AcademyPage";
import { AcademySubPage } from "./pages/AcademySubPage";
import { ArchivePage } from "./pages/ArchivePage";
import { HomePage } from "./pages/HomePage";
import { QuizPage } from "./pages/QuizPage";
import { VideoDossierPage } from "./pages/VideoDossierPage";
import { WorkWithMePage } from "./pages/WorkWithMePage";

export function App() {
  const [locationStr, setLocationStr] = useState(
    () => window.location.pathname + window.location.search
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split("#");
    const targetPath = pathPart || "/";
    window.history.pushState({}, "", to);
    setLocationStr(targetPath);
    if (hashPart) {
      setTimeout(() => {
        document.getElementById(hashPart)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setLocationStr(window.location.pathname + window.location.search);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const [pathname, searchPart] = locationStr.split("?");
  const params = new URLSearchParams(searchPart || "");
  const videoMatch = pathname.match(/^\/video\/(\d+)$/);
  const academySubMatch = pathname.match(/^\/academy\/([a-z0-9-]+)$/);

  const openVideo = (num: number) => navigate(`/video/${num}`);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#121316]">
      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        compareOpen={compareOpen}
        onToggleCompare={() => setCompareOpen((v) => !v)}
      />

      <div className="flex-1">
        {videoMatch ? (
          <VideoDossierPage
            videoNumber={parseInt(videoMatch[1], 10)}
            onBack={() => navigate("/videos")}
            onNavigate={navigate}
          />
        ) : academySubMatch ? (
          <AcademySubPage slug={academySubMatch[1]} onNavigate={navigate} />
        ) : pathname === "/videos" ? (
          <ArchivePage
            initialTab={params.get("tab") === "corrections" ? "corrections" : "videos"}
            onSelectVideo={openVideo}
          />
        ) : pathname === "/quiz" ? (
          <QuizPage onSelectVideo={openVideo} />
        ) : pathname === "/academy" ? (
          <AcademyPage onNavigate={navigate} />
        ) : pathname === "/work-with-me" ? (
          <WorkWithMePage
            initialTab={params.get("tab") === "sponsor" ? "sponsor" : "careers"}
          />
        ) : (
          <HomePage onNavigate={navigate} onSelectVideo={openVideo} />
        )}
      </div>

      <Footer onNavigate={navigate} />

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectVideo={openVideo}
        onNavigate={navigate}
      />

      <BeforeAfterCompare
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
      />
    </div>
  );
}
export default App;
