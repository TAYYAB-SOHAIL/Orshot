"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Img, MeetIcon } from "./ui";

const LINKS = [
  { label: "Product", href: "#product", active: true },
  { label: "API", href: "#api" },
  { label: "Agents", href: "#agents" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" },
];

function BookIntroGlow({ className = "" }: { className?: string }) {
  return (
    <a
      href="#book"
      className={`relative inline-flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#d8ecfb] py-[9px] pr-5 pl-4 shadow-[5px_7px_7px_0px_rgba(119,133,164,0.15),1px_1px_3px_0px_rgba(0,0,0,0.2)] transition-[filter] hover:brightness-105 ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(120% 140% at 10% 0%, rgba(140,174,255,0.0) 0%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 45%), linear-gradient(180deg, #4cc5fd 0%, #3fb3fb 55%, #44a6fb 100%)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-60"
        style={{ backgroundImage: "url(/figma/link-texture.png)", backgroundSize: "32px 32px", mixBlendMode: "overlay" }}
      />
      <span className="relative flex items-center gap-2 py-[3px]">
        <MeetIcon inverted />
        <span
          className="font-suisse text-[16px] leading-4 whitespace-nowrap text-white"
          style={{ fontFeatureSettings: '"ss11" 1, "calt" 0, "liga" 0' }}
        >
          Book intro call
        </span>
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_4px_4px_4px_0px_#6ed1fb,inset_-3px_-3px_4px_0px_rgba(191,229,251,0.4),inset_-0.5px_-0.5px_1px_0px_rgba(255,255,255,0.35)]"
      />
    </a>
  );
}

function SetupWithChatGPT({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-11 shrink-0 items-stretch overflow-hidden rounded-[12px] bg-white/[0.04] ${className}`}>
      <a href="#chatgpt" className="flex items-center gap-2 py-2.5 pr-3.5 pl-[18px] transition-colors hover:bg-white/[0.04]">
        <span className="font-suisse text-[15px] leading-[normal] font-medium whitespace-nowrap text-[#fafafa]">
          Set up with
        </span>
        <span className="flex size-6 items-center justify-center rounded-full bg-white">
          <Img src="/figma/chatgpt-mono.svg" width={16} height={16} alt="ChatGPT" className="size-4" />
        </span>
      </a>
      <span aria-hidden className="w-px bg-[rgba(250,250,250,0.22)]" />
      <button
        type="button"
        aria-label="More setup options"
        className="flex items-center py-2.5 pr-3.5 pl-2.5 transition-colors hover:bg-white/[0.04]"
      >
        <Img src="/figma/chevron-down.svg" width={16} height={16} className="size-4" />
      </button>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="relative z-30 border-b border-line bg-surface">
      <nav className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-4 md:px-8 min-[1440px]:px-20">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-0.5 rounded-[10px] py-1.5 pr-4 pl-2 min-[1440px]:w-[208px]"
          aria-label="Orshot home"
        >
          <Img src="/figma/logo.svg" width={34} height={38} className="h-[37.643px] w-[34px]" />
          <span className="font-geist text-[24px] leading-[normal] font-medium tracking-[-0.48px] text-white">
            Orshot
          </span>
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-[15px] xl:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-current={l.active ? "page" : undefined}
                className={`flex items-center gap-1.5 px-2 py-1.5 font-suisse text-[16px] leading-4 whitespace-nowrap transition-colors hover:text-[#fafafa] ${
                  l.active ? "text-[#fafafa]" : "text-grey-400"
                }`}
              >
                {l.active && <Img src="/figma/icon-product.svg" width={16} height={16} className="size-4" />}
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="flex items-center gap-1.5 px-2 py-1.5 font-suisse text-[16px] leading-4 whitespace-nowrap text-grey-400 transition-colors hover:text-[#fafafa]"
            >
              Resources
              <Img src="/figma/chevron-down-sm.svg" width={14} height={14} className="size-3.5" />
            </button>
          </li>
        </ul>

        <div className="flex items-center justify-end gap-2.5">
          <SetupWithChatGPT className="hidden xl:flex" />
          <BookIntroGlow className="hidden sm:inline-flex" />
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-[12px] bg-white/[0.04] xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-[18px]">
              <span className={`absolute left-0 h-[1.5px] w-full bg-[#fafafa] transition-transform ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute top-[5px] left-0 h-[1.5px] w-full bg-[#fafafa] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-[#fafafa] transition-transform ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-surface px-4 pt-2 pb-6 md:px-8 xl:hidden"
      >
        <ul className="flex flex-col">
          {[...LINKS, { label: "Resources", href: "#resources" }].map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-line py-3.5 font-suisse text-[17px] ${
                  "active" in l && l.active ? "text-[#fafafa]" : "text-grey-400"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <SetupWithChatGPT />
          <BookIntroGlow className="sm:hidden" />
        </div>
      </div>
    </header>
  );
}
