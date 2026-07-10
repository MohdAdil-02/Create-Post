import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ErrorState from "../components/ErrorState.jsx";
import Button from "../components/Button.jsx";

export default function Home() {
  const { posts, isLoading, error, reload } = usePosts();

  return (
    <div>
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber-dark dark:text-amber">
            Roll 001
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The Contact Sheet
          </h1>
          <p className="mt-2 max-w-md text-sm text-mist">
            Every post you develop shows up here, frame by frame, in the order
            you shot it.
          </p>
        </div>
        <Link to="/create" className="hidden sm:block">
          <Button icon={Plus}>New post</Button>
        </Link>
      </div>

      {isLoading && <Loader fullPage label="Loading the sheet…" />}

      {!isLoading && error && <ErrorState onRetry={reload} />}

      {!isLoading && !error && posts.length === 0 && <EmptyState />}

      {!isLoading && !error && posts.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <PostCard key={post._id || index} post={post} frameNumber={index + 1} />
          ))}
        </div>
      )}

      {/* Mobile floating action button */}
      <Link
        to="/create"
        aria-label="New post"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-amber text-ink shadow-frame transition-transform active:scale-95 sm:hidden"
      >
        <Plus className="h-6 w-6" aria-hidden="true" />
      </Link>
    </div>
  );
}
