"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

type Mode = "totp" | "otp" | "backup";

const modes: { value: Mode; label: string }[] = [
  { value: "totp", label: "Authenticator" },
  { value: "otp", label: "Email code" },
  { value: "backup", label: "Backup code" },
];

export function TwoFactorForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("totp");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);

  const sendOtp = async () => {
    setPending(true);
    const { error } = await authClient.twoFactor.sendOtp();
    setPending(false);
    if (error) {
      toast.error(error.message ?? "Could not send code");
      return;
    }
    toast.success("Code sent to your email");
  };

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);

    const verifier =
      mode === "totp"
        ? authClient.twoFactor.verifyTotp
        : mode === "otp"
          ? authClient.twoFactor.verifyOtp
          : authClient.twoFactor.verifyBackupCode;

    const { error } = await verifier({ code, trustDevice: true });
    setPending(false);
    if (error) {
      toast.error(error.message ?? "Invalid code");
      return;
    }
    router.push("/dashboard");
    router.refresh();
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
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Two-factor verification
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          Enter the code from your authenticator app, email, or a backup code
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 space-y-5">
        {/* Mode tabs */}
        <div className="flex rounded-lg bg-[#060608] border border-[rgba(255,255,255,0.07)] p-1 gap-1">
          {modes.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => { setMode(m.value); setCode(""); }}
              className={
                "flex-1 rounded-md px-2 py-1.5 text-[11px] font-mono text-center transition-all " +
                (mode === m.value
                  ? "bg-[rgba(0,212,168,0.12)] border border-[rgba(0,212,168,0.2)] text-[#00d4a8]"
                  : "text-[#3a3a50] hover:text-[#6b6b80]")
              }
            >
              {m.label}
            </button>
          ))}
        </div>

        {mode === "otp" && (
          <button
            type="button"
            onClick={sendOtp}
            disabled={pending}
            className="w-full flex items-center justify-center gap-2 border border-[rgba(255,255,255,0.08)] rounded-lg py-2.5 text-xs font-mono text-[#6b6b80] hover:border-[rgba(255,255,255,0.15)] hover:text-[#e8e8f0] transition-all disabled:opacity-50"
          >
            Send code to my email
          </button>
        )}

        <form onSubmit={verify} className="space-y-5">
          <div className="space-y-2">
            <label
              className="text-xs font-mono text-[#6b6b80]"
              htmlFor="code"
            >
              {mode === "backup" ? "Backup code" : "6-digit code"}
            </label>
            <Input
              id="code"
              inputMode={mode === "backup" ? "text" : "numeric"}
              autoComplete="one-time-code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={pending}
              placeholder={mode === "backup" ? "xxxxxxxxxx" : "123456"}
              className="h-12 bg-[#060608] border border-[rgba(255,255,255,0.08)] text-[#e8e8f0] placeholder:text-[#3a3a50] font-mono text-center tracking-widest outline-none focus:border-[rgba(0,212,168,0.4)]! focus:ring-1! focus:ring-[rgba(0,212,168,0.15)]!"
            />
          </div>
          <Button
            type="submit"
            disabled={pending}
            className="w-full bg-[#00d4a8] text-[#060608] h-12"
          >
            {pending ? "Verifying…" : "Verify →"}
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
}
