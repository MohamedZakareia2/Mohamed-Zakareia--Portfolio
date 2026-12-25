import { useId } from "react";

/** Original illustration, drawn for this site. */
export function Avatar({ label, className = "" }: { label?: string; className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 240 240" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <clipPath id={clip}>
        <rect width="240" height="240" rx="52" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <path fill="#ff9d5c" d="M0 0h240v240H0z" />
        <path fill="#f0824a" d="M240 0v240H96z" />
        {/* shirt */}
        <path fill="#8fe0c0" d="M22 240c4-38 34-54 70-58h56c36 4 66 20 70 58z" />
        <path fill="#5fbf9c" d="M148 182c36 4 66 20 70 58h-98v-24z" />
        {/* neck and ears */}
        <path fill="#6f4229" d="M94 150h52v36c-8 20-44 20-52 0z" />
        <circle cx="66" cy="118" r="14" fill="#8a5535" />
        <circle cx="174" cy="118" r="14" fill="#6f4229" />
        {/* face, with one side in shade */}
        <path fill="#9c6440" d="M68 84c0-30 22-46 52-46s52 16 52 46v38c0 32-24 54-52 54s-52-22-52-54z" />
        <path fill="#85522f" d="M120 38c30 0 52 16 52 46v38c0 32-24 54-52 54 14-16 18-34 18-54 0-34-4-62-18-84z" />
        {/* hair */}
        <path fill="#1c0f14" d="M62 98c-8-40 14-72 58-72 42 0 66 28 58 72-8-6-10-18-12-28-20 4-42 0-56-10-8 12-24 18-36 18-4 6-6 14-12 20z" />
        {/* brows */}
        <path fill="none" stroke="#1c0f14" strokeWidth="6" strokeLinecap="round" d="M80 93q12-7 24-2M136 91q12-5 24 2" />
        {/* eyes */}
        <circle cx="93" cy="115" r="5" fill="#1c0f14" />
        <circle cx="147" cy="115" r="5" fill="#1c0f14" />
        {/* glasses */}
        <g fill="#fbeee4" fillOpacity="0.16" stroke="#fbeee4" strokeWidth="6">
          <rect x="70" y="97" width="44" height="36" rx="15" />
          <rect x="126" y="97" width="44" height="36" rx="15" />
        </g>
        <path fill="none" stroke="#fbeee4" strokeWidth="6" strokeLinecap="round" d="M114 111q6-5 12 0" />
        {/* nose and smile */}
        <path fill="none" stroke="#6f4229" strokeWidth="5" strokeLinecap="round" d="M121 124v14q-1 4-7 4" />
        <path fill="none" stroke="#fbeee4" strokeWidth="6" strokeLinecap="round" d="M102 155q18 12 36-1" />
      </g>
    </svg>
  );
}
