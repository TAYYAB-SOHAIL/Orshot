import Image from "next/image";
import { AgentTiles, BookCallButton, Img } from "./ui";

const TABS = [
  { id: "no-code", label: "No-code connectors", icon: "/figma/tab-nocode.svg", active: true },
  { id: "code-api", label: "Code & API", icon: "/figma/tab-code.svg" },
  { id: "publish", label: "Publish to socials", icon: "/figma/tab-publish.svg" },
  { id: "ai-agents", label: "AI agents", icon: "/figma/tab-agents.svg", muted: true },
];

const CARDS = [
  {
    id: "no-code",
    eyebrow: "01 / AUTOMATION BUILDERS",
    pixel: "No-code",
    rest: " connectors",
    body: "For automation builders: wire renders into the tools you already build flows in.",
    image: "/figma/feature-1.webp",
    alt: "n8n, Make, Zapier and five more tools feed Orshot, which produces three renders for Instagram, LinkedIn and TikTok.",
  },
  {
    id: "code-api",
    eyebrow: "02 / DEVELOPERS",
    pixel: "Code",
    rest: " & API",
    body: "For developers: render from your stack with a REST API, SDKs and webhooks.",
    image: "/figma/feature-2.webp",
    alt: "REST API, SDKs and webhooks call POST /v1/studio/render; Orshot maps JSON fields photo, title and price into a template.",
  },
  {
    id: "publish",
    eyebrow: "03 / MARKETERS",
    pixel: "Publish",
    rest: " to socials",
    body: "For marketers: push every render straight to your accounts, now or on a schedule.",
    image: "/figma/feature-3.webp",
    alt: "One design is published to Instagram, LinkedIn, TikTok and twelve more channels, now or on a schedule.",
  },
];

export default function Features() {
  return (
    <div className="flex flex-col items-center border-x border-line bg-light">
      <header className="w-full px-4 pt-14 pb-8 sm:px-16 sm:pt-20 sm:pb-10">
        <h2 className="text-center font-montreal text-[32px] leading-[40px] font-medium tracking-[-0.96px] text-ink sm:text-[44px] sm:leading-[60px] sm:tracking-[-1.32px] lg:text-[53px] lg:leading-[72px] lg:tracking-[-1.59px]">
          <span className="font-lyrae">Render</span> from any data source.
          <br />
          Deliver to <span className="text-brand">any destination</span>.
        </h2>
      </header>

      <nav
        aria-label="Delivery options"
        className="no-scrollbar flex h-[72px] w-full overflow-x-auto border-y border-line"
      >
        {TABS.map((t, i) => {
          const Tag = t.muted ? "span" : "a";
          return (
            <Tag
              key={t.id}
              {...(t.muted ? { "aria-disabled": true } : { href: `#${t.id}` })}
              aria-current={t.active ? "true" : undefined}
              className={`relative flex h-full min-w-[220px] flex-1 items-center justify-center gap-3 px-6 py-4 ${
                i > 0 ? "border-l border-line" : ""
              } ${t.muted ? "" : "transition-opacity hover:opacity-80"}`}
            >
              <Img src={t.icon} width={40} height={40} className="size-10 shrink-0" />
              <span
                className={`font-geist text-[18px] leading-[normal] font-medium tracking-[-0.18px] whitespace-nowrap ${
                  t.muted ? "text-[#8c8c8c]" : "text-ink"
                }`}
              >
                {t.label}
              </span>
              {t.active && (
                <>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-grey-200" />
                  <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-[137px] bg-brand" />
                </>
              )}
            </Tag>
          );
        })}
      </nav>

      <div className="flex w-full flex-col gap-6 pt-8 pb-16 sm:pb-[120px]">
        {CARDS.map((c) => (
          <article
            key={c.id}
            id={c.id}
            className="flex scroll-mt-6 flex-col gap-8 border border-line bg-light-card p-5 sm:p-10 xl:min-h-[481px] xl:flex-row xl:items-start xl:gap-12"
          >
            <div className="flex flex-col justify-between gap-8 xl:w-[420px] xl:shrink-0 xl:self-stretch">
              <div className="flex flex-col items-start gap-5">
                <p className="font-gmono text-[12px] leading-[normal] font-medium tracking-[0.72px] whitespace-nowrap text-brand-2">
                  {c.eyebrow}
                </p>
                <h3 className="font-montreal text-[30px] leading-[34px] font-medium text-ink sm:text-[36px]">
                  <span className="font-lyrae">{c.pixel}</span>
                  {c.rest}
                </h3>
                <p className="font-suisse text-[16px] leading-6 text-[#595959] sm:text-[18px]">{c.body}</p>
              </div>
              <div className="hidden flex-wrap items-center gap-[26px] xl:flex">
                <BookCallButton tone="dark" />
                <AgentTiles tone="light" />
              </div>
            </div>

            <div className="relative aspect-[740/379] w-full overflow-hidden rounded-[8px] xl:max-w-[740px] xl:flex-1">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width: 1280px) 740px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-[26px] xl:hidden">
              <BookCallButton tone="dark" />
              <AgentTiles tone="light" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
