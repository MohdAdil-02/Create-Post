import { forwardRef } from "react";
import clsx from "../utils/clsx";

// forwardRef so react-hook-form's register() can attach its ref directly.
const Input = forwardRef(function Input(
  { label, error, id, className = "", ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-charcoal dark:text-paper">
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={clsx(
          "w-full rounded-lg border bg-transparent px-3.5 py-2.5 text-sm",
          "placeholder:text-mist/70",
          "transition-colors duration-150",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber",
          error
            ? "border-safelight"
            : "border-charcoal/15 dark:border-paper/15 focus:border-amber",
          className
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-safelight">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
