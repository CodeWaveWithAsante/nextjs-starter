"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { SignInFormData, signInSchema } from "@/utils/validations/auth";
import { Button } from "../ui/button";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

export const SignInForm = () => {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleSubmit(data: SignInFormData) {
    setError("");
    setLoading(true);

    await authClient.signIn.email(
      {
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: (ctx) => {
          if (ctx.data.twoFactorRedirect) {
            setLoading(false);
          } else {
            router.push("/dashboard");
          }
        },
        onError: (ctx) => {
          setLoading(false);
          setError(ctx.error.message ?? "Failed to submit form");
          toast.error(ctx.error.message ?? "Failed to submit form");
        },
      },
    );
  }

  return (
    <div className="relative z-10 w-full max-w-sm">
      {/* Logo / back link */}
      <div className="text-center mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#3a3a50] hover:text-[#6b6b80] text-xs font-mono transition-colors mb-8"
        >
          ← back to home
        </Link>

        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] mb-6">
          <svg
            className="w-5 h-5 text-[#00d4a8]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.75}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Welcome back
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          Sign in to your account to continue
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
        {/* Error */}
        {error && (
          <div className="mb-5 flex items-start gap-3 bg-[rgba(255,80,80,0.08)] border border-[rgba(255,80,80,0.2)] rounded-lg px-4 py-3">
            <svg
              className="w-4 h-4 text-red-400 mt-0.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-red-400 text-xs leading-relaxed">{error}</p>
          </div>
        )}

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
          {/* Email */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-[#6b6b80]">Email</FieldLabel>
                <Input
                  {...field}
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="your@example.com"
                  className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono outline-none focus:border-[rgba(0,212,168,0.4)]!  focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Password */}
          <div>
            {/* Password */}
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between mb-2">
                    <FieldLabel className="text-[#6b6b80]">Password</FieldLabel>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-mono text-[#3a3a50] hover:text-[#00d4a8] transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    {...field}
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="********"
                    className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono outline-none focus:border-[rgba(0,212,168,0.4)]!  focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00d4a8] text-[#060608] h-12"
          >
            {loading ? " Signing in…" : "Sign in →"}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />
          <span className="text-[10px] font-mono text-[#3a3a50] uppercase tracking-widest">
            or
          </span>
          <div className="flex-1 h-px bg-[rgba(255,255,255,0.06)]" />
        </div>

        {/* OAuth placeholder — uncomment once configured in auth.ts */}
        <button
          type="button"
          disabled
          className="w-full flex items-center justify-center gap-2.5 bg-[#060608] border border-[rgba(255,255,255,0.07)] rounded-lg py-3 text-sm text-[#3a3a50] font-mono cursor-not-allowed"
          title="Configure a social provider in src/lib/auth.ts to enable"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>
        <p className="text-center text-[10px] font-mono text-[#3a3a50] mt-2">
          Add Google in src/lib/auth.ts to enable
        </p>
      </div>

      {/* Sign up link */}
      <p className="text-center text-sm text-[#6b6b80] mt-6">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="text-[#00d4a8] font-mono hover:opacity-80 transition-opacity"
        >
          Create one →
        </Link>
      </p>

      {/* Footer */}
      <p className="text-center text-[10px] font-mono text-[#3a3a50] mt-8">
        Secured by{" "}
        <a
          href="https://better-auth.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#6b6b80] transition-colors"
        >
          Better Auth
        </a>
      </p>
    </div>
  );
};
