import { ArrowUpRight } from "lucide-react";
import { EXTERNAL_LINKS } from "../lib/api";

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t-2 border-[#121316] bg-[#EFECE4]/60 text-[#121316]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/profile-logo.png"
                alt="Dhruv Rathee"
                className="size-10 rounded-full border border-[#121316]/15"
              />
              <div>
                <p className="font-editorial text-2xl font-semibold leading-none">
                  Dhruv <span className="italic font-normal">Rathee</span>
                </p>
                <p className="font-mono-num text-[11px] uppercase tracking-widest text-[#52504B] mt-1">
                  Researched · Sourced · Corrected in the open
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#52504B]">
              Breaking down complex issues in politics, history, geopolitics, and science into clear,
              evidence-backed explainers — with every source document and correction published openly.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider font-mono-num text-[#52504B]">
              <a href={EXTERNAL_LINKS.youtubeMain} target="_blank" rel="noreferrer" className="hover:text-[#C8281E]">
                YouTube
              </a>
              <a href={EXTERNAL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-[#C8281E]">
                Instagram
              </a>
              <a href={EXTERNAL_LINKS.x} target="_blank" rel="noreferrer" className="hover:text-[#C8281E]">
                X
              </a>
              <a href={EXTERNAL_LINKS.facebook} target="_blank" rel="noreferrer" className="hover:text-[#C8281E]">
                Facebook
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B]">
              Edition
            </h3>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              {[
                { label: "Front Page", path: "/" },
                { label: "Video Archive", path: "/videos" },
                { label: "Knowledge Quiz", path: "/quiz" },
                { label: "Work With Me", path: "/work-with-me" },
              ].map((l) => (
                <li key={l.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(l.path)}
                    className="hover:text-[#C8281E] transition-colors cursor-pointer"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <a href="/sitemap.xml" className="hover:text-[#C8281E] transition-colors font-mono-num text-xs text-[#52504B]">
                  sitemap.xml
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B]">
              Platforms &amp; Apps
            </h3>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("/academy")}
                  className="inline-flex items-center gap-1 hover:text-[#C8281E] cursor-pointer"
                >
                  Dhruv Rathee Academy
                </button>
              </li>
              <li>
                <a href={EXTERNAL_LINKS.youtubeMain} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#C8281E]">
                  YouTube — Main Channel <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={EXTERNAL_LINKS.youtubeVlogs} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#C8281E]">
                  YouTube — Vlogs <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={EXTERNAL_LINKS.appStore} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#C8281E]">
                  iOS App Store <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={EXTERNAL_LINKS.playStore} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#C8281E]">
                  Google Play <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[#52504B]">
              Contact
            </h3>
            <p className="mt-3 text-sm">
              <a href="mailto:contact@dhruvrathee.com" className="underline decoration-[#DDD8CE] underline-offset-4 hover:decoration-[#C8281E]">
                contact@dhruvrathee.com
              </a>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#52504B]">
              Keep messages brief. Large attachments and tracking links are filtered automatically.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#DDD8CE] pt-6 text-xs text-[#52504B] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dhruv Rathee. All rights reserved.</p>
          <p className="font-editorial italic text-sm text-[#121316]">Be the change you want to see.</p>
        </div>
      </div>
    </footer>
  );
}
