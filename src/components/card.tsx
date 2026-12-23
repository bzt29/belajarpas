import type { ReactNode } from "react";

type CardElement = "div" | "section" | "article";
type CardRadius = "2xl" | "3xl";
type CardPadding = "none" | "sm" | "md" | "lg";

const RADIUS_CLASSES: Record<CardRadius, string> = {
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-4 sm:p-6",
  lg: "p-5 sm:p-8",
};

type CardProps = {
  as?: CardElement;
  radius?: CardRadius;
  padding?: CardPadding;
  className?: string;
  children: ReactNode;
};

export function Card({
  as: Component = "div",
  radius = "2xl",
  padding = "md",
  className = "",
  children,
}: CardProps) {
  const classes = [
    "border border-slate-200 bg-white",
    RADIUS_CLASSES[radius],
    PADDING_CLASSES[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <Component className={classes}>{children}</Component>;
}
