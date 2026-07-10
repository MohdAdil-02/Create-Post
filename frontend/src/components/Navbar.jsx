import { NavLink } from "react-router-dom";
import { Aperture, LogOut, Plus } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";
import Button from "./Button.jsx";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper/90 backdrop-blur dark:border-paper/10 dark:bg-ink/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <Aperture className="h-5 w-5 text-amber" aria-hidden="true" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Contact Sheet
          </span>
        </NavLink>

        <nav className="flex items-center gap-2 sm:gap-3">
          <NavLink
            to="/create"
            className={({ isActive }) =>
              `hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-amber text-ink"
                  : "text-charcoal hover:bg-charcoal/5 dark:text-paper dark:hover:bg-paper/10"
              }`
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New post
          </NavLink>

          <ThemeToggle />

          {isAuthenticated ? (
            <Button variant="ghost" icon={LogOut} onClick={logout} className="hidden sm:inline-flex">
              {user?.name || "Sign out"}
            </Button>
          ) : (
            <NavLink to="/login">
              <Button variant="secondary" className="hidden sm:inline-flex">
                Sign in
              </Button>
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
