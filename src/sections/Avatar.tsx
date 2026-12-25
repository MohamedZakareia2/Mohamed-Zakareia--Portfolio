import { useId } from "react";

/** Original illustration, drawn for this site. */
export function Avatar({ label, className = "" }: { label?: string; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 240 240" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect width="240" height="240" rx="52" />
        </clipPath>
        <clipPath id={`${id}-face`}>
          <path d="M74 88c0-30 18-44 46-44s46 14 46 44v32c0 14-4 27-13 37-9 11-21 17-33 17s-24-6-33-17c-9-10-13-23-13-37z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <path fill="#ff9d5c" d="M0 0h240v240H0z" />
        <path fill="#f0824a" d="M240 0v240H96z" />
        <path fill="#24333f" d="M20 240c2-32 22-46 62-54l38 12 38-12c40 8 60 22 62 54z" />
        <path fill="#fbeee4" d="M94 183l26 34 26-34v-8H94z" />
        <path fill="#8d5a3a" d="M97 150h46v32c0 9-12 17-23 17s-23-8-23-17z" />
        <path fill="#33475a" d="M92 180l28 40-14 20H84l-10-52zM148 180l-28 40 14 20h22l10-52z" />
        <ellipse cx="73" cy="116" rx="8" ry="13" fill="#a26a45" />
        <ellipse cx="167" cy="116" rx="8" ry="13" fill="#8d5a3a" />
        <g clipPath={`url(#${id}-face)`}>
          <path fill="#b57c53" d="M60 30h120v150H60z" />
          <path fill="#a26a45" d="M138 30h50v150h-68c14-12 22-34 22-62 0-30-2-60-4-88z" />
          <path fill="#1d1113" fillOpacity=".88" d="M70 116h9c1 14 5 24 13 28 8-4 17-5 28-5s20 1 28 5c8-4 12-14 13-28h9v64H70zM103 151c0 10 7 14 17 14s17-4 17-14c-5-3-10-4-17-4s-12 1-17 4z" fillRule="evenodd" />
        </g>
        <path fill="#1d1113" fillOpacity=".75" d="M72 108c-4-22-2-42 8-52l10 8c-7 10-9 24-10 42zM168 108c4-22 2-42-8-52l-10 8c7 10 9 24 10 42z" />
        <g fill="#1d1113">
          <circle cx="82" cy="62" r="14" />
          <circle cx="92" cy="48" r="15" />
          <circle cx="108" cy="39" r="16" />
          <circle cx="126" cy="37" r="16" />
          <circle cx="143" cy="43" r="16" />
          <circle cx="156" cy="57" r="14" />
          <circle cx="100" cy="60" r="13" />
          <circle cx="118" cy="57" r="14" />
          <circle cx="137" cy="59" r="13" />
          <circle cx="152" cy="69" r="9" />
          <circle cx="87" cy="72" r="9" />
        </g>
        <g fill="none" stroke="#4a2c2b" strokeWidth="3" strokeLinecap="round">
          <path d="M96 45q6-6 12 0M118 40q7-6 13 1M138 50q6-5 11 2M106 57q6-5 11 1M128 59q5-5 10 0" />
        </g>
        <path fill="none" stroke="#1d1113" strokeWidth="6.5" strokeLinecap="round" d="M84 95q11-6 23-2M133 93q12-4 23 2" />
        <ellipse cx="97" cy="115" rx="4.5" ry="5" fill="#1d1113" />
        <ellipse cx="143" cy="115" rx="4.5" ry="5" fill="#1d1113" />
        <g fill="#fff" fillOpacity=".14" stroke="#120a0c" strokeWidth="5.5">
          <path d="M78 103h36l-2 18q-2 9-11 9h-10q-9 0-11-9zM126 103h36l-2 18q-2 9-11 9h-10q-9 0-11-9z" />
        </g>
        <path fill="none" stroke="#120a0c" strokeWidth="5.5" d="M114 108q6-4 12 0" />
        <path fill="none" stroke="#8a5535" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" d="M121 122l4 15q-2 4-8 3" />
        <path fill="none" stroke="#fbeee4" strokeWidth="5" strokeLinecap="round" d="M108 154q13 8 25-1" />
      </g>
    </svg>
  );
}
