"use client";

import { authClient } from "@/lib/auth-client";
import { SignUpFormInput, signUpSchema } from "@/utils/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

export const SignUpForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm<SignUpFormInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
      confirmPassword: "",
      image: "",
    },
  });

  const handleSubmit = async (data: SignUpFormInput) => {
    setError("");
    setLoading(true);

    await authClient.signUp.email(
      { ...data, callbackURL: "/dashboard" },
      {
        onSuccess: () => {
          toast.success("Account Created Successfully", {
            description:
              "Verification email has been sent to your email address. Check and confirm your email address.",
          });
          form.reset();
          setTimeout(() => {
            setLoading(false);
            router.push("/sign-in");
          }, 1000);
        },
        onError: (ctx) => {
          setLoading(false);
          setError(ctx.error.message ?? "Failed to submit form");
          toast.error(ctx.error.message ?? "Failed to submit form");
        },
      },
    );
  };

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
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Create an account
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          Get started in less than a minute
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
          {/* Name */}
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-[#6b6b80]">Full Name</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder="John Doe"
                  className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono outline-none focus:border-[rgba(0,212,168,0.4)]!  focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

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
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-[#6b6b80]">Password</FieldLabel>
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
          {/* Confirm password */}
          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-[#6b6b80]">
                  Confirm password
                </FieldLabel>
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

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00d4a8] text-[#060608] h-12"
          >
            {loading ? "Creating account…" : "Create account →"}
          </Button>

          {/* Terms */}
          <p className="text-[10px] font-mono text-[#3a3a50] text-center leading-relaxed">
            By creating an account you agree to our{" "}
            <Link
              href="/terms"
              className="text-[#6b6b80] hover:text-[#00d4a8] transition-colors"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-[#6b6b80] hover:text-[#00d4a8] transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>

      {/* Sign in link */}
      <p className="text-center text-sm text-[#6b6b80] mt-6">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="text-[#00d4a8] font-mono hover:opacity-80 transition-opacity"
        >
          Sign in →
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
