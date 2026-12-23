import type { ComponentPropsWithRef } from "react";

type TextFieldProps = Omit<ComponentPropsWithRef<"input">, "id"> & {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
};

export function TextField({
  id,
  label,
  helperText,
  error,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...inputProps
}: TextFieldProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, helperId, errorId].filter(Boolean).join(" ") ||
    undefined;

  const inputClasses = [
    "mt-2 block min-h-11 w-full scroll-mb-24 rounded-xl border bg-white px-3 py-2 text-[16px] text-slate-900 placeholder:text-slate-500 transition-colors duration-150 motion-reduce:transition-none sm:px-4 sm:py-2.5 sm:text-base",
    error
      ? "border-red-700 bg-red-50/40"
      : "border-slate-500 hover:border-slate-700",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-900"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={inputClasses}
        {...inputProps}
      />
      {helperText ? (
        <p id={helperId} className="mt-2 text-sm leading-relaxed text-slate-600">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-2 text-sm font-medium text-red-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="mt-0.5 h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="10" cy="10" r="8" />
            <line x1="10" y1="6" x2="10" y2="10.5" />
            <circle cx="10" cy="14" r="0.6" fill="currentColor" />
          </svg>
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
