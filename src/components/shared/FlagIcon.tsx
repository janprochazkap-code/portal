import { ReactElement } from 'react';

interface FlagIconProps {
  code: string;
  size?: 'md' | 'sm';
}

export function FlagIcon({ code, size = 'md' }: FlagIconProps) {
  const width = size === 'sm' ? 120 : 210;
  const height = size === 'sm' ? 80 : 140;

  const renderFlagContent = () => {
    switch (code) {
      case 'CZ':
        return (
          <>
            <rect width="60" height="20" fill="#ffffff" />
            <rect y="20" width="60" height="20" fill="#d7141a" />
            <polygon points="0,0 30,20 0,40" fill="#11457e" />
          </>
        );
      case 'PL':
        return (
          <>
            <rect width="60" height="20" fill="#ffffff" />
            <rect y="20" width="60" height="20" fill="#dc143c" />
          </>
        );
      case 'DE':
        return (
          <>
            <rect width="60" height="13.34" fill="#000000" />
            <rect y="13.33" width="60" height="13.34" fill="#dd0000" />
            <rect y="26.66" width="60" height="13.34" fill="#ffce00" />
          </>
        );
      case 'AT':
        return (
          <>
            <rect width="60" height="13.34" fill="#ed2939" />
            <rect y="13.33" width="60" height="13.34" fill="#ffffff" />
            <rect y="26.66" width="60" height="13.34" fill="#ed2939" />
          </>
        );
      case 'FR':
        return (
          <>
            <rect width="20" height="40" fill="#002395" />
            <rect x="20" width="20" height="40" fill="#ffffff" />
            <rect x="40" width="20" height="40" fill="#ed2939" />
          </>
        );
      case 'IT':
        return (
          <>
            <rect width="20" height="40" fill="#009246" />
            <rect x="20" width="20" height="40" fill="#ffffff" />
            <rect x="40" width="20" height="40" fill="#ce2b37" />
          </>
        );
      case 'NL':
        return (
          <>
            <rect width="60" height="13.34" fill="#ae1c28" />
            <rect y="13.33" width="60" height="13.34" fill="#ffffff" />
            <rect y="26.66" width="60" height="13.34" fill="#21468b" />
          </>
        );
      case 'LU':
        return (
          <>
            <rect width="60" height="13.34" fill="#ed2939" />
            <rect y="13.33" width="60" height="13.34" fill="#ffffff" />
            <rect y="26.66" width="60" height="13.34" fill="#00a1de" />
          </>
        );
      case 'BE':
        return (
          <>
            <rect width="20" height="40" fill="#000000" />
            <rect x="20" width="20" height="40" fill="#fae042" />
            <rect x="40" width="20" height="40" fill="#ed2939" />
          </>
        );
      case 'HU':
        return (
          <>
            <rect width="60" height="13.34" fill="#ce2939" />
            <rect y="13.33" width="60" height="13.34" fill="#ffffff" />
            <rect y="26.66" width="60" height="13.34" fill="#477050" />
          </>
        );
      case 'BG':
        return (
          <>
            <rect width="60" height="13.34" fill="#ffffff" />
            <rect y="13.33" width="60" height="13.34" fill="#00966e" />
            <rect y="26.66" width="60" height="13.34" fill="#d62612" />
          </>
        );
      case 'RO':
        return (
          <>
            <rect width="20" height="40" fill="#002b7f" />
            <rect x="20" width="20" height="40" fill="#fcd116" />
            <rect x="40" width="20" height="40" fill="#ce1126" />
          </>
        );
      case 'IE':
        return (
          <>
            <rect width="20" height="40" fill="#169b62" />
            <rect x="20" width="20" height="40" fill="#ffffff" />
            <rect x="40" width="20" height="40" fill="#ff883e" />
          </>
        );
      case 'UA':
        return (
          <>
            <rect width="60" height="20" fill="#005bbb" />
            <rect y="20" width="60" height="20" fill="#ffd500" />
          </>
        );
      case 'LT':
        return (
          <>
            <rect width="60" height="13.34" fill="#fdb913" />
            <rect y="13.33" width="60" height="13.34" fill="#006a44" />
            <rect y="26.66" width="60" height="13.34" fill="#c1272d" />
          </>
        );
      case 'LV':
        return (
          <>
            <rect width="60" height="16" fill="#9e3039" />
            <rect y="16" width="60" height="8" fill="#ffffff" />
            <rect y="24" width="60" height="16" fill="#9e3039" />
          </>
        );
      case 'EE':
        return (
          <>
            <rect width="60" height="13.34" fill="#0072ce" />
            <rect y="13.33" width="60" height="13.34" fill="#000000" />
            <rect y="26.66" width="60" height="13.34" fill="#ffffff" />
          </>
        );
      case 'SE':
        return (
          <>
            <rect width="60" height="40" fill="#006aa7" />
            <rect x="18" width="8" height="40" fill="#fecc00" />
            <rect y="16" width="60" height="8" fill="#fecc00" />
          </>
        );
      case 'FI':
        return (
          <>
            <rect width="60" height="40" fill="#ffffff" />
            <rect x="18" width="9" height="40" fill="#003580" />
            <rect y="15.5" width="60" height="9" fill="#003580" />
          </>
        );
      case 'DK':
        return (
          <>
            <rect width="60" height="40" fill="#c8102e" />
            <rect x="18" width="7" height="40" fill="#ffffff" />
            <rect y="16.5" width="60" height="7" fill="#ffffff" />
          </>
        );
      case 'NO':
        return (
          <>
            <rect width="60" height="40" fill="#ba0c2f" />
            <rect x="16" width="12" height="40" fill="#ffffff" />
            <rect y="14" width="60" height="12" fill="#ffffff" />
            <rect x="19" width="6" height="40" fill="#00205b" />
            <rect y="17" width="60" height="6" fill="#00205b" />
          </>
        );
      case 'IS':
        return (
          <>
            <rect width="60" height="40" fill="#02529c" />
            <rect x="16" width="12" height="40" fill="#ffffff" />
            <rect y="14" width="60" height="12" fill="#ffffff" />
            <rect x="19" width="6" height="40" fill="#dc1e35" />
            <rect y="17" width="60" height="6" fill="#dc1e35" />
          </>
        );
      case 'CH':
        return (
          <>
            <rect width="60" height="40" fill="#d52b1e" />
            <rect x="26" y="8" width="8" height="24" fill="#ffffff" />
            <rect x="18" y="16" width="24" height="8" fill="#ffffff" />
          </>
        );
      case 'GR':
        return (
          <>
            <rect width="60" height="40" fill="#0d5eaf" />
            <rect y="4.44" width="60" height="4.44" fill="#ffffff" />
            <rect y="13.33" width="60" height="4.44" fill="#ffffff" />
            <rect y="22.22" width="60" height="4.44" fill="#ffffff" />
            <rect y="31.11" width="60" height="4.44" fill="#ffffff" />
            <rect width="22.22" height="22.22" fill="#0d5eaf" />
            <rect x="8.89" width="4.44" height="22.22" fill="#ffffff" />
            <rect y="8.89" width="22.22" height="4.44" fill="#ffffff" />
          </>
        );
      case 'JP':
        return (
          <>
            <rect width="60" height="40" fill="#ffffff" />
            <circle cx="30" cy="20" r="11" fill="#bc002d" />
          </>
        );
      case 'GB':
        return (
          <>
            <clipPath id="gb-clip">
              <rect width="60" height="40" />
            </clipPath>
            <g clipPath="url(#gb-clip)">
              <rect width="60" height="40" fill="#012169" />
              <path d="M0,0 L60,40 M60,0 L0,40" stroke="#ffffff" strokeWidth="8" />
              <path d="M0,0 L60,40 M60,0 L0,40" stroke="#c8102e" strokeWidth="4" />
              <path d="M30,0 V40 M0,20 H60" stroke="#ffffff" strokeWidth="12" />
              <path d="M30,0 V40 M0,20 H60" stroke="#c8102e" strokeWidth="7" />
            </g>
          </>
        );
      case 'US': {
        const stripes = Array.from({ length: 13 }, (_, i) => (
          <rect
            key={i}
            y={(i * 40) / 13}
            width="60"
            height={40 / 13 + 0.1}
            fill={i % 2 === 0 ? '#b22234' : '#ffffff'}
          />
        ));
        const stars: ReactElement[] = [];
        for (let row = 0; row < 9; row += 1) {
          const cols = row % 2 === 0 ? 6 : 5;
          const xStart = row % 2 === 0 ? 2 : 4;
          for (let col = 0; col < cols; col += 1) {
            stars.push(
              <circle
                key={`s-${row}-${col}`}
                cx={xStart + col * 4}
                cy={2.1 + row * 2.15}
                r="0.65"
                fill="#ffffff"
              />
            );
          }
        }
        return (
          <>
            {stripes}
            <rect width="24" height={(7 * 40) / 13} fill="#3c3b6e" />
            {stars}
          </>
        );
      }
      default:
        return <rect width="60" height="40" fill="#e2e8f0" />;
    }
  };

  return (
    <div className="flag-frame" role="img" aria-label="Státní vlajka">
      <svg
        width={width}
        height={height}
        viewBox="0 0 60 40"
        xmlns="http://www.w3.org/2000/svg"
        className="flag-svg"
      >
        {renderFlagContent()}
      </svg>
    </div>
  );
}
