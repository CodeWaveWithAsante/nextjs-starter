import "server-only";

import { Resend } from "resend";

import OtpEmail from "@/emails/otp";
import ResetPasswordEmail from "@/emails/reset-password";
import VerifyEmail from "@/emails/verify-email";

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "Codewave";
const from = process.env.EMAIL_FROM ?? "Codewave <onboarding@resend.dev>";

let cached: Resend | null = null;
function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!cached) cached = new Resend(process.env.RESEND_API_KEY);
  return cached;
}

export async function send(args: {
  to: string;
  subject: string;
  react: React.ReactElement;
  idempotencyKey: string;
}) {
  const resend = getResend();
  if (!resend) {
    console.warn(
      `[email] RESEND_API_KEY not set — skipping send to ${args.to}: "${args.subject}"`,
    );
    return;
  }

  const { data, error } = await resend.emails.send(
    {
      from,
      to: [args.to],
      subject: args.subject,
      react: args.react,
    },
    { idempotencyKey: args.idempotencyKey },
  );

  if (error) {
    console.error(`[email] failed to send to ${args.to}:`, error);
    throw new Error(error.message);
  }
  return data;
}

function keyFromUrl(prefix: string, to: string, url: string) {
  const token = url.split("token=")[1]?.split("&")[0] ?? Date.now().toString();
  return `${prefix}/${to}/${token}`.slice(0, 256);
}

export async function sendVerificationEmail({
  to,
  url,
}: {
  to: string;
  url: string;
}) {
  return send({
    to,
    subject: `Verify your email for ${appName}`,
    react: VerifyEmail({ appName, url }),
    idempotencyKey: keyFromUrl("verify-email", to, url),
  });
}

export async function sendResetPasswordEmail({
  to,
  url,
}: {
  to: string;
  url: string;
}) {
  return send({
    to,
    subject: `Reset your ${appName} password`,
    react: ResetPasswordEmail({ appName, url }),
    idempotencyKey: keyFromUrl("reset-password", to, url),
  });
}

export async function sendOtpEmail({ to, otp }: { to: string; otp: string }) {
  return send({
    to,
    subject: `${appName}: your verification code`,
    react: OtpEmail({ appName, otp }),
    idempotencyKey: `otp/${to}/${otp}`,
  });
}
