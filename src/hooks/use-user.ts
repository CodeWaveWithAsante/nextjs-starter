import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

export const useUserAccount = () => {
  const trpc = useTRPC();

  return useSuspenseQuery(trpc.user.getAccount.queryOptions());
};

export const useUserSessions = () => {
  const trpc = useTRPC();

  return useSuspenseQuery(trpc.user.getSessions.queryOptions());
};
