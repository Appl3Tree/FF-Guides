import { memo, useId } from 'react';
import type { GuideSlug } from '../../data/guides';

interface GameCardCrestProps {
  slug: GuideSlug;
  className?: string;
}

/**
 * 14 bespoke miniature inline SVG emblem crests matching each guide's exact
 * Phase 4 main-menu symbol. Every gradient/clip ID is scoped with `useId()`
 * so crests can render simultaneously in Continue Playing and the Catalog Grid
 * without SVG ID collisions. All colors use theme-aware CSS custom properties
 * with full Dark (Nocturnal Crystal Archive) + Light (Alabaster Grand Library) contrast.
 */
export const GameCardCrest = memo(function GameCardCrest({
  slug,
  className = 'h-12 w-12',
}: GameCardCrestProps) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `gc-${slug}-${uid}-${name}`;

  switch (slug) {
    // 0. Final Fantasy I — Cornelian Octagonal Bevel & Four Elemental Crystal Orbs
    case 'ff1':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('cornelia')} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0f1d52" />
            </linearGradient>
          </defs>
          <polygon
            points="20,6 44,6 58,20 58,44 44,58 20,58 6,44 6,20"
            fill={`url(#${id('cornelia')})`}
            stroke="#f3c95b"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon
            points="22,11 42,11 53,22 53,42 42,53 22,53 11,42 11,22"
            fill="none"
            stroke="#c7d8ff"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          <line x1="32" y1="18" x2="32" y2="46" stroke="#f3c95b" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="18" y1="32" x2="46" y2="32" stroke="#f3c95b" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="32" cy="18" r="6.5" fill="#34d399" stroke="#ecfdf5" strokeWidth="1.2" />
          <circle cx="46" cy="32" r="6.5" fill="#f87171" stroke="#fef2f2" strokeWidth="1.2" />
          <circle cx="32" cy="46" r="6.5" fill="#38bdf8" stroke="#f0f9ff" strokeWidth="1.2" />
          <circle cx="18" cy="32" r="6.5" fill="#a7f3d0" stroke="#ecfdf5" strokeWidth="1.2" />
          <polygon points="32,26 38,32 32,38 26,32" fill="#f3c95b" stroke="#fffbeb" strokeWidth="1" />
        </svg>
      );
    // 0b. Final Fantasy II — Wild Rose Rebellion Crimson Seal
    case 'ff2':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('wildrose')} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="100%" stopColor="#350916" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('wildrose')})`}
            stroke="#e6b85c"
            strokeWidth="2.2"
          />
          <rect
            x="11"
            y="11"
            width="42"
            height="42"
            rx="6"
            fill="none"
            stroke="#f2d694"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <path
            d="M32 15 C37 19 40 25 36 31 C42 29 47 32 47 37 C47 43 41 47 35 44 C37 49 34 52 32 52 C30 52 27 49 29 44 C23 47 17 43 17 37 C17 32 22 29 28 31 C24 25 27 19 32 15 Z"
            fill="#e11d48"
            stroke="#fde68a"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="4.8" fill="#e6b85c" stroke="#fffbeb" strokeWidth="1" />
        </svg>
      );
    // 0c. Final Fantasy III — Floating Continent Sky-Crystal Prism
    case 'ff3':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('skybg')} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0d4b7a" />
              <stop offset="100%" stopColor="#072138" />
            </linearGradient>
            <linearGradient id={id('prism')} x1="32" y1="12" x2="32" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('skybg')})`}
            stroke="#38bdf8"
            strokeWidth="2.2"
          />
          <path
            d="M14 43 Q22 39 32 42 Q42 39 50 43"
            stroke="#bae6fd"
            strokeOpacity="0.6"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <polygon
            points="32,12 43,32 32,52 21,32"
            fill={`url(#${id('prism')})`}
            stroke="#f0f9ff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="32" y1="12" x2="32" y2="52" stroke="#f0f9ff" strokeOpacity="0.65" strokeWidth="1" />
          <circle cx="17" cy="21" r="3.4" fill="#34d399" stroke="#ecfdf5" strokeWidth="0.9" />
          <circle cx="47" cy="21" r="3.4" fill="#f97316" stroke="#fff7ed" strokeWidth="0.9" />
          <circle cx="17" cy="43" r="3.4" fill="#38bdf8" stroke="#f0f9ff" strokeWidth="0.9" />
          <circle cx="47" cy="43" r="3.4" fill="#facc15" stroke="#fefce8" strokeWidth="0.9" />
        </svg>
      );
    // 0d. Final Fantasy IV — Twin-Moon Baron Paladin Crest
    case 'ff4':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('lunarbg')} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2b1e5c" />
              <stop offset="100%" stopColor="#0e0a24" />
            </linearGradient>
            <linearGradient id={id('blade')} x1="32" y1="11" x2="32" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="55%" stopColor="#e2c675" />
              <stop offset="100%" stopColor="#b48a34" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('lunarbg')})`}
            stroke="#e2c675"
            strokeWidth="2.2"
          />
          <circle cx="43" cy="21" r="7.5" fill="#f43f5e" fillOpacity="0.88" />
          <path
            d="M28 15 A14 14 0 1 0 42 43 A11 11 0 1 1 28 15 Z"
            fill="#a78bfa"
            stroke="#ede9fe"
            strokeWidth="1"
          />
          <path
            d="M32 12 L35.2 35 L32 49 L28.8 35 Z"
            fill={`url(#${id('blade')})`}
            stroke="#fffbeb"
            strokeWidth="1"
          />
          <rect x="24.5" y="34.5" width="15" height="3" rx="1.2" fill="#e2c675" stroke="#fffbeb" strokeWidth="0.8" />
        </svg>
      );
    // 0e. Final Fantasy V — Wind Drake & Four-Crystal Prism Crest
    case 'ff5':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('drakebg')} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f4c46" />
              <stop offset="100%" stopColor="#071f24" />
            </linearGradient>
            <linearGradient id={id('drakewing')} x1="14" y1="14" x2="50" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('drakebg')})`}
            stroke="#34d399"
            strokeWidth="2.2"
          />
          <path
            d="M14 38 C17 21 26 15 32 23 C38 15 47 21 50 38 C43 33 38 35 32 47 C26 35 21 33 14 38 Z"
            fill={`url(#${id('drakewing')})`}
            stroke="#ecfdf5"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon points="32,13 37,26 32,36 27,26" fill="#fef08a" stroke="#fffbeb" strokeWidth="1" />
        </svg>
      );
    // 0f. Final Fantasy VI — Magitek Opera Brass Gear & Esper Crystal Crest
    case 'ff6':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('operabg')} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4c1028" />
              <stop offset="100%" stopColor="#1b0714" />
            </linearGradient>
            <linearGradient id={id('espergem')} x1="22" y1="14" x2="42" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('operabg')})`}
            stroke="#e0b254"
            strokeWidth="2.2"
          />
          <circle cx="32" cy="32" r="20" stroke="#e0b254" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="32" cy="32" r="14.5" stroke="#fde68a" strokeWidth="1.2" opacity="0.7" />
          <polygon
            points="32,13 43,32 32,51 21,32"
            fill={`url(#${id('espergem')})`}
            stroke="#f0f9ff"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon points="32,18 37.5,32 32,46 26.5,32" fill="#e0f2fe" opacity="0.45" />
        </svg>
      );
    // 0g. Final Fantasy VII (1997) — Classic PS1 Royal-Blue & Mako Meteor + Buster Blade Crest
    case 'ff7':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('ps1bg')} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f2c82" />
              <stop offset="100%" stopColor="#040d33" />
            </linearGradient>
            <linearGradient id={id('mako')} x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a7f3d0" />
              <stop offset="55%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="10"
            fill={`url(#${id('ps1bg')})`}
            stroke="#dbeafe"
            strokeWidth="2.2"
          />
          <circle cx="32" cy="34" r="15" fill={`url(#${id('mako')})`} stroke="#ecfdf5" strokeWidth="1.2" />
          <path d="M18 16 L46 44 L40 49 L14 23 Z" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.1" />
          <circle cx="24" cy="24" r="2.2" fill="#34d399" />
          <circle cx="29" cy="29" r="2.2" fill="#38bdf8" />
          <line x1="43" y1="46" x2="50" y2="52" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    // 1. FFVII Remake — Emerald-Mako Meteor & Midgar 8-Sector Ring
    case 'ff7-remake':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('tail')} x1="8" y1="11" x2="50" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-remake-cyan)" stopOpacity="0.25" />
              <stop offset="48%" stopColor="var(--crest-remake-cyan)" />
              <stop offset="100%" stopColor="var(--crest-remake-mako)" />
            </linearGradient>
            <radialGradient id={id('core')} cx="42%" cy="40%" r="58%">
              <stop offset="0%" stopColor="var(--crest-remake-core)" />
              <stop offset="48%" stopColor="var(--crest-remake-mako)" />
              <stop offset="100%" stopColor="var(--crest-remake-deep)" />
            </radialGradient>
          </defs>
          {/* Midgar 8-sector octagonal plate & reactor ring */}
          <g stroke="var(--crest-remake-ring)" strokeWidth="1.05">
            <circle cx="35" cy="34" r="22" strokeDasharray="3 3.5" opacity="0.7" />
            <circle cx="35" cy="34" r="18" opacity="0.52" />
            <polygon points="28,17 42,17 52,27 52,41 42,51 28,51 18,41 18,27" opacity="0.44" />
            <path d="M35 12v6M35 50v6M13 34h6M51 34h6M20 19l4 4M46 45l4 4M50 19l-4 4M24 45l-4 4" opacity="0.45" />
          </g>
          {/* Sweeping Emerald-Mako Meteor Wake */}
          <path
            d="M7 10 C19 20 28 21 41 25 C49 27 55 34 53 43 C51 50 43 54 35 52 C27 50 25 43 21 36 C16 26 11 21 7 10 Z"
            fill={`url(#${id('tail')})`}
            stroke="var(--crest-remake-deep)"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M9 12 C21 23 30 24 40 30 C46 34 48 40 43 45 C36 48 31 41 27 35 C21 26 14 21 9 12 Z"
            fill="var(--crest-remake-mako)"
            fillOpacity="0.88"
          />
          {/* Glowing Mako Core & Four-Point Star Flare */}
          <circle cx="40" cy="40" r="10.5" fill={`url(#${id('core')})`} stroke="var(--crest-remake-cyan)" strokeWidth="1.1" />
          <path
            d="M40 30.5 L41.9 38.1 L49.5 40 L41.9 41.9 L40 49.5 L38.1 41.9 L30.5 40 L38.1 38.1 Z"
            fill="var(--crest-remake-core)"
          />
          <circle cx="40" cy="40" r="2.2" fill="var(--crest-remake-core)" />
        </svg>
      );

    // 2. FFVII Rebirth — Crimson-Amber & Obsidian Twin-Flame Meteor
    case 'ff7-rebirth':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('shell')} x1="12" y1="52" x2="54" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-rebirth-obsidian)" />
              <stop offset="56%" stopColor="var(--crest-rebirth-chrome)" />
              <stop offset="100%" stopColor="var(--crest-rebirth-obsidian)" />
            </linearGradient>
            <linearGradient id={id('crimson')} x1="14" y1="48" x2="56" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-rebirth-crimson)" />
              <stop offset="65%" stopColor="var(--crest-rebirth-crimson-deep)" />
              <stop offset="100%" stopColor="var(--crest-rebirth-crimson)" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id={id('amber')} x1="16" y1="44" x2="57" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-rebirth-amber)" />
              <stop offset="68%" stopColor="var(--crest-rebirth-crimson)" stopOpacity="0.82" />
              <stop offset="100%" stopColor="var(--crest-rebirth-amber)" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {/* Gaia horizon contour rings */}
          <path d="M6 52 Q32 41 58 52" stroke="var(--crest-rebirth-chrome)" strokeOpacity="0.52" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M12 57 Q32 48 52 57" stroke="var(--crest-rebirth-amber)" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" strokeLinecap="round" />
          {/* Sculpted Obsidian-Chrome Twin-Flame Meteor Shell */}
          <path
            d="M20 47 C11 43 8 33 11 25 C14 17 22 13 31 13 C39 13 48 9 57 7 C50 13 45 18 41 22 C47 20 53 19 58 17 C50 24 44 30 39 36 C34 43 26 49 20 47 Z"
            fill={`url(#${id('shell')})`}
            stroke="var(--crest-rebirth-chrome)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          {/* Surging Crimson Flame #1 */}
          <path
            d="M21 44 C14 40 12 32 15 26 C19 19 28 18 36 16 C44 14 50 11 55 9 C47 17 40 24 34 32 C30 38 25 44 21 44 Z"
            fill={`url(#${id('crimson')})`}
          />
          {/* Molten Amber-Gold Flame #2 */}
          <path
            d="M19 39 C17 33 21 26 28 24 C36 22 45 20 55 18 C47 25 40 31 32 37 C27 41 21 42 19 39 Z"
            fill={`url(#${id('amber')})`}
          />
          {/* Glowing Obsidian-Ember Core & Detached Materia Orb */}
          <circle cx="24" cy="34" r="6.5" fill="var(--crest-rebirth-obsidian)" stroke="var(--crest-rebirth-amber)" strokeWidth="1.45" />
          <circle cx="23" cy="33" r="2.6" fill="var(--crest-rebirth-amber)" />
          <circle cx="48" cy="40" r="3.1" fill="var(--crest-rebirth-crimson)" stroke="var(--crest-rebirth-amber)" strokeWidth="1" />
        </svg>
      );

    // 3. FFVII Ever Crisis — Fractured Mako-Crystal Meteor & Diamond Core
    case 'ff7-ever-crisis':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('teal')} x1="9" y1="9" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ec-teal-bright)" />
              <stop offset="56%" stopColor="var(--crest-ec-teal)" />
              <stop offset="100%" stopColor="var(--crest-ec-violet)" />
            </linearGradient>
            <linearGradient id={id('amber')} x1="22" y1="10" x2="57" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ec-amber)" />
              <stop offset="100%" stopColor="var(--crest-ec-teal-bright)" />
            </linearGradient>
          </defs>
          {/* Fractured Mako-Crystal Meteor Shell */}
          <polygon
            points="26,9 38,14 43,27 37,43 23,49 12,40 11,23"
            fill={`url(#${id('teal')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('teal')})`}
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Splintering Luminous Teal & Amber Glass Shards (Meteor Tail) */}
          <polygon points="38,14 56,8 46,21" fill={`url(#${id('amber')})`} fillOpacity="0.82" />
          <polygon points="43,27 58,23 48,35" fill="var(--crest-ec-teal-bright)" fillOpacity="0.72" />
          <polygon points="37,43 52,44 40,52" fill="var(--crest-ec-amber)" fillOpacity="0.68" />
          <polygon points="26,9 31,19 20,21" fill="var(--crest-ec-teal-bright)" fillOpacity="0.4" />
          {/* Razor Horizontal Mako Horizon Slash */}
          <line x1="5" y1="34" x2="59" y2="29.5" stroke="var(--crest-ec-teal-bright)" strokeWidth="1.75" strokeLinecap="round" />
          {/* Central Geometric Diamond Core */}
          <polygon
            points="27,18 37,31 27,44 17,31"
            fill="var(--crest-ec-plate)"
            stroke="var(--crest-ec-teal-bright)"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <polygon points="27,23.5 32.5,31 27,38.5 21.5,31" fill="var(--crest-ec-amber)" />
          <circle cx="27" cy="31" r="1.8" fill="var(--crest-ec-plate)" />
        </svg>
      );

    // 4. FFVIII — Crimson Griever Winged-Lion & Revolver Gunblade
    case 'ff8':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('steel')} x1="12" y1="54" x2="54" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff8-steel-deep)" />
              <stop offset="48%" stopColor="var(--crest-ff8-steel-bright)" />
              <stop offset="100%" stopColor="var(--crest-ff8-steel)" />
            </linearGradient>
            <linearGradient id={id('griever')} x1="10" y1="12" x2="54" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff8-crimson-bright)" />
              <stop offset="100%" stopColor="var(--crest-ff8-crimson-deep)" />
            </linearGradient>
          </defs>
          {/* Crimson Griever Winged-Lion Symmetrical Pinion Cross */}
          <path
            d="M8 20 L24 25 L14 31 L26 33 L18 40 L29 37 L32 45 L35 37 L46 40 L38 33 L50 31 L40 25 L56 20 L38 20 L32 10 L26 20 Z"
            fill={`url(#${id('griever')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('griever')})`}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Griever Geometric Lion Mask Crown */}
          <polygon
            points="32,12 37,22 32,32 27,22"
            fill={`url(#${id('griever')})`}
            fillOpacity="0.72"
            stroke="var(--crest-ff8-steel-bright)"
            strokeWidth="1.05"
          />
          {/* Revolver Gunblade Diagonal Steel Blade */}
          <path
            d="M54 9 L49 23 L26 45 L20 39 L42 16 Z"
            fill={`url(#${id('steel')})`}
            stroke="var(--crest-ff8-steel-bright)"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="25" y1="40" x2="49" y2="15" stroke="var(--crest-ff8-crimson-bright)" strokeWidth="1.15" />
          {/* Notched Revolver Cylinder Chamber */}
          <circle
            cx="22.5"
            cy="42"
            r="6.2"
            fill="var(--crest-ff8-steel-deep)"
            stroke="var(--crest-ff8-steel-bright)"
            strokeWidth="1.6"
          />
          <circle cx="22.5" cy="42" r="2.2" fill="var(--crest-ff8-crimson-bright)" />
          {/* Curved Revolver Grip & Pommel */}
          <path
            d="M18 46.5 L11 54.5 L16.5 57 L22 48.2"
            fill="var(--crest-ff8-steel)"
            stroke="var(--crest-ff8-steel-bright)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Griever Chain Diamond Charm */}
          <polygon points="10,56 12.5,59 10,62 7.5,59" fill="var(--crest-ff8-crimson-bright)" />
        </svg>
      );

    // 5. FFIX — Classic FFIX Crystal-World & Alexandria Steampunk Emblem
    case 'ff9':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('crystal')} x1="22" y1="6" x2="42" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff9-crystal-bright)" />
              <stop offset="45%" stopColor="var(--crest-ff9-crystal)" />
              <stop offset="100%" stopColor="var(--crest-ff9-crystal-deep)" />
            </linearGradient>
            <linearGradient id={id('brass')} x1="8" y1="12" x2="56" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff9-brass-bright)" />
              <stop offset="100%" stopColor="var(--crest-ff9-brass)" />
            </linearGradient>
          </defs>
          {/* Alexandria Steampunk Clockwork Cog Ring */}
          <circle cx="32" cy="34" r="21" stroke={`url(#${id('brass')})`} strokeWidth="3.2" strokeDasharray="4.5 3.8" strokeOpacity="0.68" />
          <circle cx="32" cy="34" r="16.5" stroke={`url(#${id('brass')})`} strokeWidth="1.15" strokeOpacity="0.82" />
          {/* Twin Orbital Moons: Gaia (Azure) & Terra (Crimson) */}
          <circle cx="14" cy="18" r="5" fill="var(--crest-ff9-crystal)" fillOpacity="0.35" stroke="var(--crest-ff9-crystal-bright)" strokeWidth="1.35" />
          <circle cx="50" cy="18" r="4.4" fill="var(--crest-ff9-terra)" fillOpacity="0.48" stroke="var(--crest-ff9-terra)" strokeWidth="1.3" />
          {/* Theatrical Brass Scroll Flourishes */}
          <path d="M12 44 C17 51 24 54 32 54 C40 54 47 51 52 44" stroke={`url(#${id('brass')})`} strokeWidth="1.35" strokeLinecap="round" />
          {/* Iconic Upright Faceted FFIX Crystal */}
          <polygon
            points="32,6 42,22 39,44 32,57 25,44 22,22"
            fill={`url(#${id('crystal')})`}
            stroke="var(--crest-ff9-crystal-bright)"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <polygon points="32,6 32,32 22,22" fill="var(--crest-ff9-shine)" fillOpacity="0.68" />
          <polygon points="32,6 42,22 32,32" fill="var(--crest-ff9-crystal-bright)" fillOpacity="0.3" />
          <line x1="32" y1="6" x2="32" y2="57" stroke="var(--crest-ff9-shine)" strokeOpacity="0.65" strokeWidth="1" />
          <polyline points="22,22 32,29 42,22" stroke="var(--crest-ff9-shine)" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="32" cy="29" r="2.4" fill="var(--crest-ff9-shine)" />
        </svg>
      );

    // 5b. FFX — Spira Pyrefly Sphere & Zanarkand Water-Glyph Crest
    case 'ff10':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <radialGradient id={id('sphere')} cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="var(--crest-ff10-aqua-bright)" />
              <stop offset="55%" stopColor="var(--crest-ff10-aqua)" />
              <stop offset="100%" stopColor="var(--crest-ff10-deep)" />
            </radialGradient>
          </defs>
          {/* Outer Sphere Grid Ring */}
          <circle cx="32" cy="32" r="24" stroke="var(--crest-ff10-aqua)" strokeWidth="1.5" strokeOpacity="0.72" />
          <ellipse
            cx="32"
            cy="32"
            rx="24"
            ry="10.5"
            transform="rotate(-24 32 32)"
            stroke="var(--crest-ff10-pyrefly)"
            strokeWidth="1.4"
            strokeOpacity="0.82"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="24"
            ry="10.5"
            transform="rotate(24 32 32)"
            stroke="var(--crest-ff10-aqua-bright)"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          {/* Besaid Water-Sphere Core */}
          <circle
            cx="32"
            cy="32"
            r="12.5"
            fill={`url(#${id('sphere')})`}
            stroke="var(--crest-ff10-aqua-bright)"
            strokeWidth="1.4"
          />
          {/* Zanarkand Wave Crest */}
          <path
            d="M22 33 C26 28 30 37 34 32 C37 28 40 30 42 33"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.92"
          />
          {/* Floating Pyrefly Motes */}
          <circle cx="14" cy="19" r="2.2" fill="var(--crest-ff10-pyrefly)" />
          <circle cx="51" cy="21" r="1.9" fill="var(--crest-ff10-aqua-bright)" />
          <circle cx="48" cy="46" r="2.2" fill="var(--crest-ff10-pyrefly)" />
          <circle cx="17" cy="45" r="1.7" fill="var(--crest-ff10-aqua-bright)" />
        </svg>
      );

    // 5c. FFX-2 — Gullwings Celsius Wing & Y-R-P Tri-Dressphere Crest
    case 'ff10-2':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('wing')} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--crest-ff102-cyan)" />
              <stop offset="55%" stopColor="var(--crest-ff102-magenta)" />
              <stop offset="100%" stopColor="var(--crest-ff102-amber)" />
            </linearGradient>
          </defs>
          {/* Outer Garment Grid Ring */}
          <circle cx="32" cy="32" r="24" stroke={`url(#${id('wing')})`} strokeWidth="1.6" strokeOpacity="0.88" />
          {/* Swept Gullwing Arcs */}
          <path
            d="M11 28 C19 18 26 24 32 32 C38 24 45 18 53 28 C44 26 38 30 32 37 C26 30 20 26 11 28 Z"
            fill={`url(#${id('wing')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('wing')})`}
            strokeWidth="1.4"
          />
          {/* Y-R-P Tri-Sphere Nodes */}
          <circle cx="32" cy="18" r="4.8" fill="var(--crest-ff102-cyan)" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="20" cy="41" r="4.8" fill="var(--crest-ff102-amber)" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="44" cy="41" r="4.8" fill="var(--crest-ff102-magenta)" stroke="#ffffff" strokeWidth="1.2" />
          {/* Triangle Garment Grid Links */}
          <path
            d="M32 23 L23 37 L41 37 Z"
            stroke="var(--crest-ff102-cyan)"
            strokeWidth="1.25"
            strokeOpacity="0.82"
          />
          <circle cx="32" cy="33" r="3" fill="#ffffff" fillOpacity="0.92" />
        </svg>
      );

    // 5d. FFXII: TZA — Archadian Judge Magister Helm & 12-Point Zodiac Compass Crest
    case 'ff12':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('judge')} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--crest-ff12-gold-bright)" />
              <stop offset="60%" stopColor="var(--crest-ff12-gold)" />
              <stop offset="100%" stopColor="var(--crest-ff12-bronze)" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" stroke={`url(#${id('judge')})`} strokeWidth="1.6" />
          <path
            d="M18 22 L32 10 L46 22 L42 46 L32 54 L22 46 Z"
            fill="var(--crest-ff12-gambit)"
            fillOpacity="0.2"
            stroke={`url(#${id('judge')})`}
            strokeWidth="1.7"
          />
          <path
            d="M12 25 C19 19 24 21 32 26 C40 21 45 19 52 25 C45 27 39 30 32 34 C25 30 19 27 12 25 Z"
            fill={`url(#${id('judge')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('judge')})`}
            strokeWidth="1.3"
          />
          <path
            d="M24 31 L32 27 L40 31 M25 39 L32 42 L39 39"
            stroke="var(--crest-ff12-gambit)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="32" cy="34" r="3" fill="var(--crest-ff12-gold-bright)" />
        </svg>
      );

    // 6. FFXIII — Cocoon Crystal-Shell Sphere & Gran Pulse Pillar
    case 'ff13':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <radialGradient id={id('shell')} cx="38%" cy="32%" r="64%">
              <stop offset="0%" stopColor="var(--crest-ff13-pearl)" stopOpacity="0.92" />
              <stop offset="52%" stopColor="var(--crest-ff13-azure)" stopOpacity="0.44" />
              <stop offset="100%" stopColor="var(--crest-ff13-violet)" stopOpacity="0.72" />
            </radialGradient>
            <linearGradient id={id('pillar')} x1="18" y1="58" x2="46" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff13-violet)" stopOpacity="0.48" />
              <stop offset="58%" stopColor="var(--crest-ff13-azure)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--crest-ff13-pearl)" />
            </linearGradient>
          </defs>
          {/* Tilted Cocoon Orbital Trajectories */}
          <ellipse
            cx="29"
            cy="23"
            rx="24"
            ry="8.5"
            transform="rotate(-22 29 23)"
            stroke="var(--crest-ff13-line)"
            strokeOpacity="0.82"
            strokeWidth="1.25"
          />
          <ellipse
            cx="29"
            cy="23"
            rx="19"
            ry="9.5"
            transform="rotate(24 29 23)"
            stroke="var(--crest-ff13-line)"
            strokeOpacity="0.38"
            strokeWidth="0.95"
            strokeDasharray="2.5 3"
          />
          {/* Cocoon Faceted Crystal-Shell Sphere */}
          <circle
            cx="29"
            cy="23"
            r="14.5"
            fill={`url(#${id('shell')})`}
            stroke="var(--crest-ff13-line)"
            strokeWidth="1.5"
          />
          <polygon points="29,12 35,23 29,34 23,23" fill="var(--crest-ff13-pearl)" fillOpacity="0.48" stroke="var(--crest-ff13-line)" strokeWidth="1.1" />
          <line x1="29" y1="12" x2="29" y2="34" stroke="var(--crest-ff13-pearl)" strokeWidth="1" />
          <path d="M18 18 A12 12 0 0 1 35 12" stroke="var(--crest-ff13-pearl)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Ascending Crystalline Gran Pulse Hooked Pillar */}
          <path
            d="M11 55 L28 51 L38 44 L34 39 L44 41.5 L48 49.5 L57 54 L38 58 Z"
            fill={`url(#${id('pillar')})`}
            stroke="var(--crest-ff13-line)"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M38 44 L44 41.5 L48 49.5 L39 58 M28 51 L39 58" stroke="var(--crest-ff13-pearl)" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );

    // 7. FFXIII-2 — Twin Opposing Chaos/Valkyrie Wings & Historia Crux Gate Ring
    case 'ff13-2':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('ring')} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff132-rose)" />
              <stop offset="50%" stopColor="var(--crest-ff132-magenta)" />
              <stop offset="100%" stopColor="var(--crest-ff132-cyan)" />
            </linearGradient>
            <linearGradient id={id('chaos')} x1="10" y1="12" x2="31" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff132-chaos-deep)" />
              <stop offset="100%" stopColor="var(--crest-ff132-magenta)" />
            </linearGradient>
            <linearGradient id={id('valk')} x1="54" y1="12" x2="33" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff132-rose)" />
              <stop offset="100%" stopColor="var(--crest-ff132-cyan)" />
            </linearGradient>
          </defs>
          {/* Historia Crux Concentric Gate Rings */}
          <circle cx="32" cy="32" r="26" stroke={`url(#${id('ring')})`} strokeWidth="1.75" />
          <circle cx="32" cy="32" r="20" stroke="var(--crest-ff132-magenta)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <ellipse cx="32" cy="32" rx="26" ry="9" transform="rotate(-24 32 32)" stroke={`url(#${id('ring')})`} strokeWidth="1.2" strokeOpacity="0.82" />
          {/* Cardinal Etro Dial Ticks */}
          <path d="M32 6v4.5M32 53.5V58M6 32h4.5M53.5 32H58" stroke="var(--crest-ff132-cyan)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Left Opposing Chaos Wing */}
          <path
            d="M11 12 C16 21 21 27 29 31 C22 34 18 40 17 51 C14 40 12 32 9 24 C12 25 13 21 11 12 Z"
            fill={`url(#${id('chaos')})`}
          />
          {/* Right Opposing Valkyrie Wing & Crystal Blade */}
          <path
            d="M53 12 C48 21 43 27 35 31 C42 34 46 40 47 51 C50 40 52 32 55 24 C52 25 51 21 53 12 Z"
            fill={`url(#${id('valk')})`}
          />
          <line x1="49" y1="15" x2="36" y2="36" stroke="var(--crest-ff132-light)" strokeWidth="1.65" strokeLinecap="round" />
          {/* Central Temporal Diamond Core */}
          <polygon
            points="32,20 40,32 32,44 24,32"
            fill={`url(#${id('ring')})`}
            stroke="var(--crest-ff132-light)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="2.5" fill="var(--crest-ff132-light)" />
        </svg>
      );

    // 8. Lightning Returns: FFXIII — 13-Roman-Numeral Gothic Doomsday Clockface & Lightning Arc
    case 'ff13-lr': {
      const clockTicks = Array.from({ length: 13 }, (_, idx) => {
        const rad = (((idx / 13) * 360 - 90) * Math.PI) / 180;
        const isThirteenth = idx === 0;
        return {
          idx,
          isThirteenth,
          x1: Number((32 + Math.cos(rad) * (isThirteenth ? 17.5 : 19.5)).toFixed(1)),
          y1: Number((32 + Math.sin(rad) * (isThirteenth ? 17.5 : 19.5)).toFixed(1)),
          x2: Number((32 + Math.cos(rad) * 24).toFixed(1)),
          y2: Number((32 + Math.sin(rad) * 24).toFixed(1)),
        };
      });
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('brass')} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-lr-brass-bright)" />
              <stop offset="100%" stopColor="var(--crest-lr-brass)" />
            </linearGradient>
            <linearGradient id={id('bolt')} x1="48" y1="8" x2="18" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-lr-brass-bright)" />
              <stop offset="48%" stopColor="var(--crest-lr-crimson)" />
              <stop offset="100%" stopColor="var(--crest-lr-crimson-deep)" />
            </linearGradient>
          </defs>
          {/* Ornate Gothic Doomsday Clockwork Bezel */}
          <circle cx="32" cy="32" r="26" stroke={`url(#${id('brass')})`} strokeWidth="1.8" />
          <circle cx="32" cy="32" r="21.5" stroke="var(--crest-lr-brass)" strokeOpacity="0.48" strokeWidth="0.95" />
          <circle cx="32" cy="32" r="14.5" stroke="var(--crest-lr-brass)" strokeOpacity="0.35" strokeWidth="0.9" strokeDasharray="2 2.5" />
          {/* 13 Calibrated Roman-Hour Ticks (XIII at 12 o'clock highlighted in crimson) */}
          {clockTicks.map((t) => (
            <line
              key={t.idx}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isThirteenth ? 'var(--crest-lr-crimson)' : 'var(--crest-lr-brass-bright)'}
              strokeWidth={t.isThirteenth ? '2.5' : '1.25'}
              strokeLinecap="round"
            />
          ))}
          {/* XIII Apex Diamond Marker */}
          <polygon points="32,3 35,6.5 32,10 29,6.5" fill="var(--crest-lr-crimson)" />
          {/* Sweeping Gilt Cathedral Clock Hands */}
          <path d="M32 32 L32 15" stroke="var(--crest-lr-brass-bright)" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M32 32 L45 25" stroke="var(--crest-lr-brass)" strokeWidth="1.5" strokeLinecap="round" />
          {/* Fractured Crimson-Gold Lightning Arc slashing across the dial */}
          <path
            d="M47 9 L33 27 L41 29 L20 54 L27 35 L19 33 Z"
            fill={`url(#${id('bolt')})`}
            stroke="var(--crest-lr-brass-bright)"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="2.6" fill="var(--crest-lr-brass-bright)" />
        </svg>
      );
    }

    // 9. FFXV — Nocturnal Lucis Crown, Astral Ring & Crossed Engine Blades
    case 'ff15':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('crescent')} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff15-astral)" />
              <stop offset="100%" stopColor="var(--crest-ff15-gold)" />
            </linearGradient>
          </defs>
          {/* Outer Astral Ring */}
          <circle cx="32" cy="32" r="26" stroke="var(--crest-ff15-astral)" strokeOpacity="0.62" strokeWidth="1.45" />
          <circle cx="32" cy="32" r="22" stroke="var(--crest-ff15-gold)" strokeOpacity="0.32" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Nocturnal Crescent Moon */}
          <path
            d="M27.5 11.5 A20.5 20.5 0 1 0 49 46.5 A15.8 15.8 0 1 1 27.5 11.5 Z"
            fill={`url(#${id('crescent')})`}
            fillOpacity="0.3"
            stroke="var(--crest-ff15-astral)"
            strokeWidth="1.35"
          />
          {/* Crossed Lucian Engine Blades */}
          <path d="M16 48 L48 16 M48 48 L16 16" stroke="var(--crest-ff15-silver)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15 43 L21 49 M49 43 L43 49" stroke="var(--crest-ff15-gold)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Multi-Spired Crown of Lucis */}
          <path
            d="M20 40 L22.5 26.5 L27.5 32.5 L32 22 L36.5 32.5 L41.5 26.5 L44 40 Z"
            fill="var(--crest-ff15-plate)"
            stroke="var(--crest-ff15-gold)"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <line x1="20" y1="43.5" x2="44" y2="43.5" stroke="var(--crest-ff15-gold)" strokeWidth="1.7" strokeLinecap="round" />
          {/* Gleaming 4-Point Astral Star */}
          <path d="M32 10 L33.6 14.4 L38 16 L33.6 17.6 L32 22 L30.4 17.6 L26 16 L30.4 14.4 Z" fill="var(--crest-ff15-astral)" />
        </svg>
      );

    // 10. FFXVI — Opposing Phoenix & Ifrit Flame-Wings + Mothercrystal
    case 'ff16':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('phoenix')} x1="6" y1="10" x2="31" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff16-phoenix-tip)" />
              <stop offset="55%" stopColor="var(--crest-ff16-phoenix-gold)" />
              <stop offset="100%" stopColor="var(--crest-ff16-phoenix-ember)" />
            </linearGradient>
            <linearGradient id={id('ifrit')} x1="58" y1="12" x2="33" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff16-ifrit-flare)" />
              <stop offset="52%" stopColor="var(--crest-ff16-ifrit-crimson)" />
              <stop offset="100%" stopColor="var(--crest-ff16-ifrit-dark)" />
            </linearGradient>
            <linearGradient id={id('crystal')} x1="32" y1="9" x2="32" y2="55" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ff16-crystal-top)" />
              <stop offset="100%" stopColor="var(--crest-ff16-crystal-deep)" />
            </linearGradient>
          </defs>
          {/* Valisthean Astrolabe Ring & Heraldic Gold Diamond */}
          <circle cx="32" cy="32" r="25" stroke="var(--crest-ff16-ring)" strokeOpacity="0.48" strokeWidth="1.15" />
          <polygon points="32,8 46,32 32,56 18,32" stroke="var(--crest-ff16-ring)" strokeOpacity="0.6" strokeWidth="1.1" />
          {/* Left Opposing Golden-Ember Phoenix Flame-Wing */}
          <path
            d="M8 15 C15 16 22 21 28 29 C21 28 15 26 9 27 C15 32 21 35 27 37 C19 40 14 45 11 52 C19 49 25 45 29 40 C26 32 22 22 8 15 Z"
            fill={`url(#${id('phoenix')})`}
          />
          {/* Right Opposing Jagged Obsidian-Crimson Ifrit Flame-Wing & Horn */}
          <path
            d="M56 14 L46 23 L54 26 L42 33 L55 39 L43 43 L52 52 C44 50 38 45 35 39 C38 30 43 21 56 14 Z"
            fill={`url(#${id('ifrit')})`}
          />
          {/* Central Faceted Mothercrystal Spire */}
          <polygon
            points="32,10 38.5,31 32,54 25.5,31"
            fill={`url(#${id('crystal')})`}
            stroke="var(--crest-ff16-ring)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <polygon points="32,10 32,54 25.5,31" fill="var(--crest-ff16-crystal-top)" fillOpacity="0.48" />
          <polygon points="32,26 35.5,32 32,38 28.5,32" fill="var(--crest-ff16-phoenix-tip)" />
        </svg>
      );

    // 11. World of Final Fantasy — Grymoire Crystal-Key & S/M/L Mirage-Stack Crest
    case 'woff':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('key')} x1="16" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-woff-gold-bright)" />
              <stop offset="100%" stopColor="var(--crest-woff-gold)" />
            </linearGradient>
          </defs>
          {/* Storybook Double-Stitched Prismarium Wreath */}
          <circle cx="32" cy="32" r="26" stroke="var(--crest-woff-gold)" strokeWidth="1.5" strokeOpacity="0.55" />
          <circle cx="32" cy="32" r="22.5" stroke="var(--crest-woff-sky)" strokeWidth="1" strokeDasharray="3.5 3" strokeOpacity="0.6" />
          {/* Grymoire Crystal-Key Vertical Spine & Ornate Key Bit */}
          <circle cx="32" cy="13" r="6" stroke={`url(#${id('key')})`} strokeWidth="2.1" />
          <line x1="32" y1="19" x2="32" y2="55" stroke={`url(#${id('key')})`} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 47 H40 M32 52 H37.5" stroke={`url(#${id('key')})`} strokeWidth="2.1" strokeLinecap="round" />
          {/* Stacked S / M / L Prismatic Mirage-Totem Tiers */}
          {/* L (Large Base Tier — Gold) */}
          <polygon
            points="16,44 32,37 48,44 32,51"
            fill="var(--crest-woff-gold)"
            fillOpacity="0.34"
            stroke="var(--crest-woff-gold)"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          {/* M (Medium Middle Tier — Royal Sky) */}
          <polygon
            points="20,33 32,27 44,33 32,39"
            fill="var(--crest-woff-sky)"
            fillOpacity="0.4"
            stroke="var(--crest-woff-sky)"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          {/* S (Small Crown Tier — Rose Coral) */}
          <polygon
            points="24.5,23 32,18 39.5,23 32,28"
            fill="var(--crest-woff-rose)"
            fillOpacity="0.48"
            stroke="var(--crest-woff-rose)"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          {/* Whimsical Moogle-Pom Star Crown */}
          <circle cx="32" cy="13" r="2.2" fill="var(--crest-woff-rose)" />
        </svg>
      );

    // 12. Final Fantasy Type-0 HD — Vermilion Calligraphy Brush-Circle `0` & Orience Cog
    case 'ff-type-0':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          {/* Engraved Orience Clockwork Cog */}
          <circle cx="32" cy="32" r="25" stroke="var(--crest-type0-cog)" strokeWidth="3.5" strokeDasharray="4.5 3.8" />
          {/* Sweeping Vermilion Calligraphy Enso Ink-Brush Ring */}
          <path
            d="M46 14 C34 6 15 10 10 24 C5 37 11 52 26 56 C39 59 54 51 56 36 C57 29 54 22 51 18 C53 25 53 33 50 39 C46 49 35 53 25 49 C15 46 12 35 16 25 C21 15 35 12 44 18 Z"
            fill="var(--crest-type0-vermilion)"
          />
          <polygon points="48,12 56,17 50,17" fill="var(--crest-type0-vermilion)" />
          {/* Suzaku Vermilion Bird Feather-Blade Wings */}
          <path d="M31 31 L17 24 L21 28 L15 29.5 L22 33.5 L19 36 L29 35 Z" fill="var(--crest-type0-vermilion)" />
          <path d="M33 31 L47 24 L43 28 L49 29.5 L42 33.5 L45 36 L35 35 Z" fill="var(--crest-type0-vermilion)" />
          {/* Bold Roman-Zero (0) */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 16 C39.5 16 44 22.6 44 32 C44 41.4 39.5 48 32 48 C24.5 48 20 41.4 20 32 C20 22.6 24.5 16 32 16 Z M32 22 C27.8 22 25.8 26 25.8 32 C25.8 38 27.8 42 32 42 C36.2 42 38.2 38 38.2 32 C38.2 26 36.2 22 32 22 Z"
            fill="var(--crest-type0-ink)"
          />
          {/* Iconic Diagonal Vermilion Sword-Slash bisecting the Zero */}
          <polygon points="15.5,49 46.5,13 50.5,13 19.5,49" fill="var(--crest-type0-plate)" />
          <polygon points="17,48 47.2,13.6 49.4,13.6 19.2,48" fill="var(--crest-type0-vermilion)" />
          <polygon points="32,29 35,32 32,35 29,32" fill="var(--crest-type0-brass)" />
        </svg>
      );

    // 13. Final Fantasy Tactics Advance — St. Ivalice Gran Grimoire & Judge Sword-and-Scales
    case 'fft':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('lion')} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--crest-fft-gold-bright)" />
              <stop offset="60%" stopColor="var(--crest-fft-gold)" />
              <stop offset="100%" stopColor="var(--crest-fft-crimson)" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" stroke={`url(#${id('lion')})`} strokeWidth="1.5" />
          <path
            d="M16 14 H48 V36 C48 48 32 56 32 56 C32 56 16 48 16 36 Z"
            fill="var(--crest-fft-crimson)"
            fillOpacity="0.22"
            stroke={`url(#${id('lion')})`}
            strokeWidth="1.8"
          />
          <path d="M32 15 V54 M17 32 H47" stroke="var(--crest-fft-gold)" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle cx="24.5" cy="24" r="3.6" fill="var(--crest-fft-crimson)" />
          <circle cx="39.5" cy="24" r="3.6" fill="var(--crest-fft-azure)" />
          <polygon points="32,33 38,42 32,50 26,42" fill="var(--crest-fft-gold-bright)" />
        </svg>
      );

    case 'ffta':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('cobalt')} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ffta-cobalt-bright)" />
              <stop offset="100%" stopColor="var(--crest-ffta-cobalt-deep)" />
            </linearGradient>
          </defs>
          {/* St. Ivalice Gran Grimoire Escutcheon Tome Plate */}
          <path
            d="M11 16 L32 11 L53 16 V47 L32 54 L11 47 Z"
            fill={`url(#${id('cobalt')})`}
            fillOpacity="0.22"
            stroke="var(--crest-ffta-gold)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Open Grimoire Vellum Folio Pages */}
          <path
            d="M14 20 Q23 17 32 21 Q41 17 50 20 V44 Q41 41 32 45 Q23 41 14 44 Z"
            fill="var(--crest-ffta-page)"
            fillOpacity="0.65"
            stroke="var(--crest-ffta-cobalt-bright)"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          {/* Judge Law Balance Beam & Symmetrical Golden Scales */}
          <line x1="16" y1="26" x2="48" y2="26" stroke="var(--crest-ffta-gold)" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18 26 L14 36 H22 Z M46 26 L42 36 H50 Z" stroke="var(--crest-ffta-gold)" strokeWidth="1.25" strokeLinejoin="round" />
          <path d="M13 36 Q18 40 23 36 M41 36 Q46 40 51 36" fill="var(--crest-ffta-gold)" fillOpacity="0.55" stroke="var(--crest-ffta-gold)" strokeWidth="1.35" strokeLinecap="round" />
          {/* Judge Upright Broadsword & Cobalt-Gold Crown */}
          <polygon
            points="32,7 35.5,14 34,42 32,57 30,42 28.5,14"
            fill="var(--crest-ffta-cobalt-bright)"
            stroke="var(--crest-ffta-gold)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <line x1="25" y1="18" x2="39" y2="18" stroke="var(--crest-ffta-gold)" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="32,22 35.5,26 32,30 28.5,26" fill="var(--crest-ffta-gold)" />
        </svg>
      );

    // 14. Final Fantasy Tactics A2 — Illuminated Winged Grimoire of the Rift & Crimson Seal
    case 'ffta2':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('rift')} x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ffta2-violet-bright)" />
              <stop offset="100%" stopColor="var(--crest-ffta2-violet-deep)" />
            </linearGradient>
            <linearGradient id={id('wing')} x1="6" y1="10" x2="58" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--crest-ffta2-gold-bright)" />
              <stop offset="50%" stopColor="var(--crest-ffta2-gold)" />
              <stop offset="100%" stopColor="var(--crest-ffta2-violet-bright)" />
            </linearGradient>
          </defs>
          {/* Sweeping Illuminated Rift Wings rising behind the Grimoire */}
          <path
            d="M32 30 C23 19 14 14 6 12 C9 20 14 26 22 31 C15 31 10 33 7 37 C14 38 21 37 29 35 Z"
            fill={`url(#${id('wing')})`}
            fillOpacity="0.42"
            stroke="var(--crest-ffta2-gold)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M32 30 C41 19 50 14 58 12 C55 20 50 26 42 31 C49 31 54 33 57 37 C50 38 43 37 35 35 Z"
            fill={`url(#${id('wing')})`}
            fillOpacity="0.42"
            stroke="var(--crest-ffta2-gold)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Open Dual-Plane Grimoire of the Rift */}
          <path
            d="M12 24 Q22 20 32 25 Q42 20 52 24 V50 Q42 46 32 51 Q22 46 12 50 Z"
            fill={`url(#${id('rift')})`}
            fillOpacity="0.34"
            stroke="var(--crest-ffta2-gold)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <line x1="32" y1="25" x2="32" y2="51" stroke="var(--crest-ffta2-gold)" strokeWidth="1.5" />
          {/* Illuminated Folio Script Lines */}
          <path d="M17 31h9M17 36h8M38 31h9M39 36h8" stroke="var(--crest-ffta2-gold-bright)" strokeOpacity="0.7" strokeWidth="1.15" strokeLinecap="round" />
          {/* Embossed Crimson Rift Seal at the Heart */}
          <circle cx="32" cy="37" r="7.5" fill="var(--crest-ffta2-crimson)" stroke="var(--crest-ffta2-gold-bright)" strokeWidth="1.5" />
          <polygon points="32,32 35.5,37 32,42 28.5,37" fill="var(--crest-ffta2-gold-bright)" />
          {/* Rift Ribbon Bookmark Tails */}
          <path d="M29 44 L27 57 L32 53.5 L37 57 L35 44" fill="var(--crest-ffta2-crimson)" fillOpacity="0.88" stroke="var(--crest-ffta2-gold)" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );

    // 26. Crisis Core -Final Fantasy VII- Reunion — Buster Sword & Dual Mako Materia Slots
    case 'ff7-cc':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('buster')} x1="12" y1="52" x2="52" y2="12" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="55%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
          <path
            d="M16 46 L44 12 L52 20 L24 52 Z"
            fill={`url(#${id('buster')})`}
            fillOpacity="0.88"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="36" cy="27" r="3.2" fill="#10b981" stroke="currentColor" strokeWidth="1" />
          <circle cx="30" cy="34" r="3.2" fill="#22d3ee" stroke="currentColor" strokeWidth="1" />
          <path d="M13 41 L25 53" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M11 53 L18 46" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    // 27. Dirge of Cerberus: Final Fantasy VII — Triple-Barrel Cerberus Emblem & Crimson Reticle
    case 'ff7-doc':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('cerberus')} x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="60%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" stroke="#e11d48" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M32 6 V14 M32 50 V58 M6 32 H14 M50 32 H58" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" />
          <polygon
            points="32,14 48,42 16,42"
            fill={`url(#${id('cerberus')})`}
            fillOpacity="0.22"
            stroke={`url(#${id('cerberus')})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="24" r="5" fill="#181216" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="37" r="5" fill="#181216" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="40" cy="37" r="5" fill="#181216" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="24" r="2" fill="#e11d48" />
          <circle cx="24" cy="37" r="2" fill="#e11d48" />
          <circle cx="40" cy="37" r="2" fill="#e11d48" />
        </svg>
      );

    // 28. Final Fantasy XII: Revenant Wings — Galbana Sky-Chart Compass & Auracite Wings
    case 'ff12-rw':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('auracite')} x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#e6b34d" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="23" stroke="#e6b34d" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M10 30 Q20 18 30 28 Q22 34 10 30 Z" fill="#38bdf8" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.2" />
          <path d="M54 30 Q44 18 34 28 Q42 34 54 30 Z" fill="#38bdf8" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.2" />
          <polygon
            points="32,10 41,32 32,54 23,32"
            fill={`url(#${id('auracite')})`}
            fillOpacity="0.88"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4" fill="#e6b34d" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );

    // 29. Stranger of Paradise: Final Fantasy Origin — Shattered Chaos Crystal & Soul-Burst Ember
    case 'ff-sop':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('chaos')} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="55%" stopColor="#9f1239" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <polygon
            points="32,8 50,24 44,54 20,54 14,24"
            fill={`url(#${id('chaos')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('chaos')})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M32 8 L27 30 L43 35 L20 54" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 24 L27 30 M50 24 L37 29" stroke="#fbbf24" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="32" cy="30" r="3.6" fill="#fbbf24" stroke="currentColor" strokeWidth="1" />
        </svg>
      );

    // 30. Final Fantasy Crystal Chronicles — Tipa Crystal Chalice & Myrrh Dew Drop
    case 'ffcc':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('myrrh')} x1="16" y1="8" x2="48" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <path
            d="M32 7 L38 19 L32 26 L26 19 Z"
            fill="#34d399"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M17 22 H47 L41 38 C39 43 25 43 23 38 Z"
            fill={`url(#${id('myrrh')})`}
            fillOpacity="0.28"
            stroke={`url(#${id('myrrh')})`}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M32 42 V53 M21 53 H43" stroke="#f59e0b" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3" fill="#34d399" />
        </svg>
      );

    // 31. Final Fantasy Mystic Quest — Focus Tower Spire & Four Elemental Crystal Orbs
    case 'ffmq':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('focus')} x1="16" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>
          <polygon
            points="32,7 40,24 32,57 24,24"
            fill={`url(#${id('focus')})`}
            fillOpacity="0.28"
            stroke="#f59e0b"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="21" r="5" fill="#22c55e" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="49" cy="21" r="5" fill="#38bdf8" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="15" cy="43" r="5" fill="#f97316" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="49" cy="43" r="5" fill="#c084fc" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );

    // 35. Vagrant Story — Leá Monde Blood-Sin Rood Inverse & Brass Compass Ring
    case 'vagrant-story':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
          <path
            d="M32 9 L36 27 L53 32 L36 37 L32 55 L28 37 L11 32 L28 27 Z"
            fill="#9f1239"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="#e5b869" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );

    // 34. Chocobo's Mystery Dungeon Every Buddy! — Golden Chocobo Crest & Memory Bell Arc
    case 'chocobo-md':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <circle cx="32" cy="34" r="21" fill="#f59e0b" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M21 37 C21 25 29 17 38 20 C44 22 46 28 43 34 L50 36 L43 40 C40 47 33 50 25 48 C21 46 19 42 21 37 Z"
            fill="#fbbf24"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M29 20 L25 11 L33 17 L36 10 L38 18" fill="#fde68a" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="36" cy="29" r="2.2" fill="currentColor" />
          <path d="M18 44 Q32 51 46 43" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    // 33. Dissidia 012 [duodecim] — Crossed Cosmos Silver & Chaos Crimson Cycle Blades
    case 'dissidia-012':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
          <path
            d="M14 48 L47 15 L50 18 L17 51 Z"
            fill="#7dd3fc"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M50 48 L17 15 L14 18 L47 51 Z"
            fill="#e11d48"
            fillOpacity="0.9"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <polygon points="32,18 40,32 32,46 24,32" fill="#fbbf24" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );

    // 32. Final Fantasy Dimensions — Split Solar-Light & Eclipse-Dark Crystal
    case 'ff-dimensions':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <polygon
            points="32,7 15,32 32,57"
            fill="#fbbf24"
            fillOpacity="0.88"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <polygon
            points="32,7 49,32 32,57"
            fill="#9333ea"
            fillOpacity="0.88"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <line x1="32" y1="7" x2="32" y2="57" stroke="#ffffff" strokeWidth="1.6" />
          <circle cx="24" cy="32" r="2.2" fill="#fffbeb" />
          <circle cx="40" cy="32" r="2.2" fill="#f3e8ff" />
        </svg>
      );

    // 25. Final Fantasy IV: The After Years — True Moon Eclipse Crescent & Baron Starlight Crystal
    case 'ff4-tay':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <defs>
            <linearGradient id={id('moon')} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="24" stroke={`url(#${id('moon')})`} strokeWidth="1.6" strokeDasharray="3 3" />
          <path
            d="M37 12 A20 20 0 1 0 37 52 A14.5 14.5 0 1 1 37 12 Z"
            fill={`url(#${id('moon')})`}
            fillOpacity="0.85"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <polygon
            points="44,21 47,29 55,32 47,35 44,43 41,35 33,32 41,29"
            fill="#fbbf24"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="2" fill="#38bdf8" />
          <circle cx="20" cy="38" r="1.5" fill="#fbbf24" />
        </svg>
      );

    // 37. Final Fantasy Resonance — HD-2D Diamond-in-Ring Resonance Wheel Crest
    case 'ff-resonance':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" className={className}>
          <circle cx="32" cy="32" r="23" stroke="#4ec5ff" strokeWidth="2.1" strokeOpacity="0.9" />
          <circle cx="32" cy="32" r="16.5" stroke="#e8b85b" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.78" />
          <polygon
            points="32,10 49,32 32,54 15,32"
            fill="#135ea8"
            fillOpacity="0.34"
            stroke="#4ec5ff"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <polygon
            points="32,19 41,32 32,45 23,32"
            fill="#4ec5ff"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <polygon points="32,25 37,32 32,39 27,32" fill="#e8b85b" />
          <circle cx="32" cy="10" r="2.2" fill="#e8b85b" />
          <circle cx="49" cy="32" r="2.2" fill="#e8b85b" />
          <circle cx="32" cy="54" r="2.2" fill="#e8b85b" />
          <circle cx="15" cy="32" r="2.2" fill="#e8b85b" />
        </svg>
      );
  }
});
