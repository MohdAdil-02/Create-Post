import { AlertTriangle } from "lucide-react";
import Button from "./Button.jsx";

export default function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this. Check your connection to the backend and try again.",
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-safelight/30 bg-safelight/5 py-20 text-center">
      <AlertTriangle className="h-8 w-8 text-safelight" aria-hidden="true" />
      <div>
        <h3 className="font-display text-lg font-medium">{title}</h3>
        <p className="mt-1 max-w-xs text-sm text-mist">{description}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
