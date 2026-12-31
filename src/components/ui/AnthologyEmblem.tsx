import { memo, useId } from 'react';

/**
 * Compact Prelude Crystal & Celestial Astrolabe seal for the top command rail.
 */
export const AnthologySealMark = memo(function AnthologySealMark({
  className = 'h-9 w-9',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const crystalGrad = `anth-seal-cry-${uid}`;
  const goldGrad = `anth-seal-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id={crystalGrad} x1="14" y1="5" x2="34" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--anthology-crystal-bright)" />
          <stop offset="44%" stopColor="var(--anthology-crystal-mid)" />
          <stop offset="100%" stopColor="var(--anthology-crystal-deep)" />
        </linearGradient>
        <linearGradient id={goldGrad} x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--anthology-gold-bright)" />
          <stop offset="55%" stopColor="var(--anthology-gold)" />
          <stop offset="100%" stopColor="var(--anthology-gold-deep)" />
        </linearGradient>
      </defs>

      <circle
        cx="24"
        cy="24"
        r="20.5"
        stroke={`url(#${goldGrad})`}
        strokeOpacity="0.48"
        strokeWidth="1.15"
        strokeDasharray="2.5 2.5"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="21"
        ry="7.8"
        transform="rotate(-24 24 24)"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.35"
      />
      <polygon
        points="24,4 34,19 31,34 24,44 17,34 14,19"
        fill={`url(#${crystalGrad})`}
        stroke="var(--anthology-crystal-edge)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon points="24,4 24,24 14,19" fill="var(--anthology-crystal-spec)" fillOpacity="0.72" />
      <polygon points="24,4 34,19 24,24" fill="var(--anthology-crystal-bright)" fillOpacity="0.34" />
      <polygon points="24,14 28.5,24 24,34 19.5,24" fill="var(--anthology-crystal-spec)" fillOpacity="0.88" />
      <path
        d="M24 16.5 L25.2 22.8 L31.5 24 L25.2 25.2 L24 31.5 L22.8 25.2 L16.5 24 L22.8 22.8 Z"
        fill="var(--anthology-core-flare)"
      />
      <path
        d="M5 32.5 A21 7.8 -24 0 0 43 15.5"
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
});

/**
 * Classic sculpted Final Fantasy crystal-lance selection cursor for active menu items.
 */
export function FfMenuCursor({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 18 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M1.5 7 L11.5 1.8 L16.5 7 L11.5 12.2 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M5.5 7 L11.5 4.2 L14.2 7 L11.5 9.8 Z" fill="currentColor" />
    </svg>
  );
}

// 14 subtle orbital star-nodes honoring the 14 Final Fantasy compendiums in the Archive
const ORBITAL_ARCHIVE_NODES = Array.from({ length: 14 }, (_, idx) => {
  const angleDeg = (idx / 14) * 360 - 112;
  const rad = (angleDeg * Math.PI) / 180;
  // Tilted astrolabe ellipse centered at (300, 146), rx=214, ry=74, rot=-18deg
  const rx = 214;
  const ry = 74;
  const lx = Math.cos(rad) * rx;
  const ly = Math.sin(rad) * ry;
  const tilt = (-18 * Math.PI) / 180;
  const x = 300 + lx * Math.cos(tilt) - ly * Math.sin(tilt);
  const y = 146 + lx * Math.sin(tilt) + ly * Math.cos(tilt);
  const isFront = Math.sin(rad) > 0;
  return { idx, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), isFront };
});

// 24 precision astrolabe degree ticks around the outer harmonic ring
const ASTROLABE_TICKS = Array.from({ length: 24 }, (_, idx) => {
  const rad = ((idx * 15 - 90) * Math.PI) / 180;
  const isCardinal = idx % 6 === 0;
  const isMajor = idx % 3 === 0;
  const rOuter = 132;
  const rInner = isCardinal ? 117 : isMajor ? 123 : 127;
  return {
    idx,
    isCardinal,
    isMajor,
    x1: Number((300 + Math.cos(rad) * rInner).toFixed(1)),
    y1: Number((146 + Math.sin(rad) * rInner).toFixed(1)),
    x2: Number((300 + Math.cos(rad) * rOuter).toFixed(1)),
    y2: Number((146 + Math.sin(rad) * rOuter).toFixed(1)),
  };
});

/**
 * Grand Anthology Main-Menu Title Emblem:
 * An open, borderless Final Fantasy Prelude Crystal Archive centerpiece featuring a
 * towering Multi-Faceted Luminous Prelude Mothercrystal and Celestial Astrolabe Ring
 * with 14 orbital compendium star-nodes, physically overlapped/intersected by sculpted
 * wide-tracked `FINAL FANTASY` + tapered crystal blade-rule + `100% PERFECT GAME ARCHIVE`.
 *
 * Adapts seamlessly between Dark (Nocturnal Crystal Archive) and Light (Alabaster Grand Library).
 */
export const AnthologyEmblem = memo(function AnthologyEmblem({
  guideCount,
}: {
  guideCount: number;
}) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `anth-${uid}-${name}`;

  return (
    <div className="anthology-stage relative isolate overflow-x-clip py-2 sm:py-4 lg:py-5">
      {/* OPEN, BORDERLESS PRELUDE CRYSTAL & CELESTIAL ASTROLABE ARTWORK LAYER */}
      <div className="anthology-artwork-wrap mx-auto max-w-[920px]">
        <svg
          viewBox="0 0 920 296"
          fill="none"
          aria-hidden="true"
          focusable="false"
          className="anthology-artwork-svg pointer-events-none block h-auto w-full select-none"
        >
          <defs>
            {/* Feathered atmospheric Prelude luminescence — centered 50%/50%/50% so rim dissolves to 0 */}
            <radialGradient id={id('preludeAura')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--anthology-aura-core)" stopOpacity="0.24" />
              <stop offset="48%" stopColor="var(--anthology-aura-outer)" stopOpacity="0.09" />
              <stop offset="82%" stopColor="var(--anthology-aura-outer)" stopOpacity="0.02" />
              <stop offset="100%" stopColor="var(--anthology-aura-outer)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id={id('goldHalo')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--anthology-gold-bright)" stopOpacity="0.18" />
              <stop offset="56%" stopColor="var(--anthology-gold)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--anthology-gold)" stopOpacity="0" />
            </radialGradient>

            {/* Horizontal edge feather mask so sweeping arcs dissolve cleanly into open canvas */}
            <linearGradient id={id('edgeFade')} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="10%" stopColor="#ffffff" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="88%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <mask id={id('stageMask')}>
              <rect x="0" y="0" width="920" height="296" fill={`url(#${id('edgeFade')})`} />
            </mask>

            {/* Luminous Mothercrystal body & facet gradients */}
            <linearGradient id={id('crystalBody')} x1="235" y1="18" x2="368" y2="274" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-crystal-bright)" />
              <stop offset="32%" stopColor="var(--anthology-crystal-mid)" />
              <stop offset="72%" stopColor="var(--anthology-crystal-deep)" />
              <stop offset="100%" stopColor="var(--anthology-crystal-abyss)" />
            </linearGradient>

            <linearGradient id={id('crystalLeftLit')} x1="242" y1="24" x2="306" y2="168" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-crystal-spec)" stopOpacity="0.95" />
              <stop offset="55%" stopColor="var(--anthology-crystal-bright)" stopOpacity="0.62" />
              <stop offset="100%" stopColor="var(--anthology-crystal-mid)" stopOpacity="0.18" />
            </linearGradient>

            <linearGradient id={id('crystalRightShade')} x1="300" y1="42" x2="364" y2="252" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-crystal-mid)" stopOpacity="0.48" />
              <stop offset="58%" stopColor="var(--anthology-crystal-deep)" stopOpacity="0.68" />
              <stop offset="100%" stopColor="var(--anthology-crystal-abyss)" stopOpacity="0.85" />
            </linearGradient>

            <linearGradient id={id('crystalPrism')} x1="264" y1="92" x2="338" y2="206" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-crystal-spec)" stopOpacity="0.92" />
              <stop offset="48%" stopColor="var(--anthology-crystal-bright)" stopOpacity="0.64" />
              <stop offset="100%" stopColor="var(--anthology-gold-bright)" stopOpacity="0.45" />
            </linearGradient>

            <linearGradient id={id('astrolabeGold')} x1="88" y1="44" x2="540" y2="248" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-gold-deep)" stopOpacity="0.32" />
              <stop offset="28%" stopColor="var(--anthology-gold-bright)" stopOpacity="0.95" />
              <stop offset="58%" stopColor="var(--anthology-gold)" stopOpacity="0.86" />
              <stop offset="86%" stopColor="var(--anthology-crystal-bright)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--anthology-gold-deep)" stopOpacity="0.24" />
            </linearGradient>

            <linearGradient id={id('streamRibbon')} x1="270" y1="146" x2="880" y2="146" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--anthology-crystal-bright)" stopOpacity="0.68" />
              <stop offset="38%" stopColor="var(--anthology-gold)" stopOpacity="0.52" />
              <stop offset="76%" stopColor="var(--anthology-crystal-mid)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--anthology-crystal-mid)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft atmospheric Prelude luminescence */}
          <ellipse cx="300" cy="146" rx="285" ry="136" fill={`url(#${id('preludeAura')})`} />
          <ellipse cx="300" cy="146" rx="164" ry="118" fill={`url(#${id('goldHalo')})`} />

          <g mask={`url(#${id('stageMask')})`}>
            {/* Sweeping Amano-inspired Prelude Light Ribbons extending across the open horizon */}
            <path
              d="M34 198 C148 158 232 108 322 102 C442 94 612 134 892 108"
              stroke={`url(#${id('streamRibbon')})`}
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M52 214 C168 186 244 134 342 132 C474 130 634 176 878 154"
              stroke={`url(#${id('streamRibbon')})`}
              strokeWidth="0.9"
              strokeDasharray="6 6"
              opacity="0.72"
            />
            <path
              d="M84 94 C196 122 254 174 374 182 C516 192 670 156 858 188"
              stroke={`url(#${id('streamRibbon')})`}
              strokeWidth="1.05"
              opacity="0.62"
            />

            {/* Celestial Astrolabe Concentric Harmonic Rings (Back Layer) */}
            <g stroke="var(--anthology-ring-subtle)" fill="none">
              <circle cx="300" cy="146" r="132" strokeWidth="1.1" />
              <circle cx="300" cy="146" r="114" strokeWidth="0.85" strokeDasharray="3 5" />
              <circle cx="300" cy="146" r="94" strokeWidth="0.7" opacity="0.65" />
              {/* Counter-tilted Meridian Armillary Ellipse */}
              <ellipse
                cx="300"
                cy="146"
                rx="168"
                ry="54"
                transform="rotate(24 300 146)"
                stroke="var(--anthology-ring-mid)"
                strokeWidth="0.95"
                strokeDasharray="10 5 2 5"
              />
              {/* Wide Ecliptic Armillary Orbit (Back Half) */}
              <ellipse
                cx="300"
                cy="146"
                rx="214"
                ry="74"
                transform="rotate(-18 300 146)"
                stroke={`url(#${id('astrolabeGold')})`}
                strokeWidth="1.45"
                opacity="0.78"
              />
              <ellipse
                cx="300"
                cy="146"
                rx="224"
                ry="80"
                transform="rotate(-18 300 146)"
                stroke="var(--anthology-ring-subtle)"
                strokeWidth="0.7"
                strokeDasharray="2 7"
              />
            </g>

            {/* 24 Precision Astrolabe Degree Ticks */}
            <g strokeLinecap="round">
              {ASTROLABE_TICKS.map((t) => (
                <line
                  key={t.idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isCardinal ? 'var(--anthology-gold-bright)' : 'var(--anthology-ring-mid)'}
                  strokeOpacity={t.isCardinal ? 0.92 : t.isMajor ? 0.65 : 0.4}
                  strokeWidth={t.isCardinal ? 1.8 : t.isMajor ? 1.15 : 0.8}
                />
              ))}
            </g>

            {/* Cardinal Astrolabe Compass Diamonds */}
            <g fill="var(--anthology-gold-bright)">
              <polygon points="300,8 304.5,14 300,20 295.5,14" />
              <polygon points="300,272 304.5,278 300,284 295.5,278" />
              <polygon points="162,146 168,141.5 174,146 168,150.5" />
              <polygon points="426,146 432,141.5 438,146 432,150.5" />
            </g>

            {/* Back-half Orbital Archive Nodes (among the 14 guides) */}
            {ORBITAL_ARCHIVE_NODES.filter((n) => !n.isFront).map((n) => (
              <circle
                key={n.idx}
                cx={n.x}
                cy={n.y}
                r="2.2"
                fill="var(--anthology-crystal-bright)"
                fillOpacity="0.62"
              />
            ))}

            {/* Flanking Floating Prelude Crystal Shards */}
            <g>
              {/* Upper-left shard */}
              <polygon
                points="212,68 223,90 214,112 204,92"
                fill={`url(#${id('crystalBody')})`}
                fillOpacity="0.66"
                stroke="var(--anthology-crystal-edge)"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polygon points="212,68 214,112 204,92" fill="var(--anthology-crystal-spec)" fillOpacity="0.45" />

              {/* Lower-left shard */}
              <polygon
                points="226,196 236,214 227,232 218,214"
                fill={`url(#${id('crystalBody')})`}
                fillOpacity="0.54"
                stroke="var(--anthology-crystal-edge)"
                strokeWidth="0.85"
                strokeLinejoin="round"
              />

              {/* Upper-right shard */}
              <polygon
                points="382,62 392,82 384,104 374,84"
                fill={`url(#${id('crystalBody')})`}
                fillOpacity="0.62"
                stroke="var(--anthology-crystal-edge)"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polygon points="382,62 384,104 374,84" fill="var(--anthology-crystal-spec)" fillOpacity="0.42" />

              {/* Lower-right shard */}
              <polygon
                points="376,188 387,210 377,234 368,212"
                fill={`url(#${id('crystalBody')})`}
                fillOpacity="0.58"
                stroke="var(--anthology-crystal-edge)"
                strokeWidth="0.85"
                strokeLinejoin="round"
              />
            </g>

            {/* ================================================================
                TOWERING MULTI-FACETED LUMINOUS PRELUDE MOTHERCRYSTAL
               ================================================================ */}
            <g>
              {/* Subtle outer gilded diamond sanctuary frame */}
              <polygon
                points="300,18 374,146 300,274 226,146"
                fill="none"
                stroke="var(--anthology-gold)"
                strokeOpacity="0.34"
                strokeWidth="1"
              />

              {/* Outer Crystal Spire Silhouette */}
              <polygon
                points="300,20 344,78 358,146 340,218 300,274 260,218 242,146 256,78"
                fill={`url(#${id('crystalBody')})`}
                stroke="var(--anthology-crystal-edge)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Upper Crown Light-Catching Facets */}
              <polygon points="300,20 300,118 256,78" fill={`url(#${id('crystalLeftLit')})`} />
              <polygon points="300,20 344,78 300,118" fill="var(--anthology-crystal-bright)" fillOpacity="0.46" />
              <polygon points="256,78 300,118 268,146 242,146" fill="var(--anthology-crystal-spec)" fillOpacity="0.56" />
              <polygon points="344,78 358,146 332,146 300,118" fill={`url(#${id('crystalRightShade')})`} />

              {/* Central Equatorial Prism Planes */}
              <polygon points="300,118 332,146 300,180 268,146" fill={`url(#${id('crystalPrism')})`} />
              <polygon points="242,146 268,146 260,218" fill="var(--anthology-crystal-mid)" fillOpacity="0.52" />
              <polygon points="358,146 340,218 332,146" fill="var(--anthology-crystal-abyss)" fillOpacity="0.62" />

              {/* Lower Pavilion Facets */}
              <polygon points="268,146 300,180 300,274 260,218" fill="var(--anthology-crystal-deep)" fillOpacity="0.66" />
              <polygon points="332,146 340,218 300,274 300,180" fill="var(--anthology-crystal-abyss)" fillOpacity="0.78" />

              {/* Precision Internal Facet Refraction Wireframe */}
              <g stroke="var(--anthology-crystal-spec)" strokeOpacity="0.58" strokeWidth="0.95" strokeLinejoin="round">
                <line x1="300" y1="20" x2="300" y2="274" />
                <polyline points="256,78 300,118 344,78" />
                <polyline points="242,146 268,146 300,118 332,146 358,146" />
                <polyline points="260,218 300,180 340,218" />
                <line x1="268" y1="146" x2="300" y2="180" />
                <line x1="332" y1="146" x2="300" y2="180" />
                <line x1="256" y1="78" x2="268" y2="146" />
                <line x1="344" y1="78" x2="332" y2="146" />
              </g>

              {/* Specular Top-Left Bevel Glint */}
              <polyline
                points="247,140 260,81 299,25"
                stroke="var(--anthology-core-flare)"
                strokeOpacity="0.82"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Luminous Prismatic Heart & Star Cross-Flare */}
              <polygon
                points="300,114 316,146 300,178 284,146"
                fill="var(--anthology-crystal-spec)"
                fillOpacity="0.52"
                stroke="var(--anthology-core-flare)"
                strokeWidth="1.15"
              />
              <path
                d="M300 104 L303.6 141.5 L344 146 L303.6 150.5 L300 188 L296.4 150.5 L256 146 L296.4 141.5 Z"
                fill="var(--anthology-core-flare)"
                fillOpacity="0.92"
              />
              <circle cx="300" cy="146" r="5.5" fill="var(--anthology-core-flare)" />
            </g>

            {/* Front Astrolabe Ecliptic Sweep passing cleanly OVER the lower crystal */}
            <path
              d="M104 212 A214 74 -18 0 0 496 80"
              stroke={`url(#${id('astrolabeGold')})`}
              strokeWidth="2.15"
              strokeLinecap="round"
            />

            {/* Front-half Orbital Archive Star-Nodes (completing all 14 compendium nodes) */}
            {ORBITAL_ARCHIVE_NODES.filter((n) => n.isFront).map((n, i) => (
              <g key={n.idx}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={i % 2 === 0 ? '3.1' : '2.4'}
                  fill={i % 2 === 0 ? 'var(--anthology-gold-bright)' : 'var(--anthology-crystal-spec)'}
                />
                {i % 2 === 0 && (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="6"
                    stroke="var(--anthology-gold-bright)"
                    strokeOpacity="0.35"
                    strokeWidth="0.9"
                  />
                )}
              </g>
            ))}

            {/* Ambient Celestial Starlight Sparkles */}
            <g fill="var(--anthology-gold-bright)" opacity="0.82">
              <path d="M138 66 L140 72 L146 74 L140 76 L138 82 L136 76 L130 74 L136 72 Z" />
              <path d="M474 44 L475.5 49 L480.5 50.5 L475.5 52 L474 57 L472.5 52 L467.5 50.5 L472.5 49 Z" />
              <path d="M742 74 L743.5 78.5 L748 80 L743.5 81.5 L742 86 L740.5 81.5 L736 80 L740.5 78.5 Z" />
              <circle cx="192" cy="236" r="1.7" />
              <circle cx="448" cy="222" r="2" />
              <circle cx="628" cy="64" r="1.6" />
              <circle cx="810" cy="196" r="1.8" />
            </g>
          </g>
        </svg>

        {/* PHYSICALLY OVERLAPPING / INTERSECTING FINAL FANTASY WORDMARK LOCKUP */}
        <div className="anthology-wordmark-overlay">
          <p className="anthology-kicker font-mono text-[11px] font-semibold uppercase tracking-[0.28em]">
            The Crystal Archive
          </p>
          <h1 className="anthology-title font-display font-bold uppercase">
            FINAL FANTASY
          </h1>

          {/* Signature Final Fantasy Tapered Blade-Rule with Central Crystal Finial */}
          <div className="anthology-blade-rule" aria-hidden="true">
            <span className="anthology-blade-line anthology-blade-line-left" />
            <span className="anthology-blade-diamond" />
            <span className="anthology-blade-line anthology-blade-line-right" />
          </div>

          <p className="anthology-subtitle font-display font-semibold uppercase">
            100% Perfect Game Archive
          </p>
        </div>
      </div>

      <p className="anthology-caption mx-auto mt-1 max-w-2xl px-2 text-center text-xs leading-relaxed sm:text-sm">
        {guideCount} bespoke completionist compendiums with unified read-only progress aggregation and single sign-on cloud sync.
      </p>
    </div>
  );
});
