/* Shared building blocks reused across sections. */
import type { CSSProperties, ReactNode } from "react";

type ImgProps = {
  src: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
};

/** Plain <img> for static SVG/PNG assets that must keep their exact intrinsic size. */
export function Img({ src, alt = "", width, height, className, style }: ImgProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      decoding="async"
      draggable={false}
    />
  );
}

/** Page band: hatched 64px gutters (desktop) around a centred 1440px column. */
export function Band({
  tone,
  children,
  className = "",
  id,
}: {
  tone: "dark" | "light";
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={tone === "dark" ? "hatch-dark" : "hatch-light"}>
      <div className={`mx-auto w-full max-w-[1440px] px-3 md:px-8 lg:px-16 ${className}`}>
        {children}
      </div>
    </section>
  );
}

export function MeetIcon({ inverted = false }: { inverted?: boolean }) {
  return (
    <Img
      src="/figma/meet.svg"
      width={16}
      height={16}
      className={`size-4 shrink-0 ${inverted ? "invert" : ""}`}
    />
  );
}

export function BookCallButton({
  tone,
  href = "#book",
}: {
  tone: "light" | "dark";
  href?: string;
}) {
  const styles =
    tone === "light"
      ? "bg-[#fafafa] text-ink hover:bg-white"
      : "bg-ink text-[#fafafa] hover:bg-[#262626]";
  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center rounded-[12px] py-[9px] pr-5 pl-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles}`}
    >
      <span className="flex items-center gap-2 py-[3px]">
        <MeetIcon inverted={tone === "dark"} />
        <span className="font-geist text-[16px] leading-[normal] font-medium whitespace-nowrap">
          Book intro call
        </span>
      </span>
    </a>
  );
}

/** ChatGPT / Claude / n8n tiles shown next to every CTA. */
export function AgentTiles({ tone }: { tone: "light" | "dark" }) {
  const chat = tone === "dark" ? "/figma/chatgpt-hero.svg" : "/figma/chatgpt-light-card.svg";
  const claude = tone === "dark" ? "/figma/claude-tile.svg" : "/figma/claude-tile-light.svg";
  const n8n = tone === "dark" ? "/figma/n8n-tile.svg" : "/figma/n8n-tile-light.svg";
  return (
    <div className="isolate flex items-center gap-[14px]">
      <a
        href="#chatgpt"
        aria-label="Use Orshot from ChatGPT"
        className="z-[3] flex size-[43px] items-center justify-center rounded-[12px] border border-grey-700 bg-[#2b2b2b] transition-transform hover:-translate-y-0.5"
      >
        <Img src={chat} width={24} height={24} className="size-[23.818px]" />
      </a>
      <a
        href="#claude"
        aria-label="Use Orshot from Claude"
        className="relative z-[2] size-[43px] transition-transform hover:-translate-y-0.5"
      >
        <Img src={claude} width={45} height={45} className="absolute inset-[-2.33%] size-[104.66%] max-w-none" />
      </a>
      <a
        href="#n8n"
        aria-label="Use Orshot from n8n"
        className="relative z-[1] size-[43px] transition-transform hover:-translate-y-0.5"
      >
        <Img src={n8n} width={45} height={45} className="absolute inset-[-2.33%] size-[104.66%] max-w-none" />
      </a>
    </div>
  );
}
