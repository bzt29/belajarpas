import type { LearningStyle } from "@/features/quiz/types";

type LearningStyleMotifProps = {
  style: LearningStyle;
  className?: string;
};

export function LearningStyleMotif({
  style,
  className = "h-10 w-10",
}: LearningStyleMotifProps) {
  if (style === "visual") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="6" y="8" width="36" height="32" rx="6" />
        <rect x="12" y="14" width="11" height="8" rx="2" />
        <rect x="27" y="14" width="9" height="8" rx="2" />
        <line x1="12" y1="29" x2="36" y2="29" />
        <line x1="12" y1="34" x2="26" y2="34" />
      </svg>
    );
  }

  if (style === "auditori") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10 27v-3a14 14 0 0 1 28 0v3" />
        <rect x="8" y="25" width="7" height="13" rx="3.5" />
        <rect x="33" y="25" width="7" height="13" rx="3.5" />
        <path d="M20 27v6M24 23v14M28 27v6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="8" y="26" width="13" height="13" rx="3" />
      <rect x="27" y="26" width="13" height="13" rx="3" />
      <rect x="17.5" y="9" width="13" height="13" rx="3" />
    </svg>
  );
}
