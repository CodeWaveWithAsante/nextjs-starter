"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const onClick = async () => {
    setPending(true);
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(error.message ?? "Sign out failed");
      setPending(false);
      return;
    }
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <button
      onClick={onClick}
      disabled={pending}
      className="inline-flex items-center gap-2 border border-[rgba(255,255,255,0.1)] text-[#6b6b80] text-xs font-mono px-4 py-2 rounded-lg hover:border-[rgba(255,255,255,0.18)] hover:text-[#e8e8f0] transition-all disabled:opacity-50"
    >
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
