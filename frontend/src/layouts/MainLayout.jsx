import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-charcoal dark:bg-ink dark:text-paper">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
      <footer className="border-t border-charcoal/10 py-6 text-center font-mono text-xs text-mist dark:border-paper/10">
        Contact Sheet — every frame, developed.
      </footer>
    </div>
  );
}
