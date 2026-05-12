"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export const ResetPasswordForm = () => {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  if (!token) {
    return (
      <div className="relative z-10 w-full max-w-sm">
        <div className="text-center mb-10">
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-2 text-[#3a3a50] hover:text-[#6b6b80] text-xs font-mono transition-colors mb-8"
          >
            ← back to sign in
          </Link>
        </div>
        <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
          <div className="flex items-start gap-3 bg-[rgba(255,80,80,0.08)] border border-[rgba(255,80,80,0.2)] rounded-lg px-4 py-3">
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
            <p className="text-red-400 text-xs leading-relaxed">
              Missing or invalid reset token. Request a new password reset link.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setPending(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setPending(false);
    if (error) {
      toast.error(error.message ?? "Could not reset password");
      return;
    }
    toast.success("Password updated. Sign in with your new password.");
    router.push("/sign-in");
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
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Set a new password
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          Choose a strong password you haven&apos;t used before
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8">
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <label
              className="text-xs font-mono text-[#6b6b80]"
              htmlFor="password"
            >
              New password
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={pending}
              placeholder="********"
              className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono outline-none focus:border-[rgba(0,212,168,0.4)]! focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
            />
          </div>
          <Button
            type="submit"
            disabled={pending}
            className="w-full bg-[#00d4a8] text-[#060608] h-12"
          >
            {pending ? "Saving…" : "Set new password →"}
          </Button>
        </form>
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
