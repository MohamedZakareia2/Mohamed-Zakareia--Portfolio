import type { ReactNode } from "react";

interface Props {
  href: string;
  newTab: string;
  className?: string;
  /** What the link belongs to, read out by screen readers when the visible text is generic. */
  context?: string;
  children: ReactNode;
}

export function ExternalLink({ href, newTab, className = "link", context, children }: Props) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="sr-only">
        {context && ` ${context}`} ({newTab})
      </span>
    </a>
  );
}
