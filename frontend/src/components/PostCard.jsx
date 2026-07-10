import { ImageOff } from "lucide-react";
import { useState } from "react";

export default function PostCard({ post, frameNumber }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group animate-fade-up overflow-hidden rounded-2xl border border-charcoal/10 bg-frame-light shadow-frame transition-transform duration-300 hover:-translate-y-1 dark:border-paper/10 dark:bg-frame-dark">
      {/* Sprocket rail — top edge, evokes a film strip */}
      <div className="sprocket-rail flex h-3 items-center justify-between px-3 text-charcoal/25 dark:text-paper/20" />

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal/5 dark:bg-paper/5">
        {!imageFailed && post.image ? (
          <img
            src={post.image}
            alt={post.caption || "Untitled frame"}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-mist">
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="font-mono text-xs">no exposure</span>
          </div>
        )}

        <span className="absolute left-2 top-2 rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[10px] tracking-widest text-paper backdrop-blur">
          FRAME {String(frameNumber).padStart(2, "0")}
        </span>
      </div>

      <div className="px-4 py-3">
        <p className="line-clamp-2 text-sm leading-snug text-charcoal dark:text-paper">
          {post.caption || <span className="italic text-mist">No caption</span>}
        </p>
      </div>

      <div className="sprocket-rail flex h-3 items-center justify-between px-3 text-charcoal/25 dark:text-paper/20" />
    </article>
  );
}
