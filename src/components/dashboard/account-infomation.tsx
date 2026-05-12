"use client";

import { useUserAccount, useUserSessions } from "@/hooks/use-user";

function relative(date: Date): string {
  const ms = date.getTime() - Date.now();
  const minutes = Math.round(ms / 60_000);
  const abs = Math.abs(minutes);
  if (abs < 60) return `${abs} min ${minutes < 0 ? "ago" : "from now"}`;
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 48)
    return `${Math.abs(hours)}h ${hours < 0 ? "ago" : "from now"}`;
  const days = Math.round(hours / 24);
  return `${Math.abs(days)}d ${days < 0 ? "ago" : "from now"}`;
}

export const AccountInformation = () => {
  const { data: accounts } = useUserAccount();
  const { data: sessions } = useUserSessions();

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Linked accounts */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.07)] rounded-xl p-5">
        <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-1">
          Linked accounts
        </p>
        <p className="text-[11px] text-[#3a3a50] mb-4">
          Sign-in providers connected to this user
        </p>

        {accounts.length === 0 ? (
          <p className="text-xs font-mono text-[#3a3a50]">No accounts linked.</p>
        ) : (
          <ul className="space-y-2">
            {accounts.map((acc) => (
              <li
                key={`${acc.providerId}-${acc.accountId}`}
                className="flex items-center justify-between rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#060608] px-3 py-2.5"
              >
                <span className="text-xs font-mono text-[#e8e8f0] capitalize">
                  {acc.providerId}
                </span>
                <span className="text-[10px] font-mono text-[#3a3a50]">
                  added {relative(new Date(acc.createdAt))}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Active sessions */}
      <div className="bg-[#0e0e12] border border-[rgba(255,255,255,0.07)] rounded-xl p-5">
        <p className="text-xs font-mono text-[#6b6b80] tracking-widest uppercase mb-1">
          Active sessions
        </p>
        <p className="text-[11px] text-[#3a3a50] mb-4">
          Where you&apos;re currently signed in
        </p>

        <ul className="space-y-2">
          {sessions.map((s) => (
            <li
              key={s.id}
              className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#060608] px-3 py-2.5"
            >
              <div className="text-xs font-mono text-[#e8e8f0]">
                {s.userAgent?.split(" ")[0] ?? "Unknown client"}
              </div>
              <div className="text-[10px] font-mono text-[#3a3a50] mt-0.5">
                {s.ipAddress ?? "no ip"} · expires{" "}
                {relative(new Date(s.expiresAt))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
