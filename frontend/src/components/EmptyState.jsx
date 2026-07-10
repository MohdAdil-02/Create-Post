import { Aperture } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button.jsx";

export default function EmptyState({
  title = "No frames developed yet",
  description = "The sheet is empty. Shoot your first frame to see it here.",
  actionLabel = "Develop a new post",
  actionTo = "/create",
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-charcoal/20 py-20 text-center dark:border-paper/20">
      <Aperture className="h-8 w-8 text-mist" aria-hidden="true" />
      <div>
        <h3 className="font-display text-lg font-medium">{title}</h3>
        <p className="mt-1 max-w-xs text-sm text-mist">{description}</p>
      </div>
      {actionTo && (
        <Link to={actionTo}>
          <Button>{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
