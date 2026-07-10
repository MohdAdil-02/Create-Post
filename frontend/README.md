# Contact Sheet — Create Post Frontend

A React + Vite frontend for the "Create Post" API (Express, MongoDB, Multer, ImageKit).
Design theme: a darkroom / film contact sheet — posts are rendered as numbered
frames on a sheet, with a sprocket-hole rail motif carried through the UI.

This is a **frontend only**. No backend logic, database, or API routes are
included here — it consumes the existing Express API over HTTP via Axios.

## Getting started

```bash
npm install
cp .env.example .env   # then edit VITE_API_BASE_URL if needed
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Environment variables

See `.env.example`. At minimum, set:

```
VITE_API_BASE_URL=http://localhost:3000
```

to point at your running backend (the `server.js` in the API repo, default port 3000).

## What's real vs. placeholder

The backend you supplied (`server.js`, `app.js`, `db.js`, `post.model.js`,
`storage.service.js`) exposes exactly two routes:

| Method | Path     | Purpose                          |
|--------|----------|-----------------------------------|
| POST   | `/posts` | Create a post (multipart: `image`, `caption`) |
| GET    | `/posts` | List all posts                    |

Everything in `src/services/postService.js` and the Home / Create Post pages
talks to these two real routes and works out of the box.

**Authentication is not implemented on the backend you provided** — there's
no user model, no auth middleware, no `/auth/*` routes. Per your instruction
to leave clear placeholders instead of inventing endpoints, the full auth
plumbing is still built and ready to go:

- `src/context/AuthContext.jsx` — login/register/logout state
- `src/services/authService.js` — calls `/auth/login`, `/auth/register`,
  `/auth/me` (paths configurable via `.env`)
- `src/utils/tokenStorage.js` — JWT storage
- `src/services/axiosInstance.js` — attaches `Authorization: Bearer <token>`
  to every request automatically, and force-logs-out on a 401
- `src/components/ProtectedRoute.jsx` — route guard
- `src/pages/Login.jsx` / `src/pages/Register.jsx` — forms, each with a
  visible on-page notice that they're calling placeholder endpoints

Until the backend adds real auth routes, Login/Register will get a 404 (shown
as a toast) — that's expected. Once the backend adds them, update the paths
in `.env` if they differ from the defaults, and everything else works
unmodified. `/create` is **not** wrapped in `ProtectedRoute` by default,
since post creation currently has no user association on the backend; wrap
it (see `src/routes/AppRoutes.jsx`) once that's added.

## Project structure

```
src/
 ├── assets/        # static assets
 ├── components/    # reusable UI: Button, Input, PostCard, Navbar, ProtectedRoute…
 ├── context/        # AuthContext, ThemeContext
 ├── hooks/          # useAuth, useTheme, usePosts
 ├── layouts/        # MainLayout (navbar + content), AuthLayout (centered)
 ├── pages/          # Home, CreatePost, Login, Register, NotFound
 ├── routes/          # AppRoutes — all <Route> definitions
 ├── services/        # axiosInstance, postService (real), authService (placeholder)
 ├── utils/            # constants, tokenStorage, clsx
 ├── App.jsx
 └── main.jsx
```

## Notable implementation details

- **Axios instance** (`src/services/axiosInstance.js`): single source of
  truth for the base URL, request interceptor (attaches JWT), and response
  interceptor (maps status codes to toast messages, clears the token and
  redirects to `/login` on 401).
- **Dark mode**: `ThemeContext` toggles a `dark` class on `<html>`, persisted
  to `localStorage`, respecting `prefers-color-scheme` on first load.
- **Forms**: built with `react-hook-form` for validation (`CreatePost`,
  `Login`, `Register`).
- **Toasts**: `react-hot-toast`, themed to match the palette.
- **Accessibility**: visible focus rings, `prefers-reduced-motion` respected,
  labeled form fields, `alt` text on images.
