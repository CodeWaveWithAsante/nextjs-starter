import { headers } from "next/headers";
import { auth } from "./auth";
import { redirect } from "next/navigation";

export const authRequired = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/sign-in");

  return session
};

export const authNotRequired = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) redirect("/dashboard");
};
