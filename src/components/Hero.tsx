"use client";

import Image from "next/image";
import { useState } from "react";
import { AgentTiles, BookCallButton, Img } from "./ui";

const STEPS = [
  { id: "trigger", label: "Trigger", icon: "/figma/icon-trigger.svg" },
  { id: "template", label: "Template", icon: "/figma/icon-template.svg" },
  { id: "render", label: "Render", icon: "/figma/icon-render.svg" },
] as const;

type Trigger = {
  name: string;
  nameFont: string;
  detail: string;
  time: string;
  tile: React.ReactNode;
  gap: string;
};

const TRIGGERS: Trigger[] = [
  {
    name: "n8n",
    nameFont: "font-suisse",
    detail: "Workflow",
    time: "1m ago",
    gap: "gap-2",
    tile: (
      <span className="flex size-[50px] items-center justify-center overflow-hidden rounded-[12px] bg-[#ea4b71]">
        <Image src="/figma/n8n.png" alt="n8n" width={40} height={40} className="size-[39.231px] object-contain" />
      </span>
    ),
  },
  {
    name: "Make",
    nameFont: "font-geist",
    detail: "New row in Google Sheets",
    time: "12s ago",
    gap: "gap-2.5",
    tile: (
      <span className="flex size-[50px] overflow-hidden rounded-[12px] bg-[#ea4b71]">
        <Image src="/figma/make.png" alt="Make" width={50} height={50} className="size-[50px] object-cover" />
      </span>
    ),
  },
  {
    name: "Zapier",
    nameFont: "font-geist",
    detail: "Zap",
    time: "3m ago",
    gap: "gap-2.5",
    tile: (
      <span className="flex size-[50px] overflow-hidden rounded-[12px] bg-[#ea4b71]">
        <Image src="/figma/zapier.png" alt="Zapier" width={50} height={50} className="size-[50px] object-cover" />
      </span>
    ),
  },
  {
    name: "ChatGPT",
    nameFont: "font-geist",
    detail: "AI agent · MCP",
    time: "24s ago",
    gap: "gap-2.5",
    tile: (
      <span className="flex size-[50px] items-center justify-center overflow-hidden rounded-[12px] bg-white">
        <Img src="/figma/chatgpt-28.svg" alt="ChatGPT" width={28} height={28} className="size-7" />
      </span>
    ),
  },
];

/* Each window layers one or two renders over the dark code surface, as in Figma. */
const WINDOWS: string[][] = [
  ["/figma/code-0.webp"],
  ["/figma/code-base.webp", "/figma/code-1.webp"],
  ["/figma/code-base.webp", "/figma/code-2.webp"],
  ["/figma/code-base.webp", "/figma/code-3.webp"],
];

function TriggerCard({ t }: { t: Trigger }) {
  return (
    <div className="w-full overflow-hidden rounded-[12px] bg-grey-700 py-4 pr-4 pl-[18px] sm:pr-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3 sm:w-[270px]">
          {t.tile}
          <div className={`flex min-w-0 flex-col items-start ${t.gap}`}>
            <p className={`${t.nameFont} text-[20px] leading-6 font-medium text-white sm:text-[22px]`}>{t.name}</p>
            <p className="truncate font-gmono text-[14px] leading-[normal] text-grey-400 sm:text-[16px]">{t.detail}</p>
          </div>
        </div>
        <p className="shrink-0 font-[Inter_Variable,sans-serif] text-[14px] leading-[normal] whitespace-nowrap text-grey-400 sm:text-[16px]">
          {t.time}
        </p>
      </div>
    </div>
  );
}

function CodeWindow({ layers }: { layers: string[] }) {
  return (
    <div className="flex min-h-0 flex-col overflow-hidden rounded-[16px] border border-grey-700 bg-surface-3">
      <div className="flex w-full items-center justify-center gap-4 border-b border-line bg-white/[0.04] px-3 py-2 sm:justify-start">
        <Img src="/figma/window-dots.svg" width={87} height={8} className="hidden h-2 w-[87px] shrink-0 sm:block" />
        <span className="rounded-[6px] bg-white/[0.06] px-2.5 py-[5px] font-gmono text-[11px] leading-[normal] font-medium whitespace-nowrap text-[#d4d4d8]">
          triggers.config
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-[9px]">
        <div className="relative aspect-[1856/2304] w-full overflow-hidden rounded-[10px] bg-[#212122] min-[1440px]:aspect-auto min-[1440px]:flex-1">
          {layers.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="(min-width: 1280px) 304px, (min-width: 640px) 45vw, 90vw"
              className="rounded-[10px] object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [step, setStep] = useState<(typeof STEPS)[number]["id"]>("trigger");

  return (
    <div className="flex flex-col items-center gap-10 bg-surface pt-10 sm:gap-11 sm:pt-[34px]">
      {/* Copy */}
      <div className="flex flex-col items-center gap-[26px] px-4">
        <div className="flex w-full max-w-[647px] flex-col items-center gap-[14px] text-center lg:max-w-[760px]">
          <h1 className="font-montreal text-[36px] leading-[42px] font-medium text-white sm:text-[48px] sm:leading-[56px] lg:text-[59px] lg:leading-[67px]">
            <span className="font-lyrae">Automate </span>
            <span className="text-brand">Image</span>, <span className="text-brand">PDF</span> &amp;<br className="hidden lg:inline" />{" "}
            <span className="text-brand">Video</span> generation.
          </h1>
          <p className="max-w-[647px] font-suisse text-[16px] leading-[26px] text-grey-400 sm:text-[18px] sm:leading-8">
            Design a <span className="text-[#fafafa]">template once</span>. Orshot renders thousands of on-brand files
            from your <span className="text-[#fafafa]">API, Google Sheets, n8n, Make, Zapier or an AI agent.</span>
          </p>
        </div>
        <div className="flex flex-wrap items-start justify-center gap-[26px]">
          <BookCallButton tone="light" />
          <AgentTiles tone="dark" />
        </div>
      </div>

      {/* Product demo */}
      <div className="flex w-full flex-col items-center">
        <div
          role="tablist"
          aria-label="How Orshot works"
          className="no-scrollbar flex w-full justify-start gap-[30px] overflow-x-auto border-b border-line bg-surface px-4 py-px sm:justify-center lg:px-[207px]"
        >
          {STEPS.map((s) => {
            const active = s.id === step;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={active}
                onClick={() => setStep(s.id)}
                className={`flex shrink-0 items-center justify-center gap-2.5 py-[14px] transition-colors ${
                  active ? "border-b border-grey-200 px-6 sm:px-[50px]" : "px-6 hover:[&_p]:text-grey-300"
                }`}
              >
                <span
                  className={`relative size-10 shrink-0 overflow-hidden rounded-[12px] border border-grey-700 ${
                    active ? "" : "bg-white/[0.08]"
                  }`}
                  style={
                    active
                      ? {
                          backgroundImage:
                            "radial-gradient(circle 15.941px at 50% -3.331px, #8fcff8 29.808%, #70c4f9 47.356%, #52b9fa 64.904%, #33aefb 82.452%, #15a3fc 100%)",
                        }
                      : undefined
                  }
                >
                  <Img
                    src={s.icon}
                    width={20}
                    height={20}
                    className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2"
                  />
                </span>
                <p
                  className={`font-lyrae leading-[normal] font-medium whitespace-nowrap transition-colors ${
                    active ? "text-[22px] text-white" : "text-[20px] text-grey-500"
                  }`}
                >
                  {s.label}
                </p>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" aria-label={step} className="flex w-full flex-col xl:flex-row min-[1440px]:h-[913px]">
          {/* Triggers → Orshot */}
          <div className="flex shrink-0 flex-col justify-center overflow-hidden border border-white/[0.07] bg-surface px-4 py-8 sm:px-[42px] xl:w-[607px] xl:py-3 xl:pr-0">
            <div className="flex w-full items-center justify-center xl:justify-start">
              <div className="flex w-full max-w-[375px] shrink-0 flex-col gap-[27px] sm:w-[375px]">
                {TRIGGERS.map((t) => (
                  <TriggerCard key={t.name} t={t} />
                ))}
              </div>
              <Img
                src="/figma/trigger-connectors.svg"
                width={188}
                height={427}
                className="hidden h-[427px] w-[188px] shrink-0 sm:block"
              />
            </div>
          </div>

          {/* Rendered outputs */}
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2 overflow-hidden border border-line bg-white/[0.04] px-2 py-2 sm:gap-3 sm:py-3 sm:px-[22px] min-[1440px]:grid-rows-2">
            {WINDOWS.map((layers, i) => (
              <CodeWindow key={i} layers={layers} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
