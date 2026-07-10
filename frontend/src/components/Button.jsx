import { Loader2 } from "lucide-react";
import clsx from "../utils/clsx";

const VARIANTS = {
  primary:
    "bg-charcoal text-paper hover:bg-charcoal/90 dark:bg-amber dark:text-ink dark:hover:bg-amber-light",
  secondary:
    "bg-transparent border border-charcoal/20 text-charcoal hover:bg-charcoal/5 dark:border-paper/20 dark:text-paper dark:hover:bg-paper/10",
  danger: "bg-safelight text-paper hover:bg-safelight-light",
  ghost: "bg-transparent text-charcoal hover:bg-charcoal/5 dark:text-paper dark:hover:bg-paper/10",
};

export default function Button({
  children,
  variant = "primary",
  isLoading = false,
  disabled = false,
  type = "button",
  className = "",
  icon: Icon,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5",
        "text-sm font-medium tracking-wide transition-all duration-200",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "active:scale-[0.98]",
        VARIANTS[variant],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        Icon && <Icon className="h-4 w-4" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}
