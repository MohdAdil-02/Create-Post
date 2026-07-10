import { Loader2 } from "lucide-react";

export default function Loader({ label = "Developing…", fullPage = false }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-mist">
      <Loader2 className="h-6 w-6 animate-spin text-amber" aria-hidden="true" />
      <p className="font-mono text-xs uppercase tracking-widest">{label}</p>
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        {content}
      </div>
    );
  }

  return <div role="status">{content}</div>;
}
