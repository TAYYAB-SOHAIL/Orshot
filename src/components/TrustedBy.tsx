import { Img } from "./ui";

type Logo =
  | { name: string; src: string; w: number; h: number; external?: boolean; opacity?: boolean }
  | { name: string; text: string };

const LOGOS: Logo[] = [
  { name: "CreatorCore", src: "/figma/logo-creatorcore.svg", w: 130, h: 24.523, opacity: true },
  { name: "Incubeta", src: "/figma/logo-incubeta.svg", w: 82.38, h: 30, external: true, opacity: true },
  { name: "Cashew", src: "/figma/logo-cashew.svg", w: 130, h: 23.589, external: true },
  { name: "Francis", src: "/figma/logo-francis.svg", w: 99.78, h: 27.267 },
  { name: "260 Sample Sale", src: "/figma/logo-260.svg", w: 130, h: 23.5 },
  { name: "brendi", text: "brendi" },
  { name: "cotera", text: "cotera" },
  { name: "Trainio", src: "/figma/logo-trainio.svg", w: 99.375, h: 30, opacity: true },
  { name: "toolfolio", src: "/figma/logo-toolfolio.svg", w: 130, h: 14.159 },
  { name: "STRIVE", text: "STRIVE" },
  { name: "Plex", src: "/figma/logo-plex.svg", w: 65.1, h: 30, opacity: true },
  { name: "CentroBill", src: "/figma/logo-centrobill.svg", w: 130, h: 22.933 },
];

/* Carousel progress segments; widths are fractions of the 1312px track in Figma. */
const PROGRESS = [
  { w: 341.12, c: "#e4e4e7" },
  { w: 78.72, c: "#ff6a1a" },
  { w: 262.4, c: "#3f3f46" },
  { w: 124.465, c: "#4f8cff" },
  { w: 314.88, c: "#27272a" },
  { w: 78.72, c: "#1e7993" },
  { w: 183.68, c: "#27272a" },
];
const TRACK = PROGRESS.reduce((a, s) => a + s.w, 0);

function LogoCell({ logo }: { logo: Logo }) {
  const external = "external" in logo && logo.external;
  const Tag = external ? "a" : "div";
  return (
    <Tag
      {...(external ? { href: "#", "aria-label": `${logo.name} case study` } : {})}
      className="group relative flex h-20 items-center justify-center overflow-hidden bg-surface-2 sm:h-24"
    >
      {"src" in logo ? (
        <Img
          src={logo.src}
          alt={logo.name}
          width={Math.round(logo.w)}
          height={Math.round(logo.h)}
          className={`max-w-[70%] ${logo.opacity ? "opacity-90" : ""}`}
          style={{ width: logo.w, height: "auto" }}
        />
      ) : (
        <p className="font-geist text-[22px] leading-[normal] font-semibold tracking-[-0.72px] whitespace-nowrap text-grey-400 sm:text-[24px]">
          {logo.text}
        </p>
      )}
      {external && (
        <Img
          src="/figma/arrow-up-right.svg"
          width={14}
          height={14}
          className="absolute top-3 right-3 size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </Tag>
  );
}

export default function TrustedBy() {
  return (
    <div className="flex flex-col items-center bg-surface py-9">
      <div className="w-full max-w-[1312px]">
        {/* Logo grid: 1px gaps on a line-coloured backdrop draw the cell dividers. */}
        <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {LOGOS.map((l) => (
            <LogoCell key={l.name} logo={l} />
          ))}
        </div>

        {/* Proof panel */}
        <div className="flex flex-col overflow-hidden border border-line bg-surface-2 lg:h-[247px] lg:flex-row">
          <div className="flex min-h-[140px] flex-1 border-b border-line lg:border-r lg:border-b-0">
            <div className="flex flex-1 items-center border-r border-line px-5 sm:px-[30px]">
              <div className="flex flex-col gap-3 leading-[normal] whitespace-nowrap">
                <p className="font-geist text-[16px] text-[#a1a1aa] sm:text-[18px]">Trusted by</p>
                <p className="flex items-center gap-3">
                  <span className="font-geist text-[28px] font-medium tracking-[-1.02px] text-[#fafafa] sm:text-[34px]">
                    140+
                  </span>
                  <span className="font-geist text-[16px] text-[#a1a1aa] sm:text-[18px]">teams</span>
                </p>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center gap-2.5 px-4 leading-[normal] whitespace-nowrap">
              <span className="font-geist text-[28px] font-medium tracking-[-1.02px] text-[#fafafa] sm:text-[34px]">
                1.7M+
              </span>
              <span className="font-geist text-[16px] text-[#a1a1aa] sm:text-[18px]">renders</span>
            </div>
          </div>

          <figure className="flex flex-1 flex-col gap-4 bg-surface px-5 py-6 sm:px-8 sm:py-[26px] lg:min-w-[654px]">
            <div className="flex w-full items-center justify-between">
              <span
                aria-hidden
                className="block h-[15.34px] w-[25px] font-geist text-[56px] leading-[0.6] font-semibold text-[#4a4a50]"
              >
                &ldquo;
              </span>
              <Img src="/figma/logo-incubeta.svg" alt="Incubeta" width={80} height={28} className="h-7 w-20 opacity-90" />
            </div>
            <blockquote className="font-suisse text-[20px] leading-[28px] tracking-[0.6px] text-[#fafafa] sm:text-[27px] sm:leading-[34px] sm:tracking-[0.81px]">
              We&apos;re using Orshot as a template builder inside an existing workflow, and the speed of shipping
              features has been impressive.
            </blockquote>
            <figcaption className="flex items-center gap-1.5 font-suisse leading-[normal] whitespace-nowrap">
              <span className="text-[16px] text-[#fafafa] sm:text-[18px]">Michael Ossendrijver</span>
              <span className="text-[14px] text-grey-300 sm:text-[16px]">, CEO,</span>
            </figcaption>
          </figure>
        </div>

        <div className="flex h-[3px] w-full overflow-hidden" aria-hidden>
          {PROGRESS.map((s, i) => (
            <span key={i} className="h-[3px] shrink-0" style={{ width: `${(s.w / TRACK) * 100}%`, background: s.c }} />
          ))}
        </div>
      </div>
    </div>
  );
}
