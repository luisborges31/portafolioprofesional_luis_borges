interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 38 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Luis Alberto Borges Fernández"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="lbGradBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="lbCurveGrad" x1="6" y1="36" x2="42" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#lbGradBg)" />
      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="11.25" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
      <path
        d="M6 35C11 35 14 29 18 21C21.5 14 26.5 14 30 21C34 29 37 35 42 35"
        stroke="url(#lbCurveGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <circle cx="9" cy="34.5" r="2.2" fill="#67E8F9" />
      <circle cx="24" cy="15.8" r="2.4" fill="#FFFFFF" />
      <circle cx="39" cy="34.5" r="2.2" fill="#67E8F9" />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="-0.5"
      >
        LB
      </text>
    </svg>
  );
}
