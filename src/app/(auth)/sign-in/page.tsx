
import { SignInForm } from "@/components/auth/sign-in-form";
import { authNotRequired } from "@/lib/authentication";

export const metadata = { title: "Sign in" };

export default async function SignInPage() {
  await authNotRequired()
  return (
   <SignInForm/>
  );
}
