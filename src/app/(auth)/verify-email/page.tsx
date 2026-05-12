import Link from "next/link";

export const metadata = { title: "Verify your email" };

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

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
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-white tracking-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          Verify your email
        </h1>
        <p className="text-[#6b6b80] text-sm mt-1.5">
          {email ? (
            <>
              We sent a link to{" "}
              <span className="text-[#00d4a8] font-mono">{email}</span>
            </>
          ) : (
            "We sent you a verification link"
          )}
        </p>
      </div>

      {/* Card */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[rgba(0,212,168,0.08)] border border-[rgba(0,212,168,0.15)] mb-2">
          <svg
            className="w-6 h-6 text-[#00d4a8]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.75}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </div>
        <p className="text-sm text-[#e8e8f0] leading-relaxed">
          Click the link in your inbox to finish setting up your account.
        </p>
        <p className="text-xs text-[#6b6b80] leading-relaxed">
          Didn&apos;t get the email? Check your spam folder, or try signing in
          to resend it.
        </p>
      </div>

      {/* Sign in link */}
      <p className="text-center text-sm text-[#6b6b80] mt-6">
        <Link
          href="/sign-in"
          className="text-[#00d4a8] font-mono hover:opacity-80 transition-opacity"
        >
          ← Back to sign in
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
}
