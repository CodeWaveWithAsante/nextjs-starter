import { Suspense } from "react";

import { AccountInformation } from "@/components/dashboard/account-infomation";
import { SignOutButton } from "@/components/sign-out-button";
import { authRequired } from "@/lib/authentication";
import { HydrateClient, prefetch, trpc } from "@/trpc/server";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await authRequired();
  const user = session?.user;
  const initials =
    user.name
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() ?? user.email[0]?.toUpperCase();

  prefetch(trpc.user.getAccount.queryOptions());
  prefetch(trpc.user.getSessions.queryOptions());

  return (
    <HydrateClient>
      <main className="min-h-screen bg-[#060608] text-[#e8e8f0] font-sans">
        {/* Dot grid */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Top glow */}
        <div
          className="fixed top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: "600px",
            height: "300px",
            background:
              "radial-gradient(ellipse, rgba(0,212,168,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-6 py-10">
          {/* Header */}
          <header className="flex items-center justify-between mb-10">
            <div className="inline-flex items-center gap-2 text-[#00d4a8] text-xs font-mono bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] rounded-full px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4a8] animate-pulse" />
              Dashboard
            </div>
            <SignOutButton />
          </header>

          {/* Welcome */}
          <div className="mb-8">
            <h1
              className="text-3xl font-extrabold tracking-tight text-white"
              style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.03em" }}
            >
              Welcome back
              {session?.user.name?.split(" ")[0]
                ? ", " + session.user.name.split(" ")[0]
                : ""}
              .
            </h1>
            <p className="text-[#6b6b80] text-sm mt-1.5">
              Here&apos;s an overview of your account.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="text-xs font-mono text-[#3a3a50] animate-pulse">
                Loading…
              </div>
            }
          >
            <div className="space-y-6">
              {/* Profile card */}
              <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.07)] rounded-xl p-5">
                <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-1">
                  Profile
                </p>
                <p className="text-[11px] text-[#3a3a50] mb-5">
                  Account details from your Better Auth session
                </p>

                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] text-[#00d4a8] text-lg font-bold font-mono">
                    {user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt={user.name ?? user.email}
                        className="h-14 w-14 rounded-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </div>

                  {/* Details */}
                  <dl className="grid gap-1.5 text-xs font-mono min-w-0">
                    <div className="flex gap-3 items-center">
                      <dt className="text-[#3a3a50] w-12 shrink-0">Name</dt>
                      <dd className="text-[#e8e8f0] truncate">{user.name}</dd>
                    </div>
                    <div className="flex gap-3 items-center">
                      <dt className="text-[#3a3a50] w-12 shrink-0">Email</dt>
                      <dd className="text-[#e8e8f0] flex items-center gap-2 truncate">
                        <span className="truncate">{user.email}</span>
                        {user.emailVerified ? (
                          <span className="shrink-0 rounded-full bg-[rgba(0,212,168,0.1)] border border-[rgba(0,212,168,0.2)] px-1.5 py-0.5 text-[9px] text-[#00d4a8]">
                            verified
                          </span>
                        ) : (
                          <span className="shrink-0 rounded-full bg-[rgba(255,180,0,0.1)] border border-[rgba(255,180,0,0.2)] px-1.5 py-0.5 text-[9px] text-amber-400">
                            unverified
                          </span>
                        )}
                      </dd>
                    </div>
                    <div className="flex gap-3 items-center">
                      <dt className="text-[#3a3a50] w-12 shrink-0">ID</dt>
                      <dd className="text-[#6b6b80] truncate">{user.id}</dd>
                    </div>
                    <div className="flex gap-3 items-center">
                      <dt className="text-[#3a3a50] w-12 shrink-0">2FA</dt>
                      <dd
                        className={
                          user.twoFactorEnabled
                            ? "text-[#00d4a8]"
                            : "text-[#3a3a50]"
                        }
                      >
                        {user.twoFactorEnabled ? "Enabled" : "Disabled"}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Account info (linked accounts + sessions) */}
              <AccountInformation />
            </div>
          </Suspense>
        </div>
      </main>
    </HydrateClient>
  );
}
