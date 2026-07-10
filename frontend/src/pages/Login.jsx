import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const redirectTo = location.state?.from?.pathname || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  async function onSubmit(values) {
    setIsSubmitting(true);
    try {
      await login(values);
      navigate(redirectTo, { replace: true });
    } catch {
      // Global error toast already shown by the axios interceptor.
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Sign in</h1>
      <p className="mt-1 text-sm text-mist">Welcome back to the darkroom.</p>

      {/* Placeholder notice — remove once the backend adds real auth routes */}
      <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber/40 bg-amber/10 p-3 text-xs text-amber-dark dark:text-amber">
        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <p>
          This form calls a placeholder <code>/auth/login</code> endpoint that
          doesn't exist on the current backend yet — it's wired and ready for
          when it's added.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-4">
        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
        />
        <Input
          id="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password", { required: "Password is required" })}
        />
        <Button type="submit" isLoading={isSubmitting} className="mt-2 w-full">
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-mist">
        Don't have an account?{" "}
        <Link to="/register" className="font-medium text-amber-dark underline dark:text-amber">
          Register
        </Link>
      </p>
    </div>
  );
}
