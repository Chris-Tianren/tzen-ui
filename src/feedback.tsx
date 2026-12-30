import type { ReactNode } from "react";

export function FeedbackSwap({
  active,
  children,
  feedback,
}: {
  active: boolean;
  children: ReactNode;
  feedback: ReactNode;
}) {
  return (
    <span data-tzen-part="swap" className="tzen-swap">
      <span data-tzen-part="idle" aria-hidden={active}>
        {children}
      </span>
      <span data-tzen-part="feedback" aria-hidden={!active}>
        {feedback}
      </span>
    </span>
  );
}

export function TzenChecked({
  animate = false,
  size = 16,
}: {
  animate?: boolean;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className={animate ? "tzen-draw" : undefined}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path pathLength="1" d="M4 12.5L9.5 18L20 6.5" />
    </svg>
  );
}
