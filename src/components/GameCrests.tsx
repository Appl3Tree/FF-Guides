import type { GuideSlug } from '../data/guides';

interface CrestProps {
  slug: GuideSlug;
  className?: string;
}

export function CrystalArchiveEmblem({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer archival octagram ring */}
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />
      <polygon
        points="32,4 52,32 32,60 12,32"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Inner faceted Mothercrystal */}
      <polygon
        points="32,12 44,32 32,52 20,32"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polyline
        points="20,32 32,26 44,32"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <polyline
        points="20,32 32,38 44,32"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <line
        x1="32"
        y1="4"
        x2="32"
        y2="60"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.1"
      />
      <circle cx="32" cy="32" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function GameCrest({ slug, className = 'h-12 w-12' }: CrestProps) {
  switch (slug) {
    case 'ff7-remake':
      // Buster Sword + Twin Mako Materia Sockets & Midgar Reactor Arc
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          <path
            d="M12 36 A22 22 0 0 1 36 10"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Broadsword blade */}
          <path
            d="M48 10 L54 16 L28 48 L19 46 L16 37 Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line
            x1="23"
            y1="41"
            x2="50"
            y2="13"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Guard & hilt */}
          <line
            x1="14"
            y1="34"
            x2="30"
            y2="50"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="19"
            y1="45"
            x2="11"
            y2="53"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Twin Materia sockets */}
          <circle cx="29" cy="36" r="2.7" fill="currentColor" fillOpacity="0.9" />
          <circle cx="35" cy="29" r="2.7" fill="currentColor" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );

    case 'ff7-rebirth':
      // Meteor descending over Gaia Cartographic Horizon & Black Feather
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Gaia meridian horizon */}
          <path
            d="M8 46 Q32 34 56 46"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14 52 Q32 42 50 52"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Meteor core */}
          <circle
            cx="26"
            cy="24"
            r="9.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <circle cx="24" cy="22" r="3" fill="currentColor" fillOpacity="0.55" />
          {/* Sweeping twin Meteor comet tails */}
          <path
            d="M34 18 C43 13 51 11 56 9 C50 18 44 24 35 28"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 26 C42 24 49 23 55 21"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Stylized feather arc */}
          <path
            d="M18 40 C24 38 30 39 38 48 C31 48 24 45 18 40 Z"
            fill="currentColor"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ff7-ever-crisis':
      // Temporal Holocron & Split Materia Prism (3 Eras)
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polygon
            points="32,7 53,19.5 53,44.5 32,57 11,44.5 11,19.5"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle
            cx="32"
            cy="32"
            r="14"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeDasharray="3 2.5"
          />
          {/* Split timeline prism */}
          <polygon
            points="32,17 44,32 32,47 20,32"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="32" y1="17" x2="32" y2="47" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
          {/* Three era nodes */}
          <circle cx="32" cy="11" r="2.6" fill="currentColor" />
          <circle cx="49" cy="42" r="2.6" fill="currentColor" />
          <circle cx="15" cy="42" r="2.6" fill="currentColor" />
          <circle cx="32" cy="32" r="3.4" fill="currentColor" />
        </svg>
      );

    case 'ff8':
      // Gunblade Silhouette + Griever Geometric Lion-Cross Crest
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Griever wing cross behind */}
          <path
            d="M11 21 L22 25 L16 33 L25 32"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M53 21 L42 25 L48 33 L39 32"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Gunblade diagonal blade */}
          <path
            d="M52 12 L47 25 L26 44 L21 39 L41 18 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Revolver cylinder chamber */}
          <circle
            cx="23"
            cy="41"
            r="5.5"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="23" cy="41" r="1.8" fill="currentColor" />
          {/* Curved revolver grip */}
          <path
            d="M19 45 L13 53 L18 55 L23 47"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Griever top diamond */}
          <polygon
            points="32,8 36,14 32,20 28,14"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );

    case 'ff9':
      // Alexandrian Crystal & Twin Moons (Gaia + Terra) with Theatrical Flourish
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Twin orbital moons */}
          <circle
            cx="16"
            cy="18"
            r="5.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="48"
            cy="18"
            r="4.2"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Central Alexandrian Crystal */}
          <polygon
            points="32,8 44,32 32,56 20,32"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <polyline points="20,32 32,25 44,32" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.25" />
          <line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Ornate crescent cradle */}
          <path
            d="M11 36 C13 49 23 55 32 55 C41 55 51 49 53 36"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="32" cy="32" r="2.6" fill="currentColor" />
        </svg>
      );

    case 'ff15':
      // Crown of Lucis & Nocturnal 8-Point Royal Arms Star
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Nocturnal astral star */}
          <path
            d="M32 6 L35 23 L52 20 L38 32 L52 44 L35 41 L32 58 L29 41 L12 44 L26 32 L12 20 L29 23 Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Sharp Gothic Lucian Crown */}
          <path
            d="M15 41 L18 22 L26 31 L32 16 L38 31 L46 22 L49 41 Z"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <rect
            x="16"
            y="41"
            width="32"
            height="5.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="32" cy="34" r="2.4" fill="currentColor" />
        </svg>
      );

    case 'ff16':
      // Twin Eikon Wings (Phoenix & Ifrit) Encircling Mothercrystal Shard
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Left Phoenix wing */}
          <path
            d="M27 38 C17 36 10 27 10 15 C16 19 22 21 26 27 C20 26 15 28 13 33 C18 35 23 36 27 38 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Right Ifrit wing / horn flame */}
          <path
            d="M37 38 C47 36 54 27 54 15 C48 19 42 21 38 27 C44 26 49 28 51 33 C46 35 41 36 37 38 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Central fractured Mothercrystal spire */}
          <polygon
            points="32,8 39,28 32,56 25,28"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <polyline
            points="27,31 32,27 35,34 32,41"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 50 Q32 45 44 50"
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ff13':
      // Cocoon Sphere & Jagged Pulse l'Cie Brand Arcs
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Outer l'Cie brand rays */}
          <path
            d="M32 6 L35 16 M32 58 L29 48 M6 32 L16 29 M58 32 L48 35"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M14 14 L21 21 M50 50 L43 43 M50 14 L42 22 M14 50 L22 42"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Cocoon crystalline shell */}
          <circle
            cx="32"
            cy="32"
            r="15"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          {/* Inner crystal eye brand */}
          <path
            d="M19 32 Q32 21 45 32 Q32 43 19 32 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon points="32,26 36,32 32,38 28,32" fill="currentColor" />
        </svg>
      );

    case 'ff13-2':
      // Historia Crux Astrolabe & Intersecting Temporal Rings
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="32"
            cy="32"
            rx="25"
            ry="11"
            transform="rotate(-28 32 32)"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="25"
            ry="11"
            transform="rotate(28 32 32)"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />
          <circle
            cx="32"
            cy="32"
            r="14"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          {/* Time gate hourglass crystal */}
          <polygon
            points="25,21 39,21 32,32 39,43 25,43 32,32"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="11" r="2.2" fill="currentColor" />
          <circle cx="32" cy="53" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'ff13-lr':
      // Doomsday 13-Hour Celestial Clockwork & Rose-Sword Hands
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="24"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <circle
            cx="32"
            cy="32"
            r="18"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.2"
            strokeDasharray="2.5 3.5"
          />
          {/* Cardinal clock ticks */}
          <path
            d="M32 8 V13 M32 51 V56 M8 32 H13 M51 32 H56"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Doomsday crescent */}
          <path
            d="M42 18 A16 16 0 1 1 20 42 A12 12 0 1 0 42 18 Z"
            fill="currentColor"
            fillOpacity="0.22"
          />
          {/* Sword-blade hands approaching midnight */}
          <line x1="32" y1="32" x2="32" y2="15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="32" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.2" fill="currentColor" />
        </svg>
      );

    case 'ffta':
      // Ivalice Clan Grimoire & Rising Law Crystal Star
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Open Grimoire pages */}
          <path
            d="M9 46 C15 41 24 41 32 46 C40 41 49 41 55 46 L55 24 C49 20 40 20 32 25 C24 20 15 20 9 24 Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="32" y1="25" x2="32" y2="46" stroke="currentColor" strokeWidth="1.6" />
          {/* Rising Ivalice Law Star */}
          <polygon
            points="32,7 36,15 45,17 36,19 32,27 28,19 19,17 28,15"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Judge balance bar beneath */}
          <path
            d="M17 53 H47 M32 46 V55"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ffta2':
      // Grimoire of the Rift & Dimensional Split Seal
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Dimensional Rift diamond */}
          <polygon
            points="32,7 55,32 32,57 9,32"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Clasped Grimoire tablet inside */}
          <rect
            x="22"
            y="19"
            width="20"
            height="26"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          {/* Diagonal rift seam splitting the seal */}
          <path
            d="M14 44 L29 29 L35 35 L50 20"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="2.8" fill="currentColor" />
        </svg>
      );

    case 'ff-type-0':
      // Orience Vermilion Bird (Suzaku) Wing Crest & Class Zero Chevron
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Sweeping Vermilion Bird wings */}
          <path
            d="M32 14 C23 14 14 19 8 28 C15 27 21 29 25 34 C19 35 14 39 11 45 C19 43 26 44 32 51 C38 44 45 43 53 45 C50 39 45 35 39 34 C43 29 49 27 56 28 C50 19 41 14 32 14 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Central Class Zero insignia */}
          <ellipse
            cx="32"
            cy="31"
            rx="5.5"
            ry="8.5"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line x1="25" y1="38" x2="39" y2="24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="32,7 36,13 32,17 28,13" fill="currentColor" />
        </svg>
      );

    case 'woff':
      // Grymoire Mirage Prismarium & Three-Tier Stack
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Starry Grymoire halo */}
          <circle
            cx="32"
            cy="33"
            r="24"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          {/* Large Base Mirage prism */}
          <polygon
            points="32,34 49,45 32,56 15,45"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Medium Middle Mirage prism */}
          <polygon
            points="32,21 44,30 32,39 20,30"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Small Crown Mirage prism */}
          <polygon
            points="32,9 39,16 32,23 25,16"
            fill="currentColor"
            fillOpacity="0.32"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="20" r="2" fill="currentColor" fillOpacity="0.7" />
          <circle cx="51" cy="20" r="2" fill="currentColor" fillOpacity="0.7" />
        </svg>
      );
  }
}
