import { useId, type ReactNode } from "react";
import type { ArtId } from "@/lib/catalog";

export type HolidayColor = "pink" | "blue" | "green" | "yellow";

interface HolidayPalette {
  background: string;
  colors: [string, string, string];
  label: string;
}

export const HOLIDAY_PALETTES: Record<HolidayColor, HolidayPalette> = {
  pink: {
    background: "radial-gradient(ellipse at 50% 85%, #c2185b 0%, #7a1030 45%, #3b0a1c 100%)",
    colors: ["#ff4d6d", "#9d174d", "#d946ef"],
    label: "in red, burgundy and magenta colours",
  },
  blue: {
    background: "radial-gradient(ellipse at 50% 85%, #5aa7ff 0%, #2748a8 48%, #1a1450 100%)",
    colors: ["#8ec5ff", "#2f4fd1", "#8b5cf6"],
    label: "in light blue, dark blue and purple colours",
  },
  green: {
    background: "radial-gradient(ellipse at 50% 85%, #d8e84a 0%, #4a9a3c 45%, #0f4a2a 100%)",
    colors: ["#f5e663", "#8fd16b", "#1f7a46"],
    label: "in yellow, light green and dark green colours",
  },
  yellow: {
    background: "radial-gradient(ellipse at 50% 85%, #ffd23f 0%, #f26b1d 48%, #a3151f 100%)",
    colors: ["#ffe066", "#ff8a1f", "#e63946"],
    label: "in yellow, orange and red colours",
  },
};

interface ProductArtProps {
  id: ArtId;
  /** Accessible description. Omit for purely decorative use. */
  label?: string;
  holiday?: HolidayColor;
}

function Frame({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 1000 700"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Lens({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={25} fill="#101013" stroke="#3b3b42" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={14} fill="#1a2440" />
      <circle cx={cx - 4} cy={cy - 4} r={4} fill="#6f8cff" opacity={0.7} />
    </g>
  );
}

function Laptop({ uid, screen, lid, base }: { uid: string; screen: ReactNode; lid: string; base: [string, string] }) {
  return (
    <g>
      <rect x={235} y={262} width={530} height={345} rx={18} fill={lid} />
      <rect x={249} y={276} width={502} height={317} rx={7} fill="#000" />
      <clipPath id={`${uid}-screen`}>
        <rect x={249} y={276} width={502} height={317} rx={7} />
      </clipPath>
      <g clipPath={`url(#${uid}-screen)`}>{screen}</g>
      <circle cx={500} cy={269} r={2.5} fill="#2b2b2f" />
      <linearGradient id={`${uid}-base`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={base[0]} />
        <stop offset="1" stopColor={base[1]} />
      </linearGradient>
      <path d="M172 607h656l-18 30a14 14 0 0 1-12 7H202a14 14 0 0 1-12-7z" fill={`url(#${uid}-base)`} />
      <path d="M440 607h120a14 14 0 0 1-12 12h-96a14 14 0 0 1-12-12z" fill="#000" opacity={0.28} />
    </g>
  );
}

function HolidayArt({ color, label }: { color: HolidayColor; label?: string }) {
  const uid = useId().replace(/:/g, "");
  const [a, b, c] = HOLIDAY_PALETTES[color].colors;
  return (
    <Frame label={label}>
      <defs>
        <radialGradient id={`${uid}-orb`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="0.35" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
        <linearGradient id={`${uid}-card`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <g className="art-float art-float-2">
        <rect x={150} y={330} width={130} height={250} rx={26} fill={`url(#${uid}-card)`} transform="rotate(-14 215 455)" />
        <rect x={166} y={346} width={98} height={218} rx={16} fill="#000" opacity={0.35} transform="rotate(-14 215 455)" />
      </g>
      <g className="art-float">
        <rect x={720} y={350} width={150} height={170} rx={34} fill={`url(#${uid}-card)`} transform="rotate(12 795 435)" />
        <rect x={738} y={368} width={114} height={134} rx={22} fill="#000" opacity={0.35} transform="rotate(12 795 435)" />
      </g>
      <g className="art-float art-float-3">
        <rect x={760} y={540} width={170} height={110} rx={26} fill={b} opacity={0.9} transform="rotate(-8 845 595)" />
        <circle cx={150} cy={620} r={44} fill={c} opacity={0.9} />
      </g>
      <g className="art-float art-float-3">
        <circle cx={500} cy={500} r={168} fill={`url(#${uid}-orb)`} />
        <rect x={483} y={332} width={34} height={336} fill="#fff" opacity={0.92} />
        <path d="M500 345c-48-72-132-70-124-24 8 44 84 40 124 24zM500 345c48-72 132-70 124-24-8 44-84 40-124 24z" fill="#fff" />
        <path d="M500 345c-30-26-80-30-90-8 10 18 62 18 90 8zM500 345c30-26 80-30 90-8-10 18-62 18-90 8z" fill="#000" opacity={0.08} />
        <circle cx={500} cy={346} r={20} fill="#fff" stroke="#000" strokeOpacity={0.08} strokeWidth={2} />
        <path d="M486 360c-20 40-40 70-56 96M514 360c20 40 40 70 56 96" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" />
      </g>
    </Frame>
  );
}

function Iphone18ProArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-pro`} x1="0" x2="1">
          <stop offset="0" stopColor="#3a3a40" />
          <stop offset="0.5" stopColor="#8a8a94" />
          <stop offset="1" stopColor="#3a3a40" />
        </linearGradient>
        <linearGradient id={`${uid}-body`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4a4a52" />
          <stop offset="0.5" stopColor="#1f1f23" />
          <stop offset="1" stopColor="#0d0d0f" />
        </linearGradient>
      </defs>
      <text x={500} y={640} textAnchor="middle" fontSize={430} fontWeight={800} fill={`url(#${uid}-pro)`} opacity={0.35} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={-8}>
        PRO
      </text>
      {/* the leaning body — geometry shifted 47 units up from the original
          draft so every rotated corner clears the 0-700 floor (the rotated
          bottom-left corner of the unshifted rect reached y=746, clipped flat
          by the viewBox — the session-30 bounds-test catch; height trimmed a
          further 2 units for the stroke extent — the s32 spec: rotated corner
          699.1 + sw/2 exceeded the floor by 0.6) */}
      <g transform="rotate(-7 500 653)">
        <rect x={382} y={215} width={236} height={468} rx={48} fill={`url(#${uid}-body)`} stroke="#5b5b63" strokeWidth={3} />
        <rect x={402} y={235} width={124} height={124} rx={32} fill="#17171a" stroke="#4a4a52" strokeWidth={2} />
        <Lens cx={436} cy={271} />
        <Lens cx={436} cy={325} />
        <Lens cx={492} cy={298} />
        <circle cx={560} cy={253} r={9} fill="#e8e0c8" />
        <circle cx={560} cy={291} r={6} fill="#0b0b0d" />
        <circle cx={500} cy={493} r={26} fill="none" stroke="#9a9aa4" strokeOpacity={0.55} strokeWidth={4} />
        <path d="M392 283c0-40 20-60 20-60" stroke="#fff" strokeOpacity={0.25} strokeWidth={3} fill="none" />
      </g>
    </Frame>
  );
}

function IphoneDuoArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  const icons = ["#ff453a", "#ff9f0a", "#32d74b", "#0a84ff", "#bf5af2", "#64d2ff", "#ffd60a", "#30d158", "#ff375f", "#5e5ce6", "#ac8e68", "#8e8e93"];
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-photo`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffb86b" />
          <stop offset="0.55" stopColor="#ff6b8b" />
          <stop offset="1" stopColor="#5b5bd6" />
        </linearGradient>
        <linearGradient id={`${uid}-frame`} x1="0" x2="1">
          <stop offset="0" stopColor="#f7f6f2" />
          <stop offset="1" stopColor="#d8d6cf" />
        </linearGradient>
      </defs>
      <rect x={215} y={330} width={570} height={360} rx={44} fill={`url(#${uid}-frame)`} stroke="#c3c1ba" strokeWidth={2} />
      <rect x={230} y={345} width={265} height={330} rx={32} fill="#0c0c0f" />
      <rect x={505} y={345} width={265} height={330} rx={32} fill="#0c0c0f" />
      <rect x={242} y={357} width={241} height={306} rx={22} fill={`url(#${uid}-photo)`} />
      <circle cx={380} cy={470} r={34} fill="#fff" opacity={0.85} />
      <path d="M242 600c60-70 120-60 241 20v43H242z" fill="#2c2c6b" opacity={0.7} />
      <rect x={517} y={357} width={241} height={306} rx={22} fill="#1b1b1f" />
      {icons.map((fill, i) => (
        <rect key={fill + i} x={537 + (i % 3) * 68} y={385 + Math.floor(i / 3) * 68} width={52} height={52} rx={13} fill={fill} />
      ))}
      <rect x={494} y={345} width={12} height={330} fill="#bdbbb3" />
    </Frame>
  );
}

/** F-15 (s35): the merged iPhone hero tile's line-up art — the reference's
 * tile shows the burgundy iPhone 18 Pro Max beside the star-white Duo
 * (original art, D1 — the reference's photography is not copied). */
function IphoneLineupArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-max`} x1="0" x2="1">
          <stop offset="0" stopColor="#7a2b30" />
          <stop offset="0.5" stopColor="#4a171c" />
          <stop offset="1" stopColor="#2a0d10" />
        </linearGradient>
        <linearGradient id={`${uid}-maxscreen`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#3a1114" />
          <stop offset="1" stopColor="#611d22" />
        </linearGradient>
        <linearGradient id={`${uid}-duo`} x1="0" x2="1">
          <stop offset="0" stopColor="#f4f2ec" />
          <stop offset="1" stopColor="#d9d6cd" />
        </linearGradient>
        <linearGradient id={`${uid}-duoscreen`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#cfd8e8" />
          <stop offset="1" stopColor="#8ea6c9" />
        </linearGradient>
      </defs>
      {/* the burgundy 18 Pro Max, leaning slightly towards the Duo */}
      <g transform="rotate(-6 330 380)">
        <rect x={230} y={170} width={200} height={420} rx={36} fill={`url(#${uid}-max)`} stroke="#5a1b20" strokeWidth={3} />
        <rect x={250} y={190} width={160} height={380} rx={24} fill={`url(#${uid}-maxscreen)`} />
        <circle cx={330} cy={385} r={54} fill="#f7d9db" opacity={0.22} />
      </g>
      {/* the star-white Duo, standing tall beside it */}
      <g transform="rotate(3 670 380)">
        <rect x={570} y={190} width={200} height={400} rx={36} fill={`url(#${uid}-duo)`} stroke="#c6c2b8" strokeWidth={3} />
        <rect x={590} y={210} width={160} height={360} rx={24} fill={`url(#${uid}-duoscreen)`} />
        <rect x={620} y={250} width={44} height={44} rx={11} fill="#ff9f0a" opacity={0.85} />
        <rect x={676} y={250} width={44} height={44} rx={11} fill="#0a84ff" opacity={0.85} />
        <rect x={620} y={306} width={44} height={44} rx={11} fill="#32d74b" opacity={0.85} />
        <rect x={676} y={306} width={44} height={44} rx={11} fill="#bf5af2" opacity={0.85} />
      </g>
    </Frame>
  );
}

/** F-15 (s35): the (RED) Collection hero tile's seasonal art — a montage of
 * (RED)-finish products (an over-ear headphone, a watch, a small speaker,
 * earbuds on a strap and a key ring, all in the (RED) red family; original
 * art, D1). The s36 audit's M-2: the artLabel's five objects all draw — the
 * earbuds-on-a-strap is the (RED) AirPods Pro 3 with Wrist Strap. */
function RedCollectionArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-band`} x1="0" x2="1">
          <stop offset="0" stopColor="#e33b3f" />
          <stop offset="0.5" stopColor="#c02427" />
          <stop offset="1" stopColor="#8e1719" />
        </linearGradient>
        <linearGradient id={`${uid}-cup`} x1="0" x2="1">
          <stop offset="0" stopColor="#f05256" />
          <stop offset="1" stopColor="#b01f22" />
        </linearGradient>
      </defs>
      {/* the over-ear headphone: headband arc + the two cups */}
      <path d="M340 236v84c0 36 30 66 66 66h188c36 0 66-30 66-66v-84" fill="none" stroke={`url(#${uid}-band)`} strokeWidth={34} strokeLinecap="round" />
      <rect x={276} y={292} width={118} height={158} rx={52} fill={`url(#${uid}-cup)`} stroke="#7c1214" strokeWidth={3} />
      <rect x={606} y={292} width={118} height={158} rx={52} fill={`url(#${uid}-cup)`} stroke="#7c1214" strokeWidth={3} />
      {/* the watch: case + crown + a red strap hint */}
      <rect x={170} y={400} width={104} height={124} rx={30} fill="#e02b2f" stroke="#8e1719" strokeWidth={3} />
      <rect x={182} y={412} width={80} height={100} rx={22} fill="#2a0d10" />
      <circle cx={284} cy={438} r={7} fill="#8e1719" />
      <path d="M205 400c-14-30-14-58 0-84h50c14 26 14 54 0 84" fill="#c02427" opacity={0.85} />
      {/* the small speaker */}
      <rect x={626} y={430} width={132} height={132} rx={44} fill="#e02b2f" stroke="#8e1719" strokeWidth={3} />
      <circle cx={692} cy={496} r={38} fill="#f2797c" opacity={0.5} />
      {/* the key ring: ring + tag */}
      <circle cx={806} cy={258} r={46} fill="none" stroke="#e02b2f" strokeWidth={12} />
      <rect x={784} y={318} width={44} height={84} rx={16} fill="#c02427" stroke="#8e1719" strokeWidth={3} />
      {/* the earbuds on a strap (the s36 audit's M-2 — the artLabel's fifth
          object, the (RED) AirPods Pro 3 with Wrist Strap): two earbuds
          hanging from a connecting strap arc */}
      <path d="M374 590 C 402 538, 498 538, 526 590" fill="none" stroke="#c02427" strokeWidth={10} strokeLinecap="round" />
      <rect x={352} y={586} width={44} height={58} rx={20} fill="#e02b2f" stroke="#8e1719" strokeWidth={3} />
      <circle cx={374} cy={608} r={11} fill="#f2797c" opacity={0.55} />
      <rect x={504} y={586} width={44} height={58} rx={20} fill="#e02b2f" stroke="#8e1719" strokeWidth={3} />
      <circle cx={526} cy={608} r={11} fill="#f2797c" opacity={0.55} />
      <rect x={368} y={640} width={12} height={24} rx={6} fill="#c02427" />
      <rect x={520} y={640} width={12} height={24} rx={6} fill="#c02427" />
    </Frame>
  );
}

function IphoneAirArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-shell`} x1="0" x2="1">
          <stop offset="0" stopColor="#8fb4d4" />
          <stop offset="0.5" stopColor="#e3eef7" />
          <stop offset="1" stopColor="#8fb4d4" />
        </linearGradient>
        <linearGradient id={`${uid}-thin`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#d8d2c6" />
          <stop offset="1" stopColor="#a8a090" />
        </linearGradient>
      </defs>
      {/* the feather-streak field behind the phone */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M120 ${430 + i * 60}c160-${40 - i * 10} 320-${60 + i * 20} 540-${30 + i * 15}`}
          stroke="#c3d4e4"
          strokeOpacity={0.55 - i * 0.12}
          strokeWidth={10 - i * 2}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {/* the ultra-thin phone, edge-on: a narrow profile with a highlight seam */}
      <g>
        <rect x={440} y={190} width={120} height={490} rx={60} fill={`url(#${uid}-shell)`} stroke="#9fb7cc" strokeWidth={3} />
        <rect x={492} y={212} width={16} height={446} rx={8} fill="#ffffff" opacity={0.75} />
        <rect x={466} y={214} width={68} height={442} rx={34} fill={`url(#${uid}-thin)`} opacity={0.25} />
        {/* the side profile: buttons + the thin frame rail */}
        <circle cx={446} cy={320} r={7} fill="#7f9cb4" />
        <circle cx={446} cy={360} r={7} fill="#7f9cb4" />
        <circle cx={554} cy={400} r={7} fill="#7f9cb4" />
        {/* the weight wordmark — the lightness identity */}
        <text x={500} y={672} textAnchor="middle" fontSize={44} fontWeight={800} fill="#9fb7cc" opacity={0.7} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={6}>
          AIR
        </text>
      </g>
    </Frame>
  );
}

function Iphone17Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#c8b6df" />
          <stop offset="0.5" stopColor="#b5ccd8" />
          <stop offset="1" stopColor="#b6c2b1" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f3f0" />
          <stop offset="1" stopColor="#dcdad4" />
        </linearGradient>
      </defs>
      {/* the colourful Lavender/Mist/Sage wall */}
      <rect x={150} y={150} width={700} height={520} rx={36} fill={`url(#${uid}-wall)`} />
      <circle cx={310} cy={300} r={80} fill="#ffffff" opacity={0.18} />
      <circle cx={700} cy={560} r={110} fill="#ffffff" opacity={0.14} />
      {/* the classic front: full-bleed screen, Dynamic Island, colourful body */}
      <g>
        <rect x={370} y={150} width={260} height={500} rx={44} fill={`url(#${uid}-glass)`} stroke="#c9c7c0" strokeWidth={3} />
        <rect x={384} y={164} width={232} height={472} rx={36} fill="#0e0f13" />
        {/* the Dynamic Island */}
        <rect x={456} y={186} width={88} height={26} rx={13} fill="#050507" />
        {/* the wall's colours leak onto the screen — the delightful identity */}
        <rect x={384} y={164} width={232} height={472} rx={36} fill={`url(#${uid}-wall)`} opacity={0.35} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={418 + i * 66} cy={560} r={22} fill={["#e7def4", "#d6e4ec", "#d9e0d4", "#eceae3"][i]} opacity={0.9} />
        ))}
      </g>
    </Frame>
  );
}

function Iphone17eArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-e`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ecc9d3" />
          <stop offset="0.6" stopColor="#f2f1ee" />
          <stop offset="1" stopColor="#d9d7d2" />
        </linearGradient>
        <linearGradient id={`${uid}-screen`} x1="0" x2="1">
          <stop offset="0" stopColor="#1b1d24" />
          <stop offset="1" stopColor="#33363f" />
        </linearGradient>
      </defs>
      {/* the clean value frame — an honest two-tone phone front */}
      <g transform="rotate(-4 500 430)">
        <rect x={390} y={160} width={240} height={490} rx={42} fill={`url(#${uid}-e)`} stroke="#c6c2ba" strokeWidth={3} />
        <rect x={404} y={174} width={212} height={462} rx={32} fill={`url(#${uid}-screen)`} />
        {/* the single-lens camera + the notch-pill */}
        <rect x={478} y={196} width={64} height={24} rx={12} fill="#08090b" />
        {/* the value identity: the essentials, stacked */}
        {[0, 1, 2].map((i) => (
          <rect key={i} x={430} y={330 + i * 66} width={160} height={44} rx={12} fill="#ffffff" opacity={0.14 - i * 0.03} />
        ))}
        <circle cx={500} cy={560} r={30} fill="none" stroke="#f2f1ee" strokeOpacity={0.5} strokeWidth={5} />
      </g>
      <text x={500} y={668} textAnchor="middle" fontSize={34} fontWeight={800} fill="#c9c4bb" opacity={0.8} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={4}>
        17e
      </text>
    </Frame>
  );
}

function Iphone16Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-16`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#3a4c9c" />
          <stop offset="0.55" stopColor="#6f83c9" />
          <stop offset="1" stopColor="#2c3b82" />
        </linearGradient>
        <linearGradient id={`${uid}-lens16`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2a3757" />
          <stop offset="1" stopColor="#0d1120" />
        </linearGradient>
      </defs>
      {/* the classic back: the vertical two-lens camera module + the finish field */}
      <g transform="rotate(5 500 420)">
        <rect x={396} y={150} width={232} height={500} rx={40} fill={`url(#${uid}-16)`} stroke="#2c3b82" strokeWidth={3} />
        {/* the vertical camera module */}
        <rect x={420} y={182} width={86} height={180} rx={22} fill={`url(#${uid}-lens16)`} stroke="#5b6ba8" strokeWidth={2} />
        <Lens cx={463} cy={228} />
        <Lens cx={463} cy={318} />
        {/* the Apple-logo placeholder silhouette */}
        <circle cx={512} cy={470} r={52} fill="#ffffff" opacity={0.85} />
        <path d="M512 448c-14-15-34-12-34-12s-3 20 12 34-12 34-12 34 20 3 34-12c14 15 34 12 34 12s3-20-12-34c15-14 12-34 12-34s-20-3-34 12z" fill="#3a4c9c" opacity={0.35} />
      </g>
      {/* the finish strip — the five measured colours */}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={288 + i * 106} cy={648} r={22} fill={["#3a4c9c", "#7fa8a0", "#f2f1ee", "#ecc0cd", "#1c1c1e"][i]} stroke="#00000018" strokeWidth={2} />
      ))}
    </Frame>
  );
}

function HomeviewArt({ label }: { label?: string }) {
  return (
    <Frame label={label}>
      <path d="M470 585h60l14 80H456z" fill="#c9c9ce" />
      <ellipse cx={500} cy={672} rx={120} ry={16} fill="#b5b5bb" />
      <rect x={290} y={290} width={420} height={300} rx={30} fill="#f6f6f8" stroke="#c7c7cc" strokeWidth={2} />
      <rect x={308} y={308} width={384} height={264} rx={16} fill="#111114" />
      <rect x={326} y={326} width={168} height={110} rx={14} fill="#2c2c34" />
      <text x={410} y={398} textAnchor="middle" fill="#fff" fontSize={52} fontWeight={300} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif">9:41</text>
      <rect x={506} y={326} width={168} height={52} rx={14} fill="#ff9f0a" />
      <rect x={506} y={386} width={80} height={50} rx={14} fill="#0a84ff" />
      <rect x={594} y={386} width={80} height={50} rx={14} fill="#30d158" />
      <rect x={326} y={448} width={348} height={108} rx={14} fill="#1e1e24" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={376 + i * 82} cy={502} r={26} fill={["#ffd60a", "#64d2ff", "#bf5af2", "#ff453a"][i]} opacity={0.9} />
      ))}
    </Frame>
  );
}

function IpadArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ff9bd2" />
          <stop offset="0.5" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect x={250} y={320} width={500} height={370} rx={34} fill="#c9d8e8" stroke="#aebfd1" strokeWidth={2} />
      <rect x={268} y={338} width={464} height={334} rx={18} fill="#0b0b0d" />
      <rect x={278} y={348} width={444} height={314} rx={10} fill={`url(#${uid}-wall)`} />
      <circle cx={400} cy={470} r={90} fill="#fff" opacity={0.28} />
      <circle cx={610} cy={560} r={70} fill="#fff" opacity={0.2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={340 + i * 66} y={610} width={46} height={46} rx={12} fill="#fff" opacity={0.75} />
      ))}
      <circle cx={259} cy={505} r={3} fill="#6b7a8c" />
    </Frame>
  );
}

function IpadProArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-xdr`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#0b0b0d" />
          <stop offset="0.5" stopColor="#1c1c22" />
          <stop offset="1" stopColor="#34343c" />
        </linearGradient>
      </defs>
      <rect x={250} y={310} width={500} height={387} rx={26} fill="#2e2e32" stroke="#232327" strokeWidth={3} />
      <rect x={262} y={322} width={476} height={366} rx={16} fill={`url(#${uid}-xdr)`} />
      {/* the floating pro-stage layers */}
      <rect x={300} y={360} width={180} height={130} rx={10} fill="#5e5e6a" opacity={0.85} />
      <rect x={320} y={380} width={180} height={130} rx={10} fill="#8e8e9a" opacity={0.85} />
      <rect x={340} y={400} width={180} height={130} rx={10} fill="#c8c8d2" opacity={0.9} />
      {/* the Ultra Retina XDR sheen */}
      <path d="M262 660 L738 322 L738 400 L262 688 Z" fill="#fff" opacity={0.06} />
      <path d="M262 560 L738 322 L738 330 L262 620 Z" fill="#64d2ff" opacity={0.12} />
      {/* the Apple Pencil Pro alongside */}
      <rect x={760} y={380} width={16} height={250} rx={8} fill="#f2f1ee" stroke="#c9c9cf" strokeWidth={1.5} />
      <rect x={760} y={380} width={16} height={34} rx={8} fill="#b7a6e3" />
      <circle cx={257} cy={505} r={3} fill="#6b7a8c" />
    </Frame>
  );
}

function IpadAirArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-air`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#b7a6e3" />
          <stop offset="0.5" stopColor="#8fb4d9" />
          <stop offset="1" stopColor="#f2f1ee" />
        </linearGradient>
      </defs>
      <rect x={250} y={310} width={500} height={388} rx={30} fill="#e9edf3" stroke="#c5ccd8" strokeWidth={2} />
      <rect x={266} y={326} width={468} height={358} rx={18} fill="#0b0b0d" />
      <rect x={276} y={336} width={448} height={338} rx={10} fill={`url(#${uid}-air)`} />
      {/* the thin-and-light motion streaks */}
      <path d="M310 600 C 380 560, 460 620, 540 570 S 660 520, 700 560" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M310 630 C 380 590, 460 650, 540 600 S 660 550, 700 590" stroke="#fff" strokeWidth={10} fill="none" opacity={0.2} strokeLinecap="round" />
      <circle cx={420} cy={430} r={70} fill="#fff" opacity={0.3} />
      <circle cx={600} cy={480} r={50} fill="#fff" opacity={0.22} />
      {/* the hovering Magic Keyboard hint below */}
      <rect x={330} y={640} width={340} height={14} rx={7} fill="#6e6e73" opacity={0.6} />
      <circle cx={259} cy={505} r={3} fill="#6b7a8c" />
    </Frame>
  );
}

function IpadMiniArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-mini`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2b2d33" />
          <stop offset="1" stopColor="#5c5f6a" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#64d2ff" stopOpacity={0.5} />
          <stop offset="1" stopColor="#64d2ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* the compact one-hand frame — deliberately smaller than the others,
          on the family baseline (bottom = 698 for the stroke extent — the
          s28 audit L-1 fix, re-trimmed by the s32 stroke-extent spec) */}
      <rect x={330} y={280} width={340} height={418} rx={24} fill={`url(#${uid}-mini)`} stroke="#232327" strokeWidth={3} />
      <rect x={344} y={294} width={312} height={392} rx={14} fill="#0b0b0d" />
      <rect x={354} y={304} width={292} height={372} rx={8} fill={`url(#${uid}-glow)`} />
      {/* the pocketable stack — two minis offset */}
      <rect x={396} y={540} width={210} height={130} rx={14} fill="#f2f1ee" opacity={0.14} transform="rotate(-8 501 605)" />
      {/* the Home-touch dots */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={480 + i * 20} cy={670} r={4} fill="#fff" opacity={0.5} />
      ))}
      <circle cx={337} cy={490} r={3} fill="#6b7a8c" />
    </Frame>
  );
}

function WatchArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-band`} x1="0" x2="1">
          <stop offset="0" stopColor="#2a2a2e" />
          <stop offset="0.5" stopColor="#47474d" />
          <stop offset="1" stopColor="#222226" />
        </linearGradient>
        <linearGradient id={`${uid}-case`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f2cfc2" />
          <stop offset="1" stopColor="#b98b7c" />
        </linearGradient>
      </defs>
      <path d="M418 300l16-86c3-14 14-22 28-22h76c14 0 25 8 28 22l16 86z" fill={`url(#${uid}-band)`} />
      <path d="M418 600l16 78c3 12 14 20 28 20h76c14 0 25-8 28-20l16-78z" fill={`url(#${uid}-band)`} />
      <rect x={385} y={290} width={230} height={320} rx={70} fill={`url(#${uid}-case)`} />
      <rect x={398} y={303} width={204} height={294} rx={58} fill="#000" />
      <rect x={612} y={380} width={14} height={60} rx={7} fill="#c99f90" />
      <text x={420} y={372} fill="#ff453a" fontSize={30} fontWeight={600} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif">72</text>
      <text x={466} y={372} fill="#ff6b61" fontSize={16} fontFamily="'SF Pro Text', Helvetica, Arial, sans-serif">BPM</text>
      <polyline
        points="414,470 450,470 462,430 480,520 498,410 516,500 530,470 586,470"
        fill="none"
        stroke="#ff453a"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={500} cy={545} r={10} fill="#ff453a" opacity={0.85} />
    </Frame>
  );
}

// F-9 (session 29): the four new watch models' art — all geometry inside the
// 0-700 viewBox floor, now pinned by ProductArt.test.tsx (the s29 audit M-1
// found the two Ultra straps' bottom anchors at y=716; the session-30 bounds
// test also caught the pre-existing Series-12 strap at y=708 and the rotated
// Iphone18Pro body corner at y=746 — all four fixed with the test landing).
// uid-scoped gradient ids.
function WatchUltra4Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-case`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4a4a4e" />
          <stop offset="0.5" stopColor="#2b2b2e" />
          <stop offset="1" stopColor="#1a1a1c" />
        </linearGradient>
        <linearGradient id={`${uid}-band`} x1="0" x2="1">
          <stop offset="0" stopColor="#3a3f45" />
          <stop offset="0.5" stopColor="#565d66" />
          <stop offset="1" stopColor="#2e3439" />
        </linearGradient>
      </defs>
      {/* the chunky alpine-style top and bottom loop sections */}
      <path d="M420 296l14-88c4-16 16-24 32-24h88c16 0 28 8 32 24l14 88z" fill={`url(#${uid}-band)`} />
      <path d="M420 604l14 74c4 14 16 22 32 22h88c16 0 28-8 32-22l14-74z" fill={`url(#${uid}-band)`} />
      {/* the rugged flat-sided titanium case */}
      <rect x={372} y={284} width={256} height={332} rx={44} fill={`url(#${uid}-case)`} />
      <rect x={386} y={298} width={228} height={304} rx={34} fill="#060607" />
      {/* the crown guard + action button */}
      <rect x={628} y={396} width={22} height={52} rx={9} fill="#4a4a4e" />
      <rect x={350} y={396} width={20} height={40} rx={9} fill="#ff6a00" />
      {/* the international-orange wayfinder face */}
      <circle cx={500} cy={450} r={86} fill="none" stroke="#ff6a00" strokeWidth={5} opacity={0.9} />
      <text x={500} y={435} textAnchor="middle" fill="#ff9a4d" fontSize={44} fontWeight={700} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif">
        42
      </text>
      <text x={500} y={478} textAnchor="middle" fill="#ff9a4d" fontSize={15} fontFamily="'SF Pro Text', Helvetica, Arial, sans-serif">
        DEPTH
      </text>
      <text x={500} y={502} textAnchor="middle" fill="#8f8f94" fontSize={13} fontFamily="'SF Pro Text', Helvetica, Arial, sans-serif">
        10:09
      </text>
      <polyline
        points="432,556 470,556 482,530 500,582 518,524 534,556 568,556"
        fill="none"
        stroke="#ff6a00"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

function WatchSe3Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-case`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f3f0" />
          <stop offset="1" stopColor="#c9c7c1" />
        </linearGradient>
        <linearGradient id={`${uid}-band`} x1="0" x2="1">
          <stop offset="0" stopColor="#c7d6c3" />
          <stop offset="1" stopColor="#a3bda0" />
        </linearGradient>
      </defs>
      {/* the sport-band lugs, narrower than Ultra's loops */}
      <path d="M432 318l10-62c3-12 12-18 24-18h68c12 0 21 6 24 18l10 62z" fill={`url(#${uid}-band)`} />
      <path d="M432 582l10 62c3 12 12 18 24 18h68c12 0 21-6 24-18l10-62z" fill={`url(#${uid}-band)`} />
      {/* the value case — softer, smaller */}
      <rect x={396} y={306} width={208} height={288} rx={62} fill={`url(#${uid}-case)`} />
      <rect x={408} y={318} width={184} height={264} rx={50} fill="#0a0a0c" />
      <rect x={642} y={380} width={12} height={48} rx={6} fill="#b0aca5" />
      {/* the clean essentials face — three live rings */}
      <circle cx={500} cy={438} r={62} fill="none" stroke="#22d3ee" strokeWidth={14} strokeLinecap="round" strokeDasharray="290 97" transform="rotate(-90 500 438)" opacity={0.95} />
      <circle cx={500} cy={438} r={46} fill="none" stroke="#8fd14f" strokeWidth={14} strokeLinecap="round" strokeDasharray="215 73" transform="rotate(-90 500 438)" opacity={0.95} />
      <circle cx={500} cy={438} r={30} fill="none" stroke="#ff9f0a" strokeWidth={14} strokeLinecap="round" strokeDasharray="141 47" transform="rotate(-90 500 438)" opacity={0.95} />
      <text x={500} y={540} textAnchor="middle" fill="#f2f1ee" fontSize={24} fontWeight={600} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif">
        10:09
      </text>
    </Frame>
  );
}

function WatchHermesSeries12Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-case`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f0d9a8" />
          <stop offset="0.55" stopColor="#d9c7a4" />
          <stop offset="1" stopColor="#b0916b" />
        </linearGradient>
        <linearGradient id={`${uid}-strap`} x1="0" x2="1">
          <stop offset="0" stopColor="#f07f16" />
          <stop offset="0.5" stopColor="#d4620a" />
          <stop offset="1" stopColor="#a84605" />
        </linearGradient>
      </defs>
      {/* the Hermès orange single tour strap */}
      <path d="M438 320l8-66c3-13 13-20 26-20h56c13 0 23 7 26 20l8 66z" fill={`url(#${uid}-strap)`} />
      <path d="M438 580l8 66c3 13 13 20 26 20h56c13 0 23-7 26-20l8-66z" fill={`url(#${uid}-strap)`} />
      {/* the radiant gold case */}
      <rect x={392} y={308} width={216} height={284} rx={58} fill={`url(#${uid}-case)`} />
      <rect x={404} y={320} width={192} height={260} rx={46} fill="#17130e" />
      <rect x={608} y={382} width={14} height={54} rx={7} fill="#d9c7a4" />
      {/* the elegant face with the Clou de Selle motif dots */}
      <text x={500} y={418} textAnchor="middle" fill="#f0d9a8" fontSize={52} fontWeight={600} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={2}>
        10:09
      </text>
      <circle cx={500} cy={462} r={3} fill="#f0d9a8" opacity={0.9} />
      <circle cx={464} cy={486} r={3} fill="#f0d9a8" opacity={0.75} />
      <circle cx={500} cy={494} r={3} fill="#f0d9a8" opacity={0.75} />
      <circle cx={536} cy={486} r={3} fill="#f0d9a8" opacity={0.75} />
      <text x={500} y={530} textAnchor="middle" fill="#f0d9a8" fontSize={14} letterSpacing={3} fontFamily="'SF Pro Text', Helvetica, Arial, sans-serif">
        HERMÈS
      </text>
    </Frame>
  );
}

function WatchHermesUltra4Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-case`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#a8adb2" />
          <stop offset="0.5" stopColor="#8a8f94" />
          <stop offset="1" stopColor="#5f6469" />
        </linearGradient>
        <linearGradient id={`${uid}-links`} x1="0" x2="1">
          <stop offset="0" stopColor="#9ba1a6" />
          <stop offset="0.5" stopColor="#7c8287" />
          <stop offset="1" stopColor="#5b6065" />
        </linearGradient>
      </defs>
      {/* the Grand H link strap — the H-shaped steel links drawn as cells */}
      <path d="M420 300l12-92c3-16 14-24 30-24h76c16 0 27 8 30 24l12 92z" fill={`url(#${uid}-links)`} />
      <path d="M420 600l12 78c3 14 14 22 30 22h76c16 0 27-8 30-22l12-78z" fill={`url(#${uid}-links)`} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={`t${i}`} x={424 + i * 38} y={218} width={30} height={54} rx={8} fill="none" stroke="#c8cdd1" strokeWidth={3} opacity={0.65} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={`b${i}`} x={424 + i * 38} y={540} width={30} height={54} rx={8} fill="none" stroke="#c8cdd1" strokeWidth={3} opacity={0.65} />
      ))}
      {/* the titanium case — flat-sided like the Ultra family */}
      <rect x={376} y={288} width={248} height={324} rx={42} fill={`url(#${uid}-case)`} />
      <rect x={390} y={302} width={220} height={296} rx={32} fill="#0d0e10" />
      <rect x={624} y={398} width={20} height={48} rx={8} fill="#7c8287" />
      {/* the diving-inspired face — the depth gauge arc + orange accents */}
      <circle cx={500} cy={450} r={82} fill="none" stroke="#f07f16" strokeWidth={5} opacity={0.85} strokeDasharray="386 129" transform="rotate(-135 500 450)" />
      <text x={500} y={428} textAnchor="middle" fill="#e8e9eb" fontSize={46} fontWeight={700} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif">
        10:09
      </text>
      <text x={500} y={462} textAnchor="middle" fill="#f07f16" fontSize={14} letterSpacing={2} fontFamily="'SF Pro Text', Helvetica, Arial, sans-serif">
        HERMÈS
      </text>
      <circle cx={500} cy={492} r={4} fill="#f07f16" opacity={0.9} />
      <circle cx={452} cy={450} r={3.5} fill="#e8e9eb" opacity={0.6} />
      <circle cx={548} cy={450} r={3.5} fill="#e8e9eb" opacity={0.6} />
    </Frame>
  );
}

function MacbookProledArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <pattern id={`${uid}-stripes`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <rect width="14" height="14" fill="#101018" />
          <rect width="14" height="3" fill="#ff3d9a" />
          <rect y="4" width="14" height="2" fill="#7c4dff" />
          <rect y="7" width="14" height="4" fill="#22d3ee" />
          <rect y="12" width="14" height="2" fill="#ffd60a" />
        </pattern>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#7c4dff" stopOpacity={0.55} />
          <stop offset="1" stopColor="#000" stopOpacity={0} />
        </radialGradient>
      </defs>
      <Laptop
        uid={uid}
        lid="#26262a"
        base={["#3a3a40", "#1b1b1e"]}
        screen={
          <>
            <rect x={249} y={276} width={502} height={317} fill={`url(#${uid}-glow)`} />
            <text x={500} y={500} textAnchor="middle" fontSize={230} fontWeight={800} fill={`url(#${uid}-stripes)`} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={-6}>
              Pro
            </text>
          </>
        }
      />
    </Frame>
  );
}

function MacbookM6Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="0.55" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <Laptop
        uid={uid}
        lid="#c7c8cc"
        base={["#dcdde0", "#a5a6ab"]}
        screen={
          <>
            <rect x={249} y={276} width={502} height={317} fill={`url(#${uid}-wall)`} />
            <path d="M249 520c110-90 210 30 330-40s130-30 172-10v123H249z" fill="#fb923c" opacity={0.55} />
            <path d="M249 560c120-60 200 20 330-20s120 0 172 10v43H249z" fill="#1e1b4b" opacity={0.5} />
            <rect x={249} y={276} width={502} height={22} fill="#000" opacity={0.25} />
          </>
        }
      />
    </Frame>
  );
}

/** F-6 (session 26): the seven new mac line-up models — each hand-drawn in
 * the established idiom (the D1 typographic-substitute convention: the
 * reference's product photography is not reproduced; the clone's own SVG
 * art carries the card). */
function MacbookNeoArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-screen`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#a8e6e2" />
          <stop offset="0.5" stopColor="#ffd9e0" />
          <stop offset="1" stopColor="#d9d2f5" />
        </linearGradient>
        <linearGradient id={`${uid}-lid`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f0f0f3" />
          <stop offset="1" stopColor="#cfd0d6" />
        </linearGradient>
      </defs>
      <Laptop
        uid={uid}
        lid={`url(#${uid}-lid)`}
        base={["#e2e2e6", "#b0b1b7"]}
        screen={
          <>
            <rect x={249} y={276} width={502} height={317} fill={`url(#${uid}-screen)`} />
            <text x={500} y={480} textAnchor="middle" fontSize={170} fontWeight={800} fill="#3b3b45" fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={-4}>
              Neo
            </text>
            <circle cx={330} cy={560} r={16} fill="#fff" opacity={0.75} />
            <circle cx={500} cy={568} r={22} fill="#fff" opacity={0.75} />
            <circle cx={670} cy={556} r={14} fill="#fff" opacity={0.75} />
          </>
        }
      />
    </Frame>
  );
}

function MacbookAirArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7fb3d5" />
          <stop offset="0.5" stopColor="#b3d9ea" />
          <stop offset="1" stopColor="#eef4f8" />
        </linearGradient>
        <linearGradient id={`${uid}-lid`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f7f7fa" />
          <stop offset="1" stopColor="#d5d5db" />
        </linearGradient>
      </defs>
      <Laptop
        uid={uid}
        lid={`url(#${uid}-lid)`}
        base={["#e8e8ec", "#b8b9bf"]}
        screen={
          <>
            <rect x={249} y={276} width={502} height={317} fill={`url(#${uid}-wall)`} />
            {/* the Air's thin profile: a feather-light wing motif */}
            <path d="M300 560c60-120 150-190 260-210 90-16 150 10 190 60-70-6-140 24-200 80-40 38-84 68-122 84z" fill="#fff" opacity={0.85} />
            <path d="M420 570c40-70 90-110 140-124-30 44-60 84-92 116-16 16-32 26-48 8z" fill="#5b7d99" opacity={0.55} />
            <rect x={249} y={276} width={502} height={20} fill="#fff" opacity={0.35} />
          </>
        }
      />
    </Frame>
  );
}

function ImacArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-desk`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7ec8a9" />
          <stop offset="0.5" stopColor="#a7d8c2" />
          <stop offset="1" stopColor="#e3f2ea" />
        </linearGradient>
      </defs>
      <rect x={230} y={240} width={540} height={330} rx={18} fill="#e8e8ee" stroke="#c9c9cf" strokeWidth={3} />
      <rect x={244} y={254} width={512} height={286} rx={6} fill="#101014" />
      <clipPath id={`${uid}-screen`}>
        <rect x={248} y={258} width={504} height={278} rx={4} />
      </clipPath>
      <g clipPath={`url(#${uid}-screen)`}>
        <rect x={248} y={258} width={504} height={278} fill={`url(#${uid}-desk)`} />
        <circle cx={620} cy={330} r={54} fill="#fff" opacity={0.7} />
        <path d="M248 470c110-60 180 30 290-20s130-40 214-8v94H248z" fill="#5a9e7e" opacity={0.5} />
      </g>
      {/* the chin + the stand */}
      <rect x={230} y={540} width={540} height={30} fill="#dcdce2" />
      <circle cx={500} cy={555} r={5} fill="#9a9aa2" />
      <path d="M470 570h60l10 62h-80z" fill="#cfcfd6" stroke="#bcbcc4" strokeWidth={2} />
      <rect x={400} y={630} width={200} height={14} rx={7} fill="#b5b5bd" />
    </Frame>
  );
}

function MacMiniArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-box`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ededf1" />
          <stop offset="1" stopColor="#c4c5cc" />
        </linearGradient>
        <linearGradient id={`${uid}-front`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b9bac1" />
          <stop offset="1" stopColor="#8f9098" />
        </linearGradient>
      </defs>
      <ellipse cx={500} cy={560} rx={190} ry={26} fill="#d8d8de" opacity={0.7} />
      <rect x={330} y={330} width={340} height={200} rx={22} fill={`url(#${uid}-box)`} stroke="#b9bac1" strokeWidth={2} />
      <rect x={334} y={336} width={332} height={40} rx={14} fill={`url(#${uid}-front)`} opacity={0.8} />
      {/* the front ports: two USB-C + a headphone jack */}
      <rect x={430} y={346} width={34} height={9} rx={4.5} fill="#3a3a40" />
      <rect x={478} y={346} width={34} height={9} rx={4.5} fill="#3a3a40" />
      <circle cx={560} cy={350} r={6} fill="#3a3a40" />
      {/* the subtle top reflection */}
      <path d="M350 338c60-8 240-8 300 0" stroke="#fff" strokeWidth={3} fill="none" opacity={0.6} />
      <rect x={330} y={520} width={340} height={10} rx={5} fill="#a0a1a8" />
    </Frame>
  );
}

function MacStudioArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ececed" />
          <stop offset="1" stopColor="#c6c7cd" />
        </linearGradient>
      </defs>
      <ellipse cx={500} cy={586} rx={150} ry={20} fill="#d8d8de" opacity={0.7} />
      {/* the Studio's taller silhouette: a 7.7-inch square with the dark
          perforated front face */}
      <rect x={360} y={250} width={280} height={330} rx={26} fill={`url(#${uid}-body)`} stroke="#b9bac1" strokeWidth={2} />
      <rect x={366} y={256} width={268} height={318} rx={20} fill="#2a2a30" />
      {/* the perforation lattice */}
      {Array.from({ length: 14 }).map((_, row) =>
        Array.from({ length: 10 }).map((_, col) => (
          <circle key={`${row}-${col}`} cx={396 + col * 23} cy={286 + row * 20} r={2.4} fill="#4a4a52" />
        )),
      )}
      {/* the front ports row above the lattice */}
      <rect x={436} y={266} width={128} height={8} rx={4} fill="#101014" />
      <circle cx={560} cy={560} r={4} fill="#34c759" opacity={0.85} />
      <path d="M375 262c50-6 200-6 250 0" stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />
    </Frame>
  );
}

function StudioDisplayArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8ec7f0" />
          <stop offset="0.55" stopColor="#bcd9ef" />
          <stop offset="1" stopColor="#f0f6fa" />
        </linearGradient>
      </defs>
      <rect x={210} y={230} width={580} height={350} rx={16} fill="#e6e6ec" stroke="#c9c9cf" strokeWidth={3} />
      <rect x={224} y={244} width={552} height={300} rx={6} fill="#0e0e12" />
      <clipPath id={`${uid}-panel`}>
        <rect x={228} y={248} width={544} height={292} rx={4} />
      </clipPath>
      <g clipPath={`url(#${uid}-panel)`}>
        <rect x={228} y={248} width={544} height={292} fill={`url(#${uid}-sky)`} />
        <circle cx={640} cy={320} r={44} fill="#fff" opacity={0.8} />
        <path d="M228 460c130-64 200 26 330-24s150-30 214-2v106H228z" fill="#7fa8c9" opacity={0.45} />
        <rect x={228} y={248} width={544} height={26} fill="#fff" opacity={0.3} />
      </g>
      {/* the slim chin + the tilt-adjustable stand */}
      <rect x={210} y={544} width={580} height={36} fill="#dcdce2" />
      <circle cx={500} cy={562} r={5} fill="#9a9aa2" />
      <path d="M486 580h28l6 40h-40z" fill="#cfcfd6" stroke="#bcbcc4" strokeWidth={2} />
      <rect x={430} y={618} width={140} height={12} rx={6} fill="#b5b5bd" />
    </Frame>
  );
}

function StudioDisplayXdrArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        {/* the XDR bloom: an HDR-style vivid gradient the pro panel evokes */}
        <linearGradient id={`${uid}-xdr`} x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor="#ff5f6d" />
          <stop offset="0.35" stopColor="#ffc37a" />
          <stop offset="0.65" stopColor="#7cf1c2" />
          <stop offset="1" stopColor="#4aa3ff" />
        </linearGradient>
        <radialGradient id={`${uid}-bloom`} cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor="#fff" stopOpacity={0.85} />
          <stop offset="1" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* the narrow-bezel pro panel on the taller pro stand */}
      <rect x={215} y={215} width={570} height={340} rx={14} fill="#dbdbe1" stroke="#bcbcc4" strokeWidth={3} />
      <rect x={231} y={231} width={538} height={308} rx={5} fill="#050507" />
      <clipPath id={`${uid}-hdr`}>
        <rect x={235} y={235} width={530} height={300} rx={3} />
      </clipPath>
      <g clipPath={`url(#${uid}-hdr)`}>
        <rect x={235} y={235} width={530} height={300} fill={`url(#${uid}-xdr)`} />
        <rect x={235} y={235} width={530} height={300} fill={`url(#${uid}-bloom)`} />
        <text x={500} y={395} textAnchor="middle" fontSize={86} fontWeight={800} fill="#fff" opacity={0.92} fontFamily="'SF Pro Display', Helvetica, Arial, sans-serif" letterSpacing={-3}>
          XDR
        </text>
      </g>
      <rect x={215} y={539} width={570} height={16} fill="#cfcfd6" />
      {/* the pro stand: the lattice column + the wide foot */}
      <rect x={482} y={555} width={36} height={62} fill="#9f9fa7" />
      <rect x={404} y={614} width={192} height={14} rx={7} fill="#a8a8b0" />
      <path d="M490 566h20v44h-20z" fill="#7d7d85" opacity={0.5} />
    </Frame>
  );
}

function AirpodsArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-pod`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9d9de" />
        </linearGradient>
      </defs>
      <rect x={395} y={470} width={210} height={190} rx={70} fill={`url(#${uid}-pod)`} stroke="#c6c6cc" strokeWidth={2} />
      <path d="M395 545h210" stroke="#bdbdc4" strokeWidth={3} />
      <circle cx={500} cy={600} r={7} fill="#34c759" />
      {[
        { x: 305, r: -14 },
        { x: 695, r: 14 },
      ].map(({ x, r }) => (
        <g key={x} transform={`rotate(${r} ${x} 400)`}>
          <rect x={x - 17} y={380} width={34} height={160} rx={17} fill={`url(#${uid}-pod)`} stroke="#c6c6cc" strokeWidth={2} />
          <circle cx={x} cy={360} r={52} fill={`url(#${uid}-pod)`} stroke="#c6c6cc" strokeWidth={2} />
          <circle cx={x} cy={372} r={22} fill="#8d8d95" opacity={0.55} />
        </g>
      ))}
    </Frame>
  );
}

// F-11 (session 31): the three new airpods models' art — the AirPods 5
// earbud pair with its wide flat case, the Wireless Charging Case variant
// with its Qi arcs, and the over-ear Max 2 with its canopy band and digital
// crown. All geometry inside the 0-700 viewBox floor, pinned by
// ProductArt.test.tsx (the s30 bounds test, now with own-transform
// handling); uid-scoped gradient ids.
function Airpods5Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-bud`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6d6dc" />
        </linearGradient>
        <linearGradient id={`${uid}-case`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f2f2f4" />
          <stop offset="1" stopColor="#c9c9d0" />
        </linearGradient>
      </defs>
      {/* the earbud pair — heads with speaker grilles, inward-angled stems */}
      {[
        { x: 365, r: -12 },
        { x: 635, r: 12 },
      ].map(({ x, r }) => (
        <g key={x} transform={`rotate(${r} ${x} 310)`}>
          <circle cx={x} cy={310} r={46} fill={`url(#${uid}-bud)`} stroke="#c6c6cc" strokeWidth={2} />
          <circle cx={x} cy={296} r={18} fill="#8d8d95" opacity={0.5} />
          <rect x={x - 15} y={330} width={30} height={150} rx={15} fill={`url(#${uid}-bud)`} stroke="#c6c6cc" strokeWidth={2} />
          <rect x={x - 15} y={382} width={30} height={12} rx={6} fill="#b9b9c1" opacity={0.7} />
        </g>
      ))}
      {/* the wide flat charging case with its seam, hinge and status LED */}
      <rect x={390} y={520} width={220} height={130} rx={44} fill={`url(#${uid}-case)`} stroke="#b5b5bd" strokeWidth={2} />
      <path d="M390 556 h220" stroke="#bcbcc4" strokeWidth={3} />
      <circle cx={500} cy={596} r={7} fill="#34c759" />
      {/* the ANC hint — the two outward sound arcs between the earbuds */}
      <path d="M452 280 a 26 26 0 0 1 26 26" stroke="#8f8f97" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M548 306 a 26 26 0 0 1 26 -26" stroke="#8f8f97" strokeWidth={4} fill="none" strokeLinecap="round" />
    </Frame>
  );
}

function Airpods5CaseArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-bud`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6d6dc" />
        </linearGradient>
        <linearGradient id={`${uid}-wcc`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6f6f8" />
          <stop offset="1" stopColor="#c4c4cc" />
        </linearGradient>
      </defs>
      {/* the Qi wireless charging case — closed, with the charge arcs above */}
      <rect x={440} y={420} width={220} height={160} rx={48} fill={`url(#${uid}-wcc)`} stroke="#b5b5bd" strokeWidth={2} />
      <path d="M440 456 h220" stroke="#bcbcc4" strokeWidth={3} />
      <circle cx={550} cy={514} r={7} fill="#34c759" />
      <path d="M530 400 a 20 20 0 0 1 40 0" stroke="#64d2ff" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M510 400 a 40 40 0 0 1 80 0" stroke="#64d2ff" strokeWidth={5} fill="none" opacity={0.66} strokeLinecap="round" />
      <path d="M490 400 a 60 60 0 0 1 120 0" stroke="#64d2ff" strokeWidth={5} fill="none" opacity={0.33} strokeLinecap="round" />
      {/* the earbud resting beside the case, stem angled inward */}
      <g transform="rotate(-12 320 320)">
        <circle cx={320} cy={320} r={44} fill={`url(#${uid}-bud)`} stroke="#c6c6cc" strokeWidth={2} />
        <circle cx={320} cy={306} r={17} fill="#8d8d95" opacity={0.5} />
        <rect x={305} y={340} width={30} height={140} rx={15} fill={`url(#${uid}-bud)`} stroke="#c6c6cc" strokeWidth={2} />
      </g>
      {/* the USB-C charge port at the case's base */}
      <rect x={536} y={572} width={28} height={10} rx={5} fill="#3a3a40" />
    </Frame>
  );
}

function AirpodsMax2Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-cup`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f2ec" />
          <stop offset="1" stopColor="#b9b2a6" />
        </linearGradient>
        <linearGradient id={`${uid}-band`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e8e4dc" />
          <stop offset="1" stopColor="#a8a29a" />
        </linearGradient>
      </defs>
      {/* the canopy headband — the knit band over the telescoping arms */}
      <path d="M330 330 C330 200 670 200 670 330" stroke={`url(#${uid}-band)`} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M330 330 C330 200 670 200 670 330" stroke="#9c968c" strokeWidth={2} fill="none" opacity={0.5} />
      {/* the telescoping arms down into the cups */}
      <line x1={345} y1={318} x2={345} y2={384} stroke="#8f8f96" strokeWidth={12} strokeLinecap="round" />
      <line x1={655} y1={318} x2={655} y2={384} stroke="#8f8f96" strokeWidth={12} strokeLinecap="round" />
      {/* the two ear cups — the knit cushions with their inner rings */}
      <rect x={278} y={380} width={134} height={216} rx={62} fill={`url(#${uid}-cup)`} stroke="#a29c92" strokeWidth={2} />
      <rect x={588} y={380} width={134} height={216} rx={62} fill={`url(#${uid}-cup)`} stroke="#a29c92" strokeWidth={2} />
      <ellipse cx={345} cy={488} rx={40} ry={74} fill="#8f8f96" opacity={0.35} />
      <ellipse cx={655} cy={488} rx={40} ry={74} fill="#8f8f96" opacity={0.35} />
      {/* the digital crown and the noise button on the right cup's top */}
      <circle cx={672} cy={368} r={14} fill="#d6d2c8" stroke="#8f8f96" strokeWidth={2} />
      <circle cx={638} cy={360} r={9} fill="#d6d2c8" stroke="#8f8f96" strokeWidth={2} />
      {/* the smart case hint resting below — the flattened transport shell */}
      <rect x={430} y={624} width={140} height={44} rx={22} fill="#cfc9bf" stroke="#a29c92" strokeWidth={2} opacity={0.75} />
    </Frame>
  );
}

function VisionArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" x2="1">
          <stop offset="0" stopColor="#3a3d4a" />
          <stop offset="0.5" stopColor="#0f1017" />
          <stop offset="1" stopColor="#3a3d4a" />
        </linearGradient>
      </defs>
      <path d="M300 440c-90 10-120 50-120 80M700 440c90 10 120 50 120 80" stroke="#d6d6da" strokeWidth={26} strokeLinecap="round" fill="none" />
      <rect x={290} y={380} width={420} height={200} rx={100} fill={`url(#${uid}-glass)`} stroke="#c8c8ce" strokeWidth={6} />
      <path d="M340 440c60-24 260-24 320 0" stroke="#fff" strokeOpacity={0.2} strokeWidth={4} fill="none" />
      <rect x={440} y={575} width={120} height={36} rx={18} fill="#d6d6da" />
    </Frame>
  );
}

function TvArt({ label }: { label?: string }) {
  return (
    <Frame label={label}>
      <rect x={340} y={470} width={320} height={110} rx={28} fill="#1c1c1f" stroke="#3a3a3f" strokeWidth={2} />
      <circle cx={500} cy={525} r={5} fill="#34c759" />
      <rect x={440} y={290} width={120} height={170} rx={30} fill="#c9c9ce" />
      <circle cx={500} cy={340} r={30} fill="#aeaeb4" />
    </Frame>
  );
}

// F-10 (session 30): the two new home models' art — the compact woven-mesh
// sphere with its light-touch top plate, and the tall mesh cylinder with its
// backlit touch surface. All geometry inside the 0-700 viewBox floor, pinned
// by ProductArt.test.tsx (the s30 bounds test); uid-scoped gradient ids.
function HomePodMini2Art({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <radialGradient id={`${uid}-sphere`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#f5f5f7" />
          <stop offset="0.55" stopColor="#d9d9de" />
          <stop offset="1" stopColor="#a9a9b0" />
        </radialGradient>
        <linearGradient id={`${uid}-plate`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#3c3c43" />
          <stop offset="1" stopColor="#1c1c20" />
        </linearGradient>
      </defs>
      {/* the woven acoustic sphere — the mesh hinted as light weave lines */}
      <circle cx={500} cy={430} r={180} fill={`url(#${uid}-sphere)`} stroke="#9a9aa2" strokeWidth={3} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={`w${i}`}
          d={`M${352 + i * 26} 400 Q 500 ${340 + i * 30} ${648 - i * 26} 400`}
          stroke="#b9b9c0"
          strokeWidth={2}
          fill="none"
          opacity={0.35}
        />
      ))}
      {/* the light-touch top plate with the volume symbols */}
      <ellipse cx={500} cy={316} rx={116} ry={26} fill={`url(#${uid}-plate)`} />
      <path d="M452 310 a 8 8 0 0 1 -14 -8" stroke="#8e8e96" strokeWidth={4} fill="none" />
      <path d="M548 310 a 8 8 0 0 0 14 -8" stroke="#8e8e96" strokeWidth={4} fill="none" />
      {/* the colour-matched edge glow (the five-finish family hint) */}
      <circle cx={500} cy={430} r={186} fill="none" stroke="#f6d4dd" strokeWidth={5} opacity={0.4} />
    </Frame>
  );
}

function HomePodArt({ label }: { label?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <Frame label={label}>
      <defs>
        <linearGradient id={`${uid}-mesh`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#2f2f36" />
          <stop offset="0.5" stopColor="#4c4c55" />
          <stop offset="1" stopColor="#232329" />
        </linearGradient>
        <linearGradient id={`${uid}-top`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8e8e96" />
          <stop offset="1" stopColor="#5a5a63" />
        </linearGradient>
      </defs>
      {/* the tall mesh-wrapped cylinder */}
      <path d="M392 226 h216 a 26 26 0 0 1 26 26 v322 a 26 26 0 0 1 -26 26 h-216 a 26 26 0 0 1 -26 -26 v-322 a 26 26 0 0 1 26 -26 z" fill={`url(#${uid}-mesh)`} />
      {/* the mesh weave — evenly spaced vertical + horizontal threads */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`v${i}`} x1={388 + i * 32} y1={240} x2={388 + i * 32} y2={580} stroke="#6a6a73" strokeWidth={2} opacity={0.4} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <line key={`h${i}`} x1={382} y1={252 + i * 34} x2={618} y2={252 + i * 34} stroke="#6a6a73" strokeWidth={2} opacity={0.25} />
      ))}
      {/* the backlit touch top — the glow ring and the plus/minus symbols */}
      <ellipse cx={500} cy={226} rx={108} ry={22} fill={`url(#${uid}-top)`} />
      <circle cx={500} cy={226} r={30} fill="none" stroke="#64d2ff" strokeWidth={5} opacity={0.6} />
      <path d="M470 226 h-24 M464 220 l-6 6 6 6" stroke="#d1d1d6" strokeWidth={4} fill="none" />
      <path d="M530 226 h24 M536 220 l6 6 -6 6" stroke="#d1d1d6" strokeWidth={4} fill="none" />
      {/* the Siri Intelligence indicator */}
      <circle cx={500} cy={574} r={9} fill="none" stroke="#64d2ff" strokeWidth={3} opacity={0.7} />
    </Frame>
  );
}

function AirtagArt({ label }: { label?: string }) {
  return (
    <Frame label={label}>
      {[
        [370, 400],
        [630, 400],
        [370, 560],
        [630, 560],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={72} fill="#f4f4f6" stroke="#c9c9ce" strokeWidth={4} />
          <circle cx={cx} cy={cy} r={34} fill="#d7d7dc" />
          <circle cx={cx} cy={cy} r={12} fill="#f4f4f6" />
        </g>
      ))}
    </Frame>
  );
}

function ChargerArt({ label }: { label?: string }) {
  return (
    <Frame label={label}>
      <path d="M500 640c-60 40-220 20-250-60" stroke="#e6e6ea" strokeWidth={14} strokeLinecap="round" fill="none" />
      <circle cx={500} cy={470} r={130} fill="#f6f6f8" stroke="#c9c9ce" strokeWidth={3} />
      <circle cx={500} cy={470} r={96} fill="#e9e9ee" />
      <circle cx={500} cy={470} r={60} fill="none" stroke="#c4c4ca" strokeWidth={3} />
    </Frame>
  );
}

export function ProductArt({ id, label, holiday = "pink" }: ProductArtProps) {
  switch (id) {
    case "holiday":
      return <HolidayArt color={holiday} label={label} />;
    case "iphone-18-pro":
      return <Iphone18ProArt label={label} />;
    case "iphone-duo":
      return <IphoneDuoArt label={label} />;
    case "iphone-lineup":
      return <IphoneLineupArt label={label} />;
    case "red-collection":
      return <RedCollectionArt label={label} />;
    case "iphone-air":
      return <IphoneAirArt label={label} />;
    case "iphone-17":
      return <Iphone17Art label={label} />;
    case "iphone-17e":
      return <Iphone17eArt label={label} />;
    case "iphone-16":
      return <Iphone16Art label={label} />;
    case "homeview":
      return <HomeviewArt label={label} />;
    case "ipad":
      return <IpadArt label={label} />;
    case "ipad-pro":
      return <IpadProArt label={label} />;
    case "ipad-air":
      return <IpadAirArt label={label} />;
    case "ipad-mini":
      return <IpadMiniArt label={label} />;
    case "watch":
      return <WatchArt label={label} />;
    case "watch-ultra-4":
      return <WatchUltra4Art label={label} />;
    case "watch-se-3":
      return <WatchSe3Art label={label} />;
    case "watch-hermes-series-12":
      return <WatchHermesSeries12Art label={label} />;
    case "watch-hermes-ultra-4":
      return <WatchHermesUltra4Art label={label} />;
    case "macbook-proled":
      return <MacbookProledArt label={label} />;
    case "macbook-m6":
      return <MacbookM6Art label={label} />;
    case "macbook-neo":
      return <MacbookNeoArt label={label} />;
    case "macbook-air":
      return <MacbookAirArt label={label} />;
    case "imac":
      return <ImacArt label={label} />;
    case "mac-mini":
      return <MacMiniArt label={label} />;
    case "mac-studio":
      return <MacStudioArt label={label} />;
    case "studio-display":
      return <StudioDisplayArt label={label} />;
    case "studio-display-xdr":
      return <StudioDisplayXdrArt label={label} />;
    case "airpods":
      return <AirpodsArt label={label} />;
    case "airpods-5":
      return <Airpods5Art label={label} />;
    case "airpods-5-case":
      return <Airpods5CaseArt label={label} />;
    case "airpods-max-2":
      return <AirpodsMax2Art label={label} />;
    case "vision":
      return <VisionArt label={label} />;
    case "tv":
      return <TvArt label={label} />;
    case "homepod-mini-2":
      return <HomePodMini2Art label={label} />;
    case "homepod":
      return <HomePodArt label={label} />;
    case "airtag":
      return <AirtagArt label={label} />;
    case "charger":
      return <ChargerArt label={label} />;
  }
  // Exhaustiveness guard (the s28 audit I-2 fix): every ArtId case returns
  // above, so `id` can only be `never` here — a future ArtId without a case
  // fails the build instead of silently rendering undefined.
  const _exhaustive: never = id;
  return _exhaustive;
}
