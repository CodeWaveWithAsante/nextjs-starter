"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setPending(false);
    if (error) {
      toast.error(error.message ?? "Could not send reset email");
      return;
    }
    setSent(true);
  };

  return (
    <div className="relative z-10 w-full max-w-sm">
      {/* Back link + icon + heading */}
      <div className="text-center mb-10">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-2 text-[#3a3a50] hover:text-[#6b6b80] text-xs font-mono transition-colors mb-8"
        >
          ← back to sign in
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
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Forgot password?
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          Enter your email and we&apos;ll send you a reset link
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
        {sent ? (
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] mb-2">
              <svg
                className="w-5 h-5 text-[#00d4a8]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="text-sm text-[#e8e8f0]">
              If an account exists for{" "}
              <span className="text-[#00d4a8] font-mono">{email}</span>, we
              sent a reset link.
            </p>
            <p className="text-xs text-[#6b6b80]">
              Check your inbox — the link expires in 1 hour.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                className="text-xs font-mono text-[#6b6b80]"
                htmlFor="email"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={pending}
                placeholder="your@example.com"
                className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono outline-none focus:border-[rgba(0,212,168,0.4)]! focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
              />
            </div>
            <Button
              type="submit"
              disabled={pending}
              className="w-full bg-[#00d4a8] text-[#060608] h-12"
            >
              {pending ? "Sending…" : "Send reset link →"}
            </Button>
          </form>
        )}
      </div>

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
