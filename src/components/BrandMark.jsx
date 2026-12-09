import { useId } from 'react';

/**
 * Vector crest inspired by the official SHETTIYAR GROUP logo:
 * Crown + stylized metallic gold S + event pavilion silhouette.
 */
export function BrandMark({ size = 40 }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `sg-gold-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DC99" />
          <stop offset="45%" stopColor="#C9A13B" />
          <stop offset="100%" stopColor="#8E6919" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#080808" stroke={`url(#${gradId})`} strokeWidth="1.5" />
      {/* Crown */}
      <path
        d="M22 17.5L25.5 10.5L32 14.5L38.5 10.5L42 17.5H22Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="25.5" cy="9.5" r="1.4" fill="#E5C77A" />
      <circle cx="32" cy="8.5" r="1.6" fill="#E5C77A" />
      <circle cx="38.5" cy="9.5" r="1.4" fill="#E5C77A" />
      {/* Stylized S + Swooshes */}
      <path
        d="M39.5 23.5C39.5 20.5 36.2 19 32 19C27.5 19 24 21.4 24 24.8C24 28.4 27.6 29.8 32.2 31.1C36.9 32.4 40 34.1 40 38C40 41.8 36.4 44.5 31.4 44.5C26.5 44.5 23.2 42.3 22.4 39.2"
        stroke={`url(#${gradId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Marquee / Pavilion accent */}
      <path
        d="M35 50H52M36.5 50V44.5L43.5 40.5L50.5 44.5V50"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 52C19 49.5 26 49.5 32 51.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
