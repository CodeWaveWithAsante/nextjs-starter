import { SignUpForm } from "@/components/auth/sign-up-form";
import { authNotRequired } from "@/lib/authentication";

export const metadata = { title: "Sign up" };

export default async function SignUpPage() {
  await authNotRequired();

  return <SignUpForm />;
}
