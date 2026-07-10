import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import Home from "../pages/Home.jsx";
import CreatePost from "../pages/CreatePost.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import NotFound from "../pages/NotFound.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        {/*
          Post creation hits a real, confirmed backend route (POST /posts),
          so it does not require auth by default. Wrap it in <ProtectedRoute>
          if/when the backend ties post creation to a logged-in user.
        */}
        <Route path="/create" element={<CreatePost />} />

        {/* Example of a route gated behind auth, ready for real user data */}
        <Route
          path="/protected-example"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
