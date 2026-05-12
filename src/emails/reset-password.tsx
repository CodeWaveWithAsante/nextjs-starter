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

interface ResetPasswordEmailProps {
  appName: string;
  url: string;
}

export default function ResetPasswordEmail({
  appName,
  url,
}: ResetPasswordEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Reset your {appName} password</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Heading style={styles.heading}>Reset your password</Heading>
          <Text style={styles.text}>
            We received a request to reset the password for your {appName}{" "}
            account. The link expires in 1 hour.
          </Text>
          <Section style={{ textAlign: "center", margin: "32px 0" }}>
            <Button href={url} style={styles.button}>
              Reset password
            </Button>
          </Section>
          <Text style={styles.muted}>
            Or paste this link in your browser:
          </Text>
          <Text style={styles.link}>{url}</Text>
          <Text style={styles.muted}>
            If you didn&apos;t request a password reset, you can ignore this email.
            Your password will not change.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#f6f6f6",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  container: {
    backgroundColor: "#ffffff",
    padding: "40px",
    margin: "40px auto",
    maxWidth: "560px",
    borderRadius: "8px",
  },
  heading: { fontSize: "24px", fontWeight: 600, color: "#111111" },
  text: { fontSize: "16px", color: "#333333", lineHeight: "24px" },
  button: {
    backgroundColor: "#111111",
    color: "#ffffff",
    padding: "12px 24px",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: 500,
  },
  muted: { fontSize: "14px", color: "#666666", marginTop: "24px" },
  link: { fontSize: "12px", color: "#666666", wordBreak: "break-all" as const },
};
