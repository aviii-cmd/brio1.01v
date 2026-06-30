import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, FormField, Input, Divider } from "@/components/brio/ui";
import { Eye, EyeOff } from "lucide-react";
import { loginSchema } from "@/lib/schemas";
import { useAuth } from "@/hooks/useAuth";
import { AuthGuard } from "@/components/brio/AuthGuard";

type LoginFormValues = z.infer<typeof loginSchema>;

const searchSchema = z.object({ redirect: z.string().optional() });

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in — Brio" }] }),
  validateSearch: searchSchema,
  component: LoginPageWrapper,
});

function LoginPageWrapper() {
  return (
    <AuthGuard redirectIfAuthenticated>
      <LoginPage />
    </AuthGuard>
  );
}

function LoginPage() {
  const [show, setShow] = useState(false);
  const [serverError, setServerError] = useState("");
  const { signIn, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/login" });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError("");
    const { error } = await signIn(values.email, values.password);
    if (error) {
      setServerError(
        error.message.includes("Invalid login credentials")
          ? "Invalid email or password."
          : error.message,
      );
      return;
    }
    navigate({ to: (redirect as string) ?? "/dashboard" });
  };

  const handleGoogle = async () => {
    const { error } = await signInWithGoogle();
    if (error) setServerError(error.message);
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[var(--surface)] px-4 py-10 sm:px-5 sm:py-12">
      <div
        className="w-full max-w-[400px] rounded-md border border-[var(--surface-3)] bg-white p-6 sm:p-10"
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
      >
        <div className="mb-6 text-center font-serif text-[24px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
          <Link to="/">Brio</Link>
        </div>
        <h1 className="text-[18px] font-medium text-[var(--ink)]">Welcome back</h1>
        <p className="mb-6 text-[13px] text-[var(--ink-2)]">Log in to your professional profile.</p>

        {serverError && (
          <div className="mb-4 rounded-md bg-[rgba(192,57,43,0.08)] px-3 py-2 text-[13px] text-[var(--error)]">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormField label="Email address" required error={errors.email?.message}>
            <Input
              type="email"
              placeholder="you@school.edu"
              autoComplete="email"
              error={!!errors.email}
              {...register("email")}
            />
          </FormField>
          <FormField label="Password" required error={errors.password?.message}>
            <div className="relative">
              <Input
                type={show ? "text" : "password"}
                autoComplete="current-password"
                error={!!errors.password}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-3)]"
                aria-label="Toggle password visibility"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </FormField>
          <div className="mb-4 -mt-2 text-right">
            <Link to="/forgot-password" className="text-[13px] text-[var(--ink-2)] hover:text-[var(--ink)]">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting}>
            Log in
          </Button>
        </form>

        <Divider label="or" />

        <Button variant="secondary" size="md" className="w-full" onClick={handleGoogle}>
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
          </svg>
          Continue with Google
        </Button>

        <p className="mt-6 text-center text-[13px] text-[var(--ink-2)]">
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-[var(--accent-warm)]">
            Start free →
          </Link>
        </p>
      </div>
    </div>
  );
}


