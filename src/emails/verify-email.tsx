import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface VerifyEmailProps {
  appName: string;
  url: string;
}

export default function VerifyEmail({ appName, url }: VerifyEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Confirm your email address for {appName}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <div style={styles.badge}>
            <span style={styles.badgeDot} />
            {appName}
          </div>
          <Heading style={styles.heading}>Verify your email</Heading>
          <Text style={styles.text}>
            Click the button below to confirm your email address and finish
            setting up your {appName} account.
          </Text>
          <Section style={{ textAlign: "center", margin: "32px 0" }}>
            <Button href={url} style={styles.button}>
              Verify email →
            </Button>
          </Section>
          <Text style={styles.muted}>Or paste this link in your browser:</Text>
          <Text style={styles.link}>{url}</Text>
          <Text style={styles.muted}>
            If you didn&apos;t create an account, you can safely ignore this
            email.
          </Text>
          <div style={styles.divider} />
          <Text style={styles.footer}>
            Secured by{" "}
            <a href="https://better-auth.com" style={styles.footerLink}>
              Better Auth
            </a>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#f0f0f5",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  container: {
    backgroundColor: "#ffffff",
    padding: "40px",
    margin: "40px auto",
    maxWidth: "560px",
    borderRadius: "12px",
    border: "1px solid #e4e4e8",
  },
  badge: {
    display: "inline-flex" as const,
    alignItems: "center" as const,
    gap: "6px",
    fontSize: "11px",
    fontFamily: "monospace",
    color: "#00a884",
    backgroundColor: "rgba(0,212,168,0.08)",
    border: "1px solid rgba(0,212,168,0.2)",
    borderRadius: "999px",
    padding: "4px 12px",
    marginBottom: "24px",
  },
  badgeDot: {
    display: "inline-block" as const,
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: "#00d4a8",
  },
  heading: { fontSize: "24px", fontWeight: 700, color: "#111111", margin: "0 0 12px" },
  text: { fontSize: "15px", color: "#444444", lineHeight: "24px" },
  button: {
    backgroundColor: "#00d4a8",
    color: "#060608",
    padding: "13px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "14px",
  },
  muted: { fontSize: "13px", color: "#888888", marginTop: "20px" },
  link: { fontSize: "12px", color: "#00a884", wordBreak: "break-all" as const },
  divider: {
    borderTop: "1px solid #ebebf0",
    margin: "28px 0 20px",
  },
  footer: { fontSize: "11px", color: "#aaaaaa", margin: 0 },
  footerLink: { color: "#888888", textDecoration: "none" },
};
