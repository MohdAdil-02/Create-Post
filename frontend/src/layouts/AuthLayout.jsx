import { Outlet, Link } from "react-router-dom";
import { Aperture } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle.jsx";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-charcoal dark:bg-ink dark:text-paper">
      <div className="flex items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-2">
          <Aperture className="h-5 w-5 text-amber" aria-hidden="true" />
          <span className="font-display text-lg font-semibold">Contact Sheet</span>
        </Link>
        <ThemeToggle />
      </div>
      <div className="flex flex-1 items-center justify-center px-4 pb-16">
        <div className="w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
